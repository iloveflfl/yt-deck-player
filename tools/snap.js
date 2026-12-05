// Screenshot harness: every theme in every layout, as PNGs plus one gallery page.
//
//   node tools/snap.js                     all themes, all layouts
//   node tools/snap.js --themes a,b        only these theme keys
//   node tools/snap.js --layouts column    only these layouts
//   node tools/snap.js --out some/folder   (default: snapshots/)
//
// It starts its own silent instance (YTDECK_SNAP=1: separate profile, floats,
// reserves no screen space, writes none of your files), so the deck you have
// open can stay open. Needs Node 22+ (built-in fetch and WebSocket).
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : ''; };
const outDir = path.resolve(root, opt('out') || 'snapshots');
const INSPECT = 9241;
const DEVTOOLS = 9342;

// dock: what the page is told its dock mode is. The window itself only floats.
const LAYOUTS = {
  bar: { w: 2560, h: 228, dock: 'bottom', label: 'Bottom bar 2560x228' },
  'bar-small': { w: 1280, h: 228, dock: 'bottom', label: 'Bottom bar 1280x228' },
  column: { w: 360, h: 721, dock: 'left', label: 'Column 360x721' },
  'column-tall': { w: 366, h: 1440, dock: 'right', label: 'Column 366x1440' },
  float: { w: 1180, h: 460, dock: 'free', label: 'Floating 1180x460' },
  rail: { w: 180, h: 721, dock: 'left', label: 'Rail 180x721' },
  'rail-thin': { w: 100, h: 721, dock: 'left', label: 'Thin rail 100x721' },
};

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
          const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true, includeCommandLineAPI: true });
          if (r.result && r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 400));
          return r.result && r.result.result ? r.result.result.value : undefined;
        };
        return { send, run, close: () => ws.close() };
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
  try {
    const main = await connect(INSPECT);
    const page = await connect(DEVTOOLS, (t) => /index\.html/.test(t.url));
    await sleep(2500);
    await main.run(`(() => { const e = require('electron'); const w = e.BrowserWindow.getAllWindows()[0]; globalThis.__w = w; w.setMinimumSize(60, 60); w.setAlwaysOnTop(false); return true; })()`);

    const allThemes = await page.run('THEME_ORDER.filter((k) => k !== "adaptive")');
    const names = await page.run('Object.fromEntries(THEME_ORDER.map((k) => [k, themeDisplayName(k)]))');
    const wantThemes = opt('themes') ? opt('themes').split(',') : allThemes;
    const wantLayouts = opt('layouts') ? opt('layouts').split(',') : Object.keys(LAYOUTS);
    fs.mkdirSync(outDir, { recursive: true });

    const shots = [];
    for (const layoutKey of wantLayouts) {
      const layout = LAYOUTS[layoutKey];
      if (!layout) { console.log('unknown layout', layoutKey); continue; }
      await main.run(`(() => { const d = require('electron').screen.getPrimaryDisplay().workArea; globalThis.__w.setBounds({ x: d.x, y: d.y, width: ${layout.w}, height: ${layout.h} }); return true; })()`);
      await page.run(`(() => { document.body.dataset.dock = ${JSON.stringify(layout.dock === 'top' ? 'bottom' : layout.dock)}; document.body.dataset.edge = ${JSON.stringify(layout.dock)}; updateLayoutClass(); return true; })()`);
      await sleep(350);
      for (const theme of wantThemes) {
        await page.run(`(() => { state.settings.themeMode = ${JSON.stringify(theme)}; lastAppliedAdaptiveKey = ''; applyThemeForCurrentItem(true); updateControls(); updateLayoutClass(); return true; })()`);
        await sleep(260);
        const shot = await page.send('Page.captureScreenshot', { format: 'png' });
        const file = `${layoutKey}--${theme}.png`;
        fs.writeFileSync(path.join(outDir, file), Buffer.from(shot.result.data, 'base64'));
        shots.push({ layoutKey, theme, file });
        process.stdout.write('.');
      }
    }
    process.stdout.write('\n');

    const section = (layoutKey) => {
      const layout = LAYOUTS[layoutKey];
      const wide = layout.w > layout.h * 2;
      const cells = shots.filter((s) => s.layoutKey === layoutKey).map((s) => (
        `<figure><img loading="lazy" src="${s.file}" style="${wide ? 'width:100%' : 'height:' + Math.min(layout.h, 720) / 2 + 'px'}"><figcaption>${names[s.theme] || s.theme}</figcaption></figure>`
      )).join('\n');
      return `<h2>${layout.label}</h2><div class="${wide ? 'stack' : 'grid'}">${cells}</div>`;
    };
    const html = `<!doctype html><meta charset="utf-8"><title>YT Deck Player snapshots</title>
<style>body{background:#16171c;color:#ddd;font:13px/1.4 "Segoe UI",sans-serif;margin:20px}h2{margin:28px 0 10px}
.grid{display:flex;flex-wrap:wrap;gap:12px}.stack{display:grid;gap:10px}figure{margin:0}img{display:block;border:1px solid #333;background:#000}
figcaption{color:#999;padding:3px 0 0}</style>
<h1>YT Deck Player - ${shots.length} snapshots</h1>
${wantLayouts.filter((k) => LAYOUTS[k]).map(section).join('\n')}`;
    fs.writeFileSync(path.join(outDir, 'index.html'), html);
    console.log(`${shots.length} snapshots -> ${path.join(outDir, 'index.html')}`);
    await main.run('(() => { require("electron").app.exit(0); return true; })()').catch(() => {});
  } catch (err) {
    failed = err;
  }
  await sleep(400);
  try { child.kill(); } catch { /* already gone */ }
  if (failed) { console.error(failed.message || failed); process.exit(1); }
})();
