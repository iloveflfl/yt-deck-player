// Playback check: play a sample of the tracks that are on board, muted, and
// report which ones actually got going.
//
//   node tools/soak.js                 20 tracks, 25 s each
//   node tools/soak.js --count 60      more tracks
//   node tools/soak.js --seconds 40    longer per track (catches mid-roll ads)
//   node tools/soak.js --only yt       only tracks that play through the in-deck
//                                      YouTube view (--only embed for the rest)
//
// It starts its own silent instance (YTDECK_SNAP=1: separate profile, floats,
// reserves no screen space, reads your library but writes none of your files),
// so the deck you have open can stay open. Results go to snapshots/soak-*.json.
// Needs Node 22+.
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const args = process.argv.slice(2);
const opt = (name, fallback) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : fallback; };
const COUNT = Math.max(1, Number(opt('count', 20)) || 20);
const SECONDS = Math.max(10, Number(opt('seconds', 25)) || 25);
const ONLY = opt('only', '');
const INSPECT = 9243;
const DEVTOOLS = 9344;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function connect(port, pick, tries = 80) {
  for (let i = 0; i < tries; i += 1) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      const target = pick ? list.find(pick) : list[0];
      if (target) {
        const ws = new WebSocket(target.webSocketDebuggerUrl);
        await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
        let id = 0;
        const pending = new Map();
        ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
        const send = (method, params) => new Promise((res) => { const n = ++id; pending.set(n, res); ws.send(JSON.stringify({ id: n, method, params })); });
        const run = async (expression) => {
          const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
          if (r.result && r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 300));
          return r.result && r.result.result ? r.result.result.value : undefined;
        };
        return { run };
      }
    } catch { /* not up yet */ }
    await sleep(250);
  }
  throw new Error('could not reach port ' + port);
}

(async () => {
  const electron = path.join(root, 'node_modules', 'electron', 'dist', process.platform === 'win32' ? 'electron.exe' : 'electron');
  const child = spawn(electron, [`--inspect=${INSPECT}`, '.', `--remote-debugging-port=${DEVTOOLS}`], {
    cwd: root, stdio: 'ignore', env: { ...process.env, YTDECK_SNAP: '1' },
  });
  let failed = null;
  const rows = [];
  try {
    const main = await connect(INSPECT);
    const page = await connect(DEVTOOLS, (t) => /index\.html/.test(t.url));
    // wait for the embedded player, which is what makes the deck "ready"
    for (let i = 0; i < 60 && !(await page.run('typeof ready !== "undefined" && ready === true')); i += 1) await sleep(500);

    const picked = await page.run(`(() => {
      let pool = buildActivePool().filter((it) => it && it.type === 'track' && it.videoId);
      const only = ${JSON.stringify(ONLY)};
      if (only === 'yt') pool = pool.filter((it) => isRestricted(it));
      if (only === 'embed') pool = pool.filter((it) => !isRestricted(it));
      for (let i = pool.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
      globalThis.__soak = pool.slice(0, ${COUNT});
      return { total: buildActivePool().length, sample: globalThis.__soak.map((it) => ({ id: it.videoId, title: it.title || '', yt: !!isRestricted(it), gated: !!isGated(it) })) };
    })()`);
    console.log(`${picked.sample.length} of ${picked.total} tracks, ${SECONDS}s each\n`);

    for (let n = 0; n < picked.sample.length; n += 1) {
      const meta = picked.sample[n];
      const row = { ...meta, ok: false, firstSound: null, reached: 0, ad: false, adSeconds: 0, notice: false, via: '', end: '' };
      await page.run(`(() => { globalThis.__soakAd = 0; playItem(globalThis.__soak[${n}]); return true; })()`);
      const t0 = Date.now();
      while (Date.now() - t0 < SECONDS * 1000) {
        await sleep(1000);
        const s = await page.run(`(() => ({
          cur: currentItem ? currentItem.videoId : '',
          code: els.statusText.dataset.code || '',
          time: lastProgressSample.time || 0,
          yt: !!ytMode, ad: !!(ytMode && ytMode.ad), notice: !!(ytMode && ytMode.adNoticeShown),
        }))()`);
        if (s.cur !== meta.id) { row.end = 'moved on: ' + s.code; break; }
        row.via = s.yt ? 'in-deck view' : 'embed';
        if (s.ad) { row.ad = true; row.adSeconds += 1; }
        if (s.notice) row.notice = true;
        if (!s.ad && s.time > 0.5) {
          if (row.firstSound === null) row.firstSound = Math.round((Date.now() - t0) / 100) / 10;
          row.reached = Math.round(s.time);
        }
        row.end = s.code;
        // playing for five seconds of the track itself is enough to call it good
        if (row.reached >= 5 && SECONDS <= 25) break;
      }
      row.ok = row.reached >= 3 && !/^moved on/.test(row.end);
      rows.push(row);
      const mark = row.ok ? 'ok  ' : 'FAIL';
      console.log(`${mark} ${String(n + 1).padStart(3)}  ${meta.id}  ${(row.via || '-').padEnd(12)} start ${row.firstSound === null ? '  - ' : String(row.firstSound).padStart(4) + 's'}`
        + `${row.ad ? `  ad ${row.adSeconds}s` : ''}${row.notice ? '  AD-BLOCK NOTICE' : ''}${row.ok ? '' : `  [${row.end}]`}  ${meta.title.slice(0, 40)}`);
    }
    await page.run('(() => { try { stopYouTubeMode(); player.stopVideo(); } catch {} return true; })()').catch(() => {});
    await main.run('(() => { require("electron").app.exit(0); return true; })()').catch(() => {});
  } catch (err) {
    failed = err;
  }
  await sleep(400);
  try { child.kill(); } catch { /* already gone */ }

  if (rows.length) {
    const ok = rows.filter((r) => r.ok);
    const starts = ok.map((r) => r.firstSound).filter((v) => v !== null).sort((a, b) => a - b);
    const summary = {
      at: new Date().toISOString(), tracks: rows.length, ok: ok.length, failed: rows.length - ok.length,
      viaInDeckView: rows.filter((r) => r.via === 'in-deck view').length,
      withAd: rows.filter((r) => r.ad).length, adBlockNotices: rows.filter((r) => r.notice).length,
      medianStartSeconds: starts.length ? starts[Math.floor(starts.length / 2)] : null,
      slowestStartSeconds: starts.length ? starts[starts.length - 1] : null,
    };
    console.log('\n' + JSON.stringify(summary, null, 1));
    const outDir = path.join(root, 'snapshots');
    fs.mkdirSync(outDir, { recursive: true });
    const file = path.join(outDir, `soak-${summary.at.replace(/[:.]/g, '-')}.json`);
    fs.writeFileSync(file, JSON.stringify({ summary, rows }, null, 1));
    console.log(file);
  }
  if (failed) { console.error(failed.message || failed); process.exit(1); }
})();
