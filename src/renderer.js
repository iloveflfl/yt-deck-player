/* global YT */
const STORAGE_KEY = 'yt-deck-player-state-v12';
const LEGACY_STORAGE_KEYS = ['yt-deck-player-state-v11', 'yt-deck-player-state-v10', 'yt-deck-player-state-v9', 'yt-deck-player-state-v8', 'yt-deck-player-state-v7', 'yt-deck-player-state-v6', 'yt-deck-player-state-v5', 'yt-deck-player-state-v4', 'yt-deck-player-state-v3', 'yt-deck-player-state-v2', 'yt-deck-player-state-v1'];
const MODES = ['off', 'bag', 'chaos'];
// Chaos shuffle avoids re-playing any of this many most-recently-played tracks
// (shrinks automatically for small pools so selection can never starve).
const CHAOS_RECENT_AVOID = 15;
const SPEED_MIN = 0.25;
const SPEED_MAX = 2;
const SPEED_STEP = 0.1;
const LANG_ORDER = ['ko', 'en'];
// THEME_ORDER is derived from THEMES (see "Theme system" section below); 'adaptive' is appended last.

const I18N = {
  ko: {
    emptyTitle: '유튜브 링크나 칩을 올려 음악 덱을 구성하세요',
    emptySub: '브라우저에서 영상/플레이리스트를 끌어오거나 링크 버튼으로 저장할 수 있습니다',
    addLink: '링크 추가',
    addLinkCompact: '추가',
    refreshAll: '목록 갱신',
    refreshAllCompact: '갱신',
    onBoard: '온보드',
    library: '라이브러리',
    dropToOnBoard: '지금 들을 칩을 여기로 끌어오세요',
    dropToLibrary: '저장할 유튜브 링크를 여기에 놓으세요',
    addPlaylistTitle: '링크 추가',
    nameLabel: '표시 이름',
    namePlaceholder: '예: 전투 BGM / 던전 / 빗소리',
    urlLabel: 'YouTube 플레이리스트 또는 영상 링크',
    urlPlaceholder: 'https://www.youtube.com/playlist?list=... 또는 영상 링크',
    addHelp: '링크를 저장하면 곡 목록까지 자동으로 불러옵니다. 온보드에 직접 드롭한 링크는 이번 실행에서만 유지됩니다.',
    cancel: '취소',
    submit: '저장하고 불러오기',
    invalidUrl: '유효한 YouTube 링크를 넣어주세요.',
    importAllTitle: '곡 목록 갱신',
    importAllHelp: '저장된 공개 플레이리스트의 원본 곡 목록을 다시 불러옵니다. 수동으로 추가한 영상은 유지됩니다.',
    close: '닫기',
    importAll: '전체 갱신',
    toggleOnBoard: '온보드에 올리기/내리기',
    rename: '이름 바꾸기',
    renameTitle: '칩 이름 바꾸기',
    newNameLabel: '새 이름',
    save: '저장',
    alreadyOnBoard: '이미 온보드에 올라가 있습니다.',
    removedFromOnBoard: '온보드에서 내렸습니다.',
    nothingToDrop: '처리할 수 없는 드롭입니다.',
    refresh: '곡 목록 다시 불러오기',
    delete: '라이브러리에서 삭제',
    noPlaylistDrop: '플레이리스트 칩에는 다른 플레이리스트를 넣을 수 없습니다.',
    videoAdded: '영상이 칩에 추가되었습니다.',
    groupCreated: '영상 그룹 칩을 만들었습니다.',
    tempChip: '임시 칩',
    sessionOnly: '이번 실행만 유지',
    savedChip: '저장됨',
    prev: '이전',
    play: '재생',
    pause: '일시정지',
    next: '다음',
    pinLabel: '고정',
    dockLabel: '위치',
    dockFree: '위치 자유',
    reserveLabel: '자리 확보',
    reserveFailed: '확보 실패',
    bassLabel: '저음',
    speedShort: '배속',
    language: '언어',
    takeOffBoard: '온보드에서 내리기',
    recoveredNotice: '화면이 멈춰 다시 불러왔습니다 · 듣던 곡을 이어서 틉니다',
    themeGroupFlagship: '대표 테마',
    themeGroupArt: '그림이 있는 테마',
    themeGroupPlain: '색만 바꾸는 테마',
    shuffleOff: '셔플 끔',
    shuffleBag: '셔플 백',
    shuffleChaos: '완전 무작위',
    loop: '반복',
    themeGallery: '테마 목록',
    themeGalleryHint: '카드를 누르면 바로 적용됩니다. 우클릭으로 커스텀 테마를 만들 수 있습니다.',
    themeCurrent: '사용 중',
    themeNext: '다음 테마',
    themeCustomNew: '커스텀 테마',
    themeCountLabel: '개 테마',
    adTitle: '광고 처리',
    adHelp: '유튜브 화면으로 재생할 때 광고·추적 요청을 차단하고, 건너뛸 수 있는 광고는 버튼이 뜨는 즉시 자동으로 넘깁니다. 건너뛰기가 없는 광고는 소리를 끈 채 16배속으로 돌려 빠르게 끝냅니다(30초 광고가 약 4초). 광고가 끝나면 원래 배속과 소리로 돌아옵니다.',
    adOn: '켜기',
    adOff: '끄기',
    adBlocked: '차단한 요청',
    adSkipped: '자동으로 넘긴 광고',
    adUnit: '건',
    reserveSpace: '공간 예약',
    reserveSpaceTitle: '다른 창이 이 덱 영역을 침범하지 않게 합니다',
    controlSettings: '컨트롤 설정',
    knobTitle: '진행바 핸들',
    knobImage: '핸들 이미지',
    chooseImage: '이미지 선택',
    currentDefault: '현재: 기본 핸들',
    currentCustom: '현재: 커스텀 이미지',
    knobPreview: '크기 미리보기',
    knobSize: '핸들 크기',
    knobHelp: 'PNG/GIF/WebP/JPG를 사용할 수 있고, 크기를 조절하면 진행바와 미리보기에 바로 반영됩니다.',
    reset: '초기화',
    speedDown: '배속 낮추기',
    speedUp: '배속 높이기',
    customThemeTitle: '커스텀 테마',
    ctName: '테마 이름',
    ctBg0: '배경1',
    ctBg1: '배경2',
    ctAccent: '강조1',
    ctAccent2: '강조2',
    ctText: '글자',
    ctBgImage: '배경 이미지',
    ctNoImage: '이미지 없음',
    ctBgMode: '표시 방식',
    ctBgModeNone: '사용 안 함',
    ctBgModeCover: '이미지 채우기',
    ctBgModePattern: '패턴 반복',
    ctPatternSize: '패턴 크기',
    ctOpacity: '이미지 불투명도',
    ctSaved: '저장된 커스텀 테마',
    ctSavedHelp: '저장한 테마는 테마 버튼 순환에 포함됩니다.',
    ctApply: '적용',
    ctDelete: '삭제',
    ctSave: '테마 저장',
    ctUpdate: '현재 테마 수정',
    ctSaveAsNew: '새 테마로 저장',
    ctEmpty: '저장된 커스텀 테마가 없습니다.',
    ctRightClickHint: '우클릭: 커스텀 테마 편집',
    timeCard: '시간',
    timerLabel: '타이머',
    alarmLabel: '알람',
    timerStart: '시작',
    timerPause: '일시정지',
    timerResume: '재개',
    timerSleepHelp: '프리셋을 누르면 바로 시작 · 시간이 다 되면 그 곡을 마지막으로 정지',
    sleepLast: '마지막 곡',
    sleepArmedMsg: '타이머 종료 — 지금 곡을 끝으로 재생을 멈춥니다',
    sleepDoneMsg: '슬립 타이머 — 재생을 멈췄습니다',
    alarmDone: '알람 시각입니다 — 시계를 클릭해 해제하세요',
    alarmSetBtn: '설정',
    alarmClearBtn: '해제',
    alarmSilentHelp: '소리 없이 색으로만 알립니다',
    alarmFiredTip: '클릭해서 알람 해제',
    clockTitle: '시계 · 클릭: 타이머/알람',
    timerChipTip: '슬립 타이머 · 클릭: 시간 카드 · 휠: ±1분',
    tbTitle: '트랙 찾기',
    tbPlaceholder: '곡 · 아티스트 · 플레이리스트 검색 (초성 가능)',
    tbScopeBoard: '온보드',
    tbScopeLibrary: '라이브러리 전체',
    tbHint: '↑↓ 이동 · Enter 재생 · Esc 닫기',
    tbNoMatch: '검색 결과가 없습니다',
    tbEmptyScope: '이 범위에 트랙이 없습니다',
    tbTracks: '곡',
    tbOpen: '트랙 찾기 (Ctrl+F)',
    tbOffBoard: '라이브러리에서 재생 — 다음 곡은 온보드 풀에서 이어집니다',
    ytAccount: '구글 계정',
    ytSignIn: '구글 계정으로 로그인',
    ytSignOut: '로그아웃',
    ytSignedIn: '로그인됨',
    ytSignedOut: '로그인하지 않음',
    ytSignInHelp: '유튜브 공식 로그인 창이 열립니다. 비밀번호는 앱이 보거나 저장하지 않으며, 로그인 상태는 다음 실행에도 유지됩니다.',
    ytWhySignIn: '연령 제한 곡 재생과 내 재생목록 가져오기에 사용됩니다.',
    ytOpening: '로그인 창을 여는 중…',
    ytMyPlaylists: '내 재생목록 가져오기',
    ytLoadingPlaylists: '내 재생목록을 불러오는 중…',
    ytNoPlaylists: '가져올 재생목록이 없습니다.',
    ytPickHelp: '이미 있는 목록은 새로 만들지 않고 곡만 갱신합니다. 직접 추가한 곡은 그대로 보존됩니다.',
    ytStateNew: '새로 추가',
    ytStateLinked: '이미 있음 · 갱신',
    ytStateOverlap: '이름 겹침 · 별도 추가',
    ytImportSelected: '선택 항목 가져오기',
    ytSelectAll: '전체 선택',
    ytSelectNone: '선택 해제',
    ytImportDone: '재생목록 가져오기 완료',
    ytImportBusy: '가져오는 중…',
    ytRestrictedBadge: '임베드 차단 곡 · 유튜브 화면으로 재생 중',
    ytRestrictedOpening: '이 곡은 임베드가 막혀 있어 유튜브 화면으로 전환합니다…',
    ytEmbedRetry: '재생을 다시 시도하는 중…',
    ytNeedSignIn: '연령 제한 곡입니다. 구글 로그인 후 재생할 수 있습니다.',
    ytTracks: '곡',
    agTitle: '연령 제한 곡 처리',
    agHelp: '연령 제한 곡은 유튜브 정책상 앱 안에서는 재생할 수 없습니다(2020년부터 제3자 임베드 차단). 기본값은 조용히 건너뛰기입니다. 브라우저로 넘기는 옵션은 작업 중 큰 창이 갑자기 열리므로 직접 켤 때만 동작합니다.',
    agBrowser: '내 브라우저에서 재생',
    agSkip: '조용히 건너뛰기 (기본)',
    agKnown: '지금까지 확인된 연령 제한 곡',
    agUnit: '곡',
    agReset: '기록 지우기',
    agBadge: '연령',
    agBadgeTitle: '연령 제한 곡',
    tbOnlyGated: '연령 제한만',
    chTitle: '유튜브 채널에서 가져오기',
    chHelp: '로그인도, 설정도 필요 없습니다. 내 채널 주소만 붙여넣으면 공개 재생목록을 그대로 불러옵니다.',
    chPlaceholder: '@내채널  또는  youtube.com/@내채널',
    chLoad: '재생목록 불러오기',
    chLoading: '불러오는 중…',
    chWhere: '내 채널 주소 어디서 보나요?',
    chWhereSteps: '유튜브 접속 → 우측 상단 프로필 → 내 채널 → 주소창의 youtube.com/@... 부분을 복사해 붙여넣으세요. 비공개로 저장한 재생목록은 아래 고급 항목이 필요합니다.',
    chNeedInput: '채널 주소를 입력해 주세요.',
    chNone: '공개 재생목록을 찾지 못했습니다. 주소를 확인하거나, 재생목록이 비공개인지 확인해 주세요.',
    chFailed: '불러오지 못했습니다',
    chNotChannel: '재생목록/영상 링크가 아니라 채널 주소가 필요합니다. 재생목록 하나만 추가하려면 보드의 + 버튼을 쓰세요.',
    ytOpenBrowser: '브라우저에서 재생',
    ytOpenedBrowser: '연령 제한 곡 — 브라우저에서 재생 중입니다',
    ytRestrictedSkip: '연령 제한 곡을 건너뛰었습니다',
    ytBlockedSkip: '유튜브가 재생을 거부해 건너뛰었습니다',
    ytStalledSkip: '유튜브 화면이 시작되지 않아 건너뛰었습니다',
    ytAdNotice: '유튜브가 광고 차단을 감지해 경고를 띄웠습니다 · ☰ 메뉴에서 광고 처리를 끄면 사라집니다',
    ytAdNoticeSkip: '유튜브가 광고 차단을 이유로 재생을 멈춰 건너뛰었습니다 · ☰ 메뉴에서 광고 처리를 끌 수 있습니다',
    alarmChipTip: '알람 · 클릭: 시간 카드',
    minShort: '분',
  },
  en: {
    emptyTitle: 'Build your YouTube audio deck with links or chips',
    emptySub: 'Drag videos/playlists from YouTube, or save them with the link button',
    addLink: 'Add link',
    addLinkCompact: 'Add',
    refreshAll: 'Refresh',
    refreshAllCompact: 'Sync',
    onBoard: 'On board',
    library: 'Library',
    dropToOnBoard: 'Drop chips here to play them now',
    dropToLibrary: 'Drop YouTube links here to keep them as chips',
    addPlaylistTitle: 'Add link',
    nameLabel: 'Display name',
    namePlaceholder: 'Battle BGM / Dungeon / Rain loop',
    urlLabel: 'YouTube playlist or video link',
    urlPlaceholder: 'https://www.youtube.com/playlist?list=... or video link',
    addHelp: 'Saved links auto-load their track list. Links dropped directly onto On Board are temporary for this session.',
    cancel: 'Cancel',
    submit: 'Save and load',
    invalidUrl: 'Please enter a valid YouTube link.',
    importAllTitle: 'Refresh track lists',
    importAllHelp: 'Refreshes original YouTube playlist tracks. Videos you manually added to chips are preserved.',
    close: 'Close',
    importAll: 'Refresh all',
    toggleOnBoard: 'Toggle on board',
    rename: 'Rename',
    renameTitle: 'Rename chip',
    newNameLabel: 'New name',
    save: 'Save',
    alreadyOnBoard: 'Already on board.',
    removedFromOnBoard: 'Removed from On Board.',
    nothingToDrop: 'Nothing to drop here.',
    refresh: 'Reload tracks',
    delete: 'Remove from library',
    noPlaylistDrop: 'Playlist chips cannot be dropped onto another playlist chip.',
    videoAdded: 'Video added to chip.',
    groupCreated: 'Created a grouped video chip.',
    tempChip: 'Temporary chip',
    sessionOnly: 'Session only',
    savedChip: 'Saved',
    prev: 'Prev',
    play: 'Play',
    pause: 'Pause',
    next: 'Next',
    pinLabel: 'Pin',
    dockLabel: 'Dock',
    dockFree: 'Floating',
    reserveLabel: 'Reserve',
    reserveFailed: 'Reserve failed',
    bassLabel: 'Bass',
    speedShort: 'Speed',
    language: 'Language',
    takeOffBoard: 'Take off the board',
    recoveredNotice: 'The screen stopped and was loaded again · carrying on with the track',
    themeGroupFlagship: 'Flagship',
    themeGroupArt: 'Illustrated',
    themeGroupPlain: 'Palette only',
    shuffleOff: 'Shuffle off',
    shuffleBag: 'Shuffle bag',
    shuffleChaos: 'Chaos',
    loop: 'Loop',
    themeGallery: 'Themes',
    themeGalleryHint: 'Pick a card to apply it. Right-click the theme chip to build your own.',
    themeCurrent: 'in use',
    themeNext: 'Next theme',
    themeCustomNew: 'Custom theme',
    themeCountLabel: 'themes',
    adTitle: 'Ad handling',
    adHelp: 'Blocks ad and tracking requests on the YouTube view, and presses skip the moment the button appears. An ad with no skip button is run out at 16x with the sound off - a 30-second one takes about four - and your own speed and volume come back when it ends.',
    adOn: 'On',
    adOff: 'Off',
    adBlocked: 'Requests blocked',
    adSkipped: 'Ads skipped',
    adUnit: '',
    reserveSpace: 'Reserve space',
    reserveSpaceTitle: 'Keep other maximized windows out of this deck area',
    controlSettings: 'Control settings',
    knobTitle: 'Progress handle',
    knobImage: 'Handle image',
    chooseImage: 'Choose image',
    currentDefault: 'Current: default handle',
    currentCustom: 'Current: custom image',
    knobPreview: 'Size preview',
    knobSize: 'Handle size',
    knobHelp: 'PNG/GIF/WebP/JPG are supported. Size changes update both the progress bar and preview immediately.',
    reset: 'Reset',
    speedDown: 'Slow down',
    speedUp: 'Speed up',
    customThemeTitle: 'Custom theme',
    ctName: 'Theme name',
    ctBg0: 'Background 1',
    ctBg1: 'Background 2',
    ctAccent: 'Accent 1',
    ctAccent2: 'Accent 2',
    ctText: 'Text',
    ctBgImage: 'Background image',
    ctNoImage: 'No image',
    ctBgMode: 'Display mode',
    ctBgModeNone: 'Off',
    ctBgModeCover: 'Fill image',
    ctBgModePattern: 'Repeat as pattern',
    ctPatternSize: 'Pattern size',
    ctOpacity: 'Image opacity',
    ctSaved: 'Saved custom themes',
    ctSavedHelp: 'Saved themes join the theme button cycle.',
    ctApply: 'Apply',
    ctDelete: 'Delete',
    ctSave: 'Save theme',
    ctUpdate: 'Update this theme',
    ctSaveAsNew: 'Save as new',
    ctEmpty: 'No saved custom themes yet.',
    ctRightClickHint: 'Right-click: edit custom theme',
    timeCard: 'Time',
    timerLabel: 'Timer',
    alarmLabel: 'Alarm',
    timerStart: 'Start',
    timerPause: 'Pause',
    timerResume: 'Resume',
    timerSleepHelp: 'Presets start instantly · playback stops after the song playing when time runs out',
    sleepLast: 'Last song',
    sleepArmedMsg: 'Timer done — stopping after this song',
    sleepDoneMsg: 'Sleep timer — playback stopped',
    alarmDone: 'Alarm time — click the clock to dismiss',
    alarmSetBtn: 'Set',
    alarmClearBtn: 'Clear',
    alarmSilentHelp: 'Color-only, no sound',
    alarmFiredTip: 'Click to dismiss the alarm',
    clockTitle: 'Clock · click for timer & alarm',
    timerChipTip: 'Sleep timer · click: time card · wheel: ±1 min',
    tbTitle: 'Find tracks',
    tbPlaceholder: 'Search title, artist, or playlist',
    tbScopeBoard: 'On board',
    tbScopeLibrary: 'Whole library',
    tbHint: '↑↓ move · Enter play · Esc close',
    tbNoMatch: 'No matching tracks',
    tbEmptyScope: 'No tracks in this scope',
    tbTracks: 'tracks',
    tbOpen: 'Find tracks (Ctrl+F)',
    tbOffBoard: 'Played from the library — the next song continues from the on-board pool',
    ytAccount: 'Google account',
    ytSignIn: 'Sign in with Google',
    ytSignOut: 'Sign out',
    ytSignedIn: 'Signed in',
    ytSignedOut: 'Not signed in',
    ytSignInHelp: 'The official YouTube sign-in window opens. The app never sees or stores your password, and the session is kept for next time.',
    ytWhySignIn: 'Used to play age-restricted tracks and to import your own playlists.',
    ytOpening: 'Opening the sign-in window…',
    ytMyPlaylists: 'Import my playlists',
    ytLoadingPlaylists: 'Loading your playlists…',
    ytNoPlaylists: 'No playlists to import.',
    ytPickHelp: 'Playlists you already have are refreshed in place, never duplicated. Videos you added yourself are kept.',
    ytStateNew: 'New',
    ytStateLinked: 'Already here · refresh',
    ytStateOverlap: 'Same name · add separately',
    ytImportSelected: 'Import selected',
    ytSelectAll: 'Select all',
    ytSelectNone: 'Clear selection',
    ytImportDone: 'Playlist import finished',
    ytImportBusy: 'Importing…',
    ytRestrictedBadge: 'Embedding disabled · playing on the YouTube page',
    ytRestrictedOpening: 'Embedding is disabled for this track — switching to the YouTube page…',
    ytEmbedRetry: 'Retrying playback…',
    ytNeedSignIn: 'This track is age-restricted. Sign in with Google to play it.',
    ytTracks: 'tracks',
    agTitle: 'Age-restricted tracks',
    agHelp: 'YouTube blocks age-restricted videos from embedding (third-party embeds since 2020), so they cannot play in the deck. The default is to skip them quietly. Handing one to your browser opens a full window over whatever you are doing, so it only happens if you turn it on.',
    agBrowser: 'Play in my browser',
    agSkip: 'Skip quietly (default)',
    agKnown: 'Age-restricted tracks found so far',
    agUnit: 'tracks',
    agReset: 'Clear the list',
    agBadge: '18+',
    agBadgeTitle: 'Age-restricted track',
    tbOnlyGated: 'Age-restricted only',
    chTitle: 'Import from a YouTube channel',
    chHelp: 'No sign-in, no setup. Paste your channel address and its public playlists come straight in.',
    chPlaceholder: '@yourchannel  or  youtube.com/@yourchannel',
    chLoad: 'Load playlists',
    chLoading: 'Loading...',
    chWhere: 'Where do I find my channel address?',
    chWhereSteps: 'Open YouTube, click your profile picture, choose Your channel, then copy the youtube.com/@... part of the address bar. Playlists you saved as private need the advanced section below.',
    chNeedInput: 'Enter a channel address first.',
    chNone: 'No public playlists found. Check the address, or the playlists may be private.',
    chFailed: 'Could not load',
    chNotChannel: 'That is a playlist or video link, not a channel address. To add a single playlist, use the + button on the board.',
    ytOpenBrowser: 'Play in browser',
    ytOpenedBrowser: 'Age-restricted track — playing in your browser',
    ytRestrictedSkip: 'Skipped an age-restricted track',
    ytBlockedSkip: 'Skipped: YouTube refused to play this one',
    ytStalledSkip: 'Skipped: the YouTube view never started',
    ytAdNotice: 'YouTube detected ad blocking and put up a warning · turn ad handling off in the ☰ menu to clear it',
    ytAdNoticeSkip: 'Skipped: YouTube held playback over ad blocking · ad handling can be turned off in the ☰ menu',
    alarmChipTip: 'Alarm · click: time card',
    minShort: 'min',
  },
};

/* =========================================================================
 * Theme system
 * -------------------------------------------------------------------------
 * To add a theme:
 *   1. Add one entry to THEMES below. Required keys:
 *        name, bg0, bg1, panel, panel2, text, muted, accent, accent2
 *      Optional keys:
 *        good, light (true for bright themes -> body.light-theme fixes),
 *        line, art / artOpacity / artSize / artPosition (overlay image)
 *   2. Optionally add a `body[data-theme="<key>"]` block in styles.css
 *      (see the per-theme sections near the end of that file).
 *   3. Run `npm run check` to validate the registry.
 * THEME_ORDER (the cycle order of the theme button) is derived from the
 * insertion order of THEMES, with 'adaptive' appended automatically.
 * ========================================================================= */
const THEMES = {
  aurora: { name: 'Aurora Carbon', bg0: '#07090f', bg1: '#10141f', panel: 'rgba(19,24,37,.92)', panel2: 'rgba(12,15,25,.95)', text: '#edf3ff', muted: '#8f9bb3', accent: '#7bdcff', accent2: '#b28cff', good: '#7bffb3' },
  nord: { name: 'Nord Studio', bg0: '#1f2430', bg1: '#2e3440', panel: 'rgba(46,52,64,.94)', panel2: 'rgba(33,38,50,.96)', text: '#eceff4', muted: '#a7b1c2', accent: '#88c0d0', accent2: '#a3be8c', good: '#8fbcbb' },
  dracula: { name: 'Dracula Neon', bg0: '#15161f', bg1: '#282a36', panel: 'rgba(40,42,54,.94)', panel2: 'rgba(22,23,31,.96)', text: '#f8f8f2', muted: '#b6b6c8', accent: '#bd93f9', accent2: '#ff79c6', good: '#50fa7b' },
  solarized: { name: 'Solar Amber', bg0: '#001f27', bg1: '#002b36', panel: 'rgba(0,43,54,.94)', panel2: 'rgba(0,31,39,.96)', text: '#eee8d5', muted: '#93a1a1', accent: '#b58900', accent2: '#cb4b16', good: '#859900' },
  rosepine: { name: 'Rosé Pine', bg0: '#111019', bg1: '#191724', panel: 'rgba(31,29,46,.94)', panel2: 'rgba(25,23,36,.96)', text: '#e0def4', muted: '#908caa', accent: '#ebbcba', accent2: '#c4a7e7', good: '#9ccfd8' },
  catlatte: { name: 'Catppuccin Latte', light: true, bg0: '#eff1f5', bg1: '#e6e9ef', panel: 'rgba(220,224,232,.96)', panel2: 'rgba(239,241,245,.98)', text: '#4c4f69', muted: '#6c6f85', accent: '#1e66f5', accent2: '#8839ef', good: '#40a02b' },
  nordsnow: { name: 'Nord Snow', light: true, bg0: '#eceff4', bg1: '#e5e9f0', panel: 'rgba(216,222,233,.96)', panel2: 'rgba(236,239,244,.98)', text: '#2e3440', muted: '#5f6b7a', accent: '#5e81ac', accent2: '#88c0d0', good: '#a3be8c' },
  lemontart: { name: 'Lemon Tart', light: true, bg0: '#fff8d7', bg1: '#fff0ad', panel: 'rgba(255,250,224,.97)', panel2: 'rgba(255,246,198,.98)', text: '#342a05', muted: '#7a6928', accent: '#f2c94c', accent2: '#27ae60', good: '#219653' },
  lightleaf: { name: 'Light Leaf', light: true, bg0: '#f1f8ef', bg1: '#e0f0da', panel: 'rgba(246,251,244,.97)', panel2: 'rgba(225,239,220,.98)', text: '#19351f', muted: '#58705a', accent: '#57a773', accent2: '#8fcf9f', good: '#2f855a' },
  whitepink: { name: 'Blush Gallery', light: true, bg0: '#fff7fb', bg1: '#ffe8f1', panel: 'rgba(255,250,252,.97)', panel2: 'rgba(255,239,246,.98)', text: '#37202a', muted: '#805b68', accent: '#f3a6bf', accent2: '#c95f83', good: '#7bbf9e' },
  kucrimson: { name: 'KU Crimson White', bg0: '#fffafa', bg1: '#f6edf0', panel: 'rgba(255,255,255,.985)', panel2: 'rgba(250,244,246,.99)', text: '#2a1518', muted: '#72535a', accent: '#7a001f', accent2: '#9b263c', good: '#2f7d58', light: true },
  moonlitfamiliar: { name: 'Moonlit Familiar', bg0: '#0a1538', bg1: '#13255f', panel: 'rgba(10,18,49,.88)', panel2: 'rgba(8,14,37,.93)', text: '#fff7c9', muted: '#d7cd90', accent: '#f5e56f', accent2: '#ffb347', good: '#f7ef8b', art: 'assets/moonlit-familiar.png', artOpacity: 0.16, artSize: 'auto 82%', artPosition: 'left center', line: 'rgba(245,229,111,0.28)', emblem: 'assets/emblem-moonlitfamiliar.png', texture: 'stars' },
  ribboncandy: { name: 'Ribbon Candy', light: true, bg0: '#ffeef7', bg1: '#ffdbe9', panel: 'rgba(255,249,252,.90)', panel2: 'rgba(255,242,248,.94)', text: '#7a3e72', muted: '#aa74a3', accent: '#d55ac7', accent2: '#7cc8ff', good: '#ffd36f', art: 'assets/ribbon-candy.png', artOpacity: 0.18, artSize: 'auto 86%', artPosition: 'left center', line: 'rgba(213,90,199,0.20)', emblem: 'assets/emblem-ribboncandy.png', texture: 'dots' },
  crayonnight: { name: 'Crayon Pastel Night', bg0: '#131c44', bg1: '#1e2c63', panel: 'rgba(23,33,76,.90)', panel2: 'rgba(15,23,58,.94)', text: '#fdf3c0', muted: '#bfb98d', accent: '#f7dc5c', accent2: '#ff9d5c', good: '#ffe98a', art: 'assets/crayon-night.svg', artOpacity: 0.34, artSize: 'auto 80%', artPosition: 'left center', line: 'rgba(247,220,92,0.30)', emblem: 'assets/emblem-crayonnight.png', texture: 'stars' },
  crayonbloom: { name: 'Crayon Pastel Bloom', light: true, bg0: '#ffeef4', bg1: '#ffdfe9', panel: 'rgba(255,251,253,.92)', panel2: 'rgba(255,244,249,.95)', text: '#69375d', muted: '#9c6a8e', accent: '#f06fa8', accent2: '#7cc3ea', good: '#e8b64c', art: 'assets/crayon-bloom.svg', artOpacity: 0.30, artSize: 'auto 82%', artPosition: 'left center', line: 'rgba(240,111,168,0.24)', emblem: 'assets/emblem-crayonbloom.png', texture: 'paper' },
  crayoncotton: { name: 'Crayon Pastel Cotton', light: true, bg0: '#fdf7ec', bg1: '#f1ecfd', panel: 'rgba(255,253,248,.93)', panel2: 'rgba(250,245,255,.95)', text: '#41406b', muted: '#807ea3', accent: '#8a8fe0', accent2: '#f592b8', good: '#f2c94c', art: 'assets/crayon-cotton.svg', artOpacity: 0.32, artSize: 'auto 82%', artPosition: 'left center', line: 'rgba(138,143,224,0.26)', emblem: 'assets/emblem-crayoncotton.png', texture: 'paper' },
  cutiefur: { name: 'Cutie Fur', light: true, bg0: '#fdf3e7', bg1: '#f7e3cd', panel: 'rgba(255,251,244,.93)', panel2: 'rgba(252,243,231,.95)', text: '#5b3a26', muted: '#97714f', accent: '#d98d55', accent2: '#f0a3b0', good: '#8fbf74', line: 'rgba(217,141,85,0.26)' },
  dusktape: { name: 'Dusk Tape', bg0: '#050c12', bg1: '#0f2029', panel: 'rgba(13,31,41,.90)', panel2: 'rgba(7,18,25,.94)', text: '#f6e9dc', muted: '#93a6ac', accent: '#f8930f', accent2: '#5fb6c8', good: '#6fd3b8', art: 'assets/dusk-tape.png', artOpacity: 0.20, artSize: 'auto 84%', artPosition: 'left center', line: 'rgba(248,147,15,0.26)', emblem: 'assets/emblem-dusktape.png', texture: 'weave' },
  crtphosphor: { name: 'CRT Phosphor', bg0: '#000000', bg1: '#061009', panel: 'rgba(6,18,10,.92)', panel2: 'rgba(2,8,4,.96)', text: '#8ef0a4', muted: '#4f8f63', accent: '#60d878', accent2: '#b9ffcb', good: '#60d878', art: 'assets/crt-phosphor.png', artOpacity: 0.22, artSize: 'auto 84%', artPosition: 'left center', line: 'rgba(96,216,120,0.30)', emblem: 'assets/emblem-crtphosphor.png', texture: 'scan' },
  risopress: { name: 'Riso Press', light: true, bg0: '#f4f1e6', bg1: '#e9e4d4', panel: 'rgba(252,250,243,.97)', panel2: 'rgba(244,241,230,.98)', text: '#141414', muted: '#5d5a52', accent: '#f03000', accent2: '#2b2926', good: '#3f7a4f', art: 'assets/riso-press.png', artOpacity: 0.16, artSize: 'auto 86%', artPosition: 'left center', line: 'rgba(20,20,20,0.34)', emblem: 'assets/emblem-risopress.png', texture: 'paper' },
  neonarcade: { name: 'Neon Arcade', bg0: '#05000f', bg1: '#150141', panel: 'rgba(18,2,54,.88)', panel2: 'rgba(9,0,30,.93)', text: '#f4e9ff', muted: '#9d8ac6', accent: '#ff2fd0', accent2: '#22e7ff', good: '#8cff5a', art: 'assets/neon-arcade.png', artOpacity: 0.26, artSize: 'auto 88%', artPosition: 'left center', line: 'rgba(255,47,208,0.34)', emblem: 'assets/emblem-neonarcade.png', texture: 'scan' },
  sumiink: { name: 'Sumi Ink', light: true, bg0: '#f7f5f0', bg1: '#eeebe3', panel: 'rgba(255,255,255,.95)', panel2: 'rgba(248,246,241,.97)', text: '#141210', muted: '#6b6660', accent: '#2f2c28', accent2: '#b0210f', good: '#4a6b4f', art: 'assets/sumi-ink.png', artOpacity: 0.20, artSize: 'auto 88%', artPosition: 'left center', line: 'rgba(20,18,16,0.22)', emblem: 'assets/emblem-sumiink.png', texture: 'paper' },
  woodblockfall: { name: 'Woodblock Fall', light: true, bg0: '#f6efdd', bg1: '#ead9bd', panel: 'rgba(253,248,236,.96)', panel2: 'rgba(246,238,221,.97)', text: '#3b2a1c', muted: '#7c6650', accent: '#d2622a', accent2: '#7a7f46', good: '#8c7a3f', art: 'assets/woodblock-fall.png', artOpacity: 0.22, artSize: 'auto 86%', artPosition: 'left center', line: 'rgba(210,98,42,0.30)', emblem: 'assets/emblem-woodblockfall.png', texture: 'paper' },
  tidepool: { name: 'Tidepool', bg0: '#000305', bg1: '#02121a', panel: 'rgba(2,16,20,.90)', panel2: 'rgba(0,7,10,.95)', text: '#d8fff0', muted: '#6c9a90', accent: '#2ef0a8', accent2: '#9ee34a', good: '#7ef7d8', art: 'assets/tidepool-glow.png', artOpacity: 0.30, artSize: 'auto 86%', artPosition: 'left center', line: 'rgba(46,240,168,0.26)', emblem: 'assets/emblem-tidepool.png', texture: 'rings' },
  blueprint: { name: 'Blueprint', light: true, bg0: '#e8eef6', bg1: '#dbe6f2', panel: 'rgba(244,248,253,.82)', panel2: 'rgba(232,240,249,.86)', text: '#0b2c5e', muted: '#5d7ba3', accent: '#0d5bd4', accent2: '#00387c', good: '#0f8a7a', art: 'assets/blueprint.png', artOpacity: 0.26, artSize: 'auto 88%', artPosition: 'left center', line: 'rgba(11,44,94,0.34)', emblem: 'assets/emblem-blueprint.png', texture: 'grid' },
  cassette: { name: 'Cassette Deck', bg0: '#0b0b0c', bg1: '#1c1e20', panel: 'rgba(42,44,47,.96)', panel2: 'rgba(24,26,28,.97)', text: '#e8e6e0', muted: '#9aa3a8', accent: '#f77f00', accent2: '#b8c2c8', good: '#7fd18a', art: 'assets/cassette.png', artOpacity: 0.20, artSize: 'auto 82%', artPosition: 'left center', line: 'rgba(184,194,200,0.24)', emblem: 'assets/emblem-cassette.png', texture: 'weave' },
  stainedglass: { name: 'Stained Glass', bg0: '#04050a', bg1: '#0a1020', panel: 'rgba(9,15,30,.94)', panel2: 'rgba(4,7,15,.96)', text: '#f2ecdf', muted: '#8d93a8', accent: '#1f8fd6', accent2: '#c62134', good: '#2f9e6a', art: 'assets/stained.png', artOpacity: 0.34, artSize: 'auto 90%', artPosition: 'left center', line: 'rgba(31,143,214,0.30)', emblem: 'assets/emblem-stainedglass.png', texture: 'grid' },
  zenma: { name: 'Zen Ma', light: true, bg0: '#f3ece0', bg1: '#e9e0cf', panel: 'rgba(250,246,238,.94)', panel2: 'rgba(243,236,224,.96)', text: '#3a3730', muted: '#8b8677', accent: '#8a8a6e', accent2: '#c4622a', good: '#6f7f5e', art: 'assets/zen-sand.png', artOpacity: 0.24, artSize: 'auto 92%', artPosition: 'left center', line: 'rgba(58,55,48,0.14)', emblem: 'assets/emblem-zenma.png', texture: 'paper' },
  comicpop: { name: 'Comic Pop', light: true, bg0: '#fff8e6', bg1: '#ffeec4', panel: 'rgba(255,255,255,.97)', panel2: 'rgba(255,248,230,.98)', text: '#0a0a0a', muted: '#5a5a5a', accent: '#e01b1b', accent2: '#1652d6', good: '#f5c400', art: 'assets/comic-pop.png', artOpacity: 0.20, artSize: 'auto 88%', artPosition: 'left center', line: 'rgba(10,10,10,0.55)', emblem: 'assets/emblem-comicpop.png', texture: 'dots' },
  aquagel: { name: 'Aqua Gel', light: true, bg0: '#dff4fb', bg1: '#bfe8f6', panel: 'rgba(255,255,255,.70)', panel2: 'rgba(228,247,253,.78)', text: '#093344', muted: '#4b7f95', accent: '#00a6d6', accent2: '#0cd3d3', good: '#22c08a', art: 'assets/aqua-gel.png', artOpacity: 0.26, artSize: 'auto 86%', artPosition: 'left center', line: 'rgba(0,166,214,0.26)', emblem: 'assets/emblem-aquagel.png', texture: 'bubble' },
  mochi: { name: 'Mochi Mochi', light: true, bg0: '#f7f1ef', bg1: '#e7dbd8', panel: 'rgba(255,253,252,.95)', panel2: 'rgba(248,241,239,.96)', text: '#4b3a3c', muted: '#907a7c', accent: '#d0778c', accent2: '#7f9c7a', good: '#7fa87c', art: 'assets/mochi.png', artOpacity: 0.18, artSize: 'auto 86%', artPosition: 'left center', line: 'rgba(208,119,140,0.20)', mascot: 'assets/mascot-mochi.png', texture: 'paper' },
  boba: { name: 'Brown Sugar Boba', bg0: '#150e0a', bg1: '#2b1c12', panel: 'rgba(50,32,22,.92)', panel2: 'rgba(30,19,13,.95)', text: '#f7e7cf', muted: '#b0947a', accent: '#e0a45c', accent2: '#efdcc0', good: '#9ec27a', art: 'assets/boba.png', artOpacity: 0.14, artSize: 'auto 88%', artPosition: 'left center', line: 'rgba(224,164,92,0.26)', mascot: 'assets/mascot-boba.png', texture: 'bubble' },
  penguin: { name: 'Penguin Cafe', light: true, bg0: '#ecf6f5', bg1: '#d8ecea', panel: 'rgba(255,255,255,.96)', panel2: 'rgba(240,249,248,.97)', text: '#1f2c33', muted: '#63808a', accent: '#ff7a45', accent2: '#2b3a44', good: '#2f9e8a', art: 'assets/penguin.png', artOpacity: 0.20, artSize: 'auto 84%', artPosition: 'left center', line: 'rgba(43,58,68,0.18)', mascot: 'assets/mascot-penguin.png', texture: 'paper' },
  cloudsoda: { name: 'Cloud Soda', light: true, bg0: '#e9f2ff', bg1: '#f7e7f3', panel: 'rgba(255,255,255,.90)', panel2: 'rgba(246,250,255,.94)', text: '#3b4a6b', muted: '#7483aa', accent: '#5b8fe0', accent2: '#e8a92e', good: '#5cbfa6', art: 'assets/cloud-soda.png', artOpacity: 0.24, artSize: 'auto 88%', artPosition: 'left center', line: 'rgba(91,143,224,0.26)', mascot: 'assets/mascot-cloudsoda.png', texture: 'bubble' },
  velvetkuro: { name: 'Velvet Kuro', bg0: '#08060f', bg1: '#181033', panel: 'rgba(26,16,48,.92)', panel2: 'rgba(14,8,28,.95)', text: '#f4e8ff', muted: '#a48fc4', accent: '#ff5fa2', accent2: '#dcb0ff', good: '#8de6c4', art: 'assets/velvet-kuro.png', artOpacity: 0.22, artSize: 'auto 86%', artPosition: 'left center', line: 'rgba(255,95,162,0.28)', mascot: 'assets/mascot-velvetkuro.png', texture: 'stars' },
  stickerdiary: { name: 'Sticker Diary', light: true, bg0: '#fdf8f0', bg1: '#f4e9da', panel: 'rgba(255,253,248,.96)', panel2: 'rgba(250,244,234,.97)', text: '#4a3f38', muted: '#8d7b6c', accent: '#ef7fa2', accent2: '#5fbdae', good: '#86b45c', art: 'assets/sticker-diary.png', artOpacity: 0.16, artSize: 'auto 88%', artPosition: 'left center', line: 'rgba(239,127,162,0.26)', mascot: 'assets/mascot-stickerdiary.png', texture: 'paper' },
  astrocat: { name: 'Astro Cat', bg0: '#060a18', bg1: '#111c3a', panel: 'rgba(20,30,58,.90)', panel2: 'rgba(11,18,38,.94)', text: '#e8eeff', muted: '#8f9dc8', accent: '#7ce0c8', accent2: '#ffb38a', good: '#9ad6ff', art: 'assets/astro-cat.png', artOpacity: 0.26, artSize: 'auto 90%', artPosition: 'left center', line: 'rgba(124,224,200,0.26)', mascot: 'assets/mascot-astrocat.png', texture: 'stars' },
  cozyyarn: { name: 'Cozy Yarn', light: true, bg0: '#f6f0e7', bg1: '#e9dccb', panel: 'rgba(253,249,242,.96)', panel2: 'rgba(246,239,229,.97)', text: '#4c4038', muted: '#8d7d6e', accent: '#c9806f', accent2: '#93a577', good: '#7f9a63', art: 'assets/cozy-yarn.png', artOpacity: 0.20, artSize: 'auto 88%', artPosition: 'left center', line: 'rgba(201,128,111,0.24)', mascot: 'assets/mascot-cozyyarn.png', texture: 'chevron' },
  bakery: { name: 'Bakery', light: true, bg0: '#fdf6e6', bg1: '#f3e3c6', panel: 'rgba(255,252,244,.96)', panel2: 'rgba(250,242,227,.97)', text: '#4d3a24', muted: '#8f7355', accent: '#d9863a', accent2: '#e2557f', good: '#87a552', art: 'assets/bakery.png', artOpacity: 0.18, artSize: 'auto 86%', artPosition: 'left center', line: 'rgba(217,134,58,0.26)', mascot: 'assets/mascot-bakery.png', texture: 'dots' },
  turntable: { name: 'Turntable', bg0: '#120d09', bg1: '#251a11', panel: 'rgba(40,28,19,.93)', panel2: 'rgba(24,17,11,.96)', text: '#f0e3d2', muted: '#a48c72', accent: '#e0a13c', accent2: '#c96a3a', good: '#a3b96d', art: 'assets/turntable.png', artOpacity: 0.20, artSize: 'auto 92%', artPosition: 'left center', line: 'rgba(224,161,60,0.28)', emblem: 'assets/emblem-turntable.png', texture: 'rings' },
  terminal: { name: 'Terminal', bg0: '#0b0d10', bg1: '#12161c', panel: 'rgba(15,19,25,.96)', panel2: 'rgba(9,12,16,.97)', text: '#d7dce3', muted: '#69727f', accent: '#7fd88f', accent2: '#e0b341', good: '#7fd88f', line: 'rgba(215,220,227,0.22)', texture: 'grid' },
  metroline: { name: 'Metro Line', light: true, bg0: '#ffffff', bg1: '#eef1f5', panel: 'rgba(255,255,255,.97)', panel2: 'rgba(247,249,252,.98)', text: '#1c2530', muted: '#68737f', accent: '#e8442e', accent2: '#1b62c4', good: '#17a05a', line: 'rgba(28,37,48,0.16)', texture: 'grid' },
  pixelquest: { name: 'Pixel Quest', bg0: '#1a1c2c', bg1: '#262b44', panel: 'rgba(41,47,74,.95)', panel2: 'rgba(28,32,52,.97)', text: '#f4f4f4', muted: '#9aa3bd', accent: '#ffcd75', accent2: '#38b764', good: '#41a6f6', art: 'assets/pixel-quest.png', artOpacity: 0.22, artSize: 'auto 92%', artPosition: 'left center', line: 'rgba(255,205,117,0.28)', mascot: 'assets/mascot-pixelquest.png', texture: 'pixel' },
  hologram: { name: 'Hologram', bg0: '#03060c', bg1: '#06121c', panel: 'rgba(8,22,34,.84)', panel2: 'rgba(4,12,20,.90)', text: '#dff6ff', muted: '#6fa3b8', accent: '#35e6ff', accent2: '#ff5fd0', good: '#7cffcf', art: 'assets/hologram.png', artOpacity: 0.40, artSize: 'auto 96%', artPosition: 'left center', line: 'rgba(53,230,255,0.30)', mascot: 'assets/mascot-hologram.png', texture: 'scan' },
  newsprint: { name: 'Newsprint', light: true, bg0: '#f7f4ec', bg1: '#e9e4d6', panel: 'rgba(252,250,244,.97)', panel2: 'rgba(244,241,232,.98)', text: '#16140f', muted: '#5c5749', accent: '#b3231f', accent2: '#16140f', good: '#3f6b3a', line: 'rgba(22,20,15,0.30)', texture: 'dots' },
  glass: { name: 'Glass', bg0: '#0d141d', bg1: '#182534', panel: 'rgba(150,182,216,.13)', panel2: 'rgba(120,150,185,.10)', text: '#eef5fc', muted: '#9fb4c8', accent: '#9fd8ff', accent2: '#c9b7ff', good: '#9fffd8', line: 'rgba(214,235,255,0.22)' },
  robot: { name: 'Robot', bg0: '#0b0e12', bg1: '#141a21', panel: 'rgba(24,31,39,.94)', panel2: 'rgba(15,20,26,.96)', text: '#d9f3e8', muted: '#7e948d', accent: '#39e6a3', accent2: '#ff8a3d', good: '#a7f26a', line: 'rgba(57,230,163,0.24)' },
};
const THEME_ORDER = [...Object.keys(THEMES), 'adaptive'];
// The themes the gallery puts on its first shelf.
const FLAGSHIP_THEMES = ['aurora', 'velvetkuro', 'bakery', 'moonlitfamiliar', 'sumiink', 'neonarcade', 'pixelquest', 'newsprint'];

let player = null;
let ready = false;
let draggingPlaylistId = null;
let draggingSource = null;
let contextPlaylistId = null;
let progressTimer = null;
let progressRaf = null;
let progressRewindRaf = null;
let isRewindingProgress = false;
let isScrubbingProgress = false;
let scrubPointerId = null;
let scrubPreview = { time: 0, duration: 0, lastSeekAt: 0 };
let suppressProgressClickUntil = 0;
let lastProgressSample = { time: 0, duration: 0, sampledAt: 0, state: -1 };
let smoothProgress = { time: 0, duration: 0, lastFrameAt: 0, playing: false, rate: 1, correction: 0, correctionUntil: 0 };
let subtitleRestoreTimer = null;
let clockTimer = null;
let queueBag = [];
let historyStack = [];
let currentItem = null;
let sequentialIndex = -1;
let pinEnabled = true;
let originForPlayer = window.location.origin;
let activeOnBoard = [];
let onboardDirty = false;
let badItemKeys = new Set();
let autoSkipCount = 0;
let lastAutoSkipAt = 0;
let persistentSaveTimer = null;
let localSaveTimer = null;
let lastAppliedAdaptiveKey = '';
let gracefulClosing = false;


const defaultState = {
  library: [],
  onBoard: [],
  playback: {
    shuffleMode: 'off',
    loop: true,
    volume: 72,
    playbackRate: 1,
    bassBoost: 0,
  },
  settings: {
    apiKey: '',
    opacity: 0.96,
    skipBadVideos: true,
    themeMode: 'aurora',
    language: 'ko',
    reserveSpace: true,
    progressKnobImage: '',
    progressKnobSize: 1,
    customThemes: [],
    // Video ids YouTube refuses to embed (age-restricted or embedding off).
    // Remembering them means the deck can go straight to the YouTube view
    // next time instead of failing into it.
    channelUrl: '',
    gatedPolicy: 'skip',
    // Drop ad/tracking requests on the YouTube view and press the skip button
    // as soon as it appears. See the ad handling notes in main.js.
    blockAds: true,
    restrictedIds: [],
    restrictedIdsVerified: false,
    gatedSkipDefault: false,
    // Videos that need a signed-in browser session (age gate).
    gatedIds: [],
    alarmTime: '',
  },
};

let state = loadState();
activeOnBoard = [...state.onBoard];

const $ = (sel) => document.querySelector(sel);
const els = {
  app: $('#app'),
  statusText: $('#statusText'),
  deckClock: $('#deckClock'),
  bigClock: $('#bigClock'),
  searchBtn: $('#searchBtn'),
  accountBtn: $('#accountBtn'),
  previewPanel: $('#previewPanel'),
  timerChip: $('#timerChip'),
  alarmChip: $('#alarmChip'),
  previewFallback: $('#previewFallback'),
  ytPoster: $('#ytPoster'),
  trackTitle: $('#trackTitle'),
  trackSub: $('#trackSub'),
  currentTime: $('#currentTime'),
  durationTime: $('#durationTime'),
  progressWrap: $('#progressWrap'),
  progressFill: $('#progressFill'),
  progressKnob: $('#progressKnob'),
  prevBtn: $('#prevBtn'),
  playBtn: $('#playBtn'),
  nextBtn: $('#nextBtn'),
  shuffleBtn: $('#shuffleBtn'),
  loopBtn: $('#loopBtn'),
  speedDownBtn: $('#speedDownBtn'),
  speedUpBtn: $('#speedUpBtn'),
  speedLabel: $('#speedLabel'),
  volumeSlider: $('#volumeSlider'),
  opacitySlider: $('#opacitySlider'),
  poolCount: $('#poolCount'),
  onBoardZone: $('#onBoardZone'),
  onBoardChips: $('#onBoardChips'),
  libraryZone: $('#libraryZone'),
  libraryChips: $('#libraryChips'),
  addBtn: $('#addBtn'),
  apiBtn: $('#apiBtn'),
  contextMenu: $('#contextMenu'),
  modal: $('#modal'),
  modalTitle: $('#modalTitle'),
  modalBody: $('#modalBody'),
  modalClose: $('#modalClose'),
  dockBtn: $('#dockBtn'),
  reserveBtn: $('#reserveBtn'),
  pinBtn: $('#pinBtn'),
  minBtn: $('#minBtn'),
  closeBtn: $('#closeBtn'),
  themeBtn: $('#themeBtn'),
  controlSettingsBtn: $('#controlSettingsBtn'),
  bassBtn: $('#bassBtn'),
  langBtn: $('#langBtn'),
};

window.onYouTubeIframeAPIReady = async () => {
  try {
    originForPlayer = await window.deckAPI?.getOrigin?.() || window.location.origin;
  } catch {
    originForPlayer = window.location.origin;
  }
  player = new YT.Player('player', {
    height: '100%',
    width: '100%',
    host: 'https://www.youtube.com',
    playerVars: {
      autoplay: 0,
      enablejsapi: 1,
      controls: 0,
      rel: 0,
      modestbranding: 1,
      playsinline: 1,
      iv_load_policy: 3,
      disablekb: 1,
      origin: originForPlayer,
      widget_referrer: 'https://www.youtube.com/',
    },
    events: {
      onReady: onPlayerReady,
      onStateChange: onPlayerStateChange,
      onError: onPlayerError,
    },
  });
};

// What was playing, kept where a reload of this page can find it again.
const RESUME_KEY = 'deckResume';
// read before the first tick below overwrites it
let resumeNote = null;
try { resumeNote = JSON.parse(sessionStorage.getItem(RESUME_KEY) || 'null'); } catch {}
setInterval(() => {
  try {
    const playing = document.body.classList.contains('deck-playing');
    sessionStorage.setItem(RESUME_KEY, JSON.stringify({ key: currentItem ? itemKey(currentItem) : '', playing, at: Date.now() }));
  } catch {}
}, 3000);

// After the page was reloaded because it had died: carry on with the track
// that was playing. Not after an ordinary start.
async function resumeAfterRecovery() {
  const note = resumeNote;
  resumeNote = null;
  let recovered = false;
  try { recovered = await window.deckAPI?.recovered?.(); } catch {}
  if (!recovered || !note || !note.playing || !note.key || Date.now() - note.at > 120000) return;
  for (let i = 0; i < 20; i += 1) {
    const item = buildActivePool().find((it) => itemKey(it) === note.key);
    if (item) { playItem(item); setSubtitle(t('recoveredNotice'), { duration: 6000 }); return; }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
}

function onPlayerReady() {
  ready = true;
  resumeAfterRecovery();
  player.setVolume(state.playback.volume);
  applyPlaybackRate();
  setStatus('READY');
  els.previewFallback.classList.add('hidden');
  startProgressTimer();
}

function onPlayerStateChange(event) {
  // The in-deck view owns playback while it is up. The embedded player is only
  // stopped underneath it, and what it reports while being stopped (paused,
  // unstarted, occasionally ended) must not repaint the deck or move the queue.
  if (ytMode) return;
  if (event.data === YT.PlayerState.PLAYING) {
    updatePlayButtonLabel(true);
    applyPlaybackRate();
    setStatus(onboardDirty ? 'PENDING' : 'PLAY');
    sampleProgressNow();
  }
  if (event.data === YT.PlayerState.PAUSED) {
    updatePlayButtonLabel(false);
    setStatus(onboardDirty ? 'PENDING' : 'PAUSE');
    sampleProgressNow({ snap: true });
  }
  if (event.data === YT.PlayerState.ENDED) {
    handleNaturalEnd();
  }
}

// The iframe reports 101/150 for three very different things: the owner really
// did disable embedding, the video needs a sign-in, or the load simply failed
// this once. Treating all three as "never embed this again" quietly pushed
// perfectly embeddable videos onto the heavy watch-page path for good, so ask
// YouTube which it is and only give up on the embed when it is truly refused.
const embedRetryCounts = new Map();

async function handleEmbedRefusal(item) {
  const videoId = item.videoId;
  const info = await window.deckAPI?.embedInfo?.(videoId).catch(() => null);

  if (info && info.ok && info.ageGated) {
    markGated(videoId);
    if (!currentItem || itemKey(currentItem) !== itemKey(item)) return;
    handleGatedTrack(item);
    return;
  }

  if (embedRetryCounts.size > 500) embedRetryCounts.clear();
  const tries = (embedRetryCounts.get(videoId) || 0) + 1;
  embedRetryCounts.set(videoId, tries);

  // One retry, then believe it. YouTube's playableInEmbed flag is not a usable
  // predictor here: label-owned music videos report true and still refuse with
  // 150 from a third-party origin, so actually retrying is the only honest
  // test - and it still absorbs the transient failures that used to condemn a
  // perfectly embeddable video to the watch page for good.
  if (tries <= 1 && !(info && info.ok && info.unplayable)) {
    if (!currentItem || itemKey(currentItem) !== itemKey(item)) return;
    setStatus('RETRY');
    setSubtitle(t('ytEmbedRetry'));
    window.setTimeout(() => {
      if (!currentItem || itemKey(currentItem) !== itemKey(item)) return;
      try { player.loadVideoById({ videoId, startSeconds: 0, suggestedQuality: 'small' }); } catch {}
    }, 400);
    return;
  }

  // Genuinely not embeddable: remember it and use the in-deck watch page.
  markRestricted(videoId);
  if (!currentItem || itemKey(currentItem) !== itemKey(item)) return;
  setStatus('YT');
  setSubtitle(t('ytRestrictedOpening'));
  startYouTubeMode(item);
}

function onPlayerError(event) {
  // An error from the stopped embed while the in-deck view is playing is about
  // a video the deck has already moved on from. Acting on it restarted the
  // view's page load a second into the track.
  if (ytMode) return;
  const code = event?.data;
  if ((code === 101 || code === 150) && currentItem?.videoId) {
    handleEmbedRefusal(currentItem);
    return;
  }
  setStatus(`SKIP ${code}`);
  if (currentItem) {
    badItemKeys.add(itemKey(currentItem));
    bumpDataVersion();
    queueBag = queueBag.filter((item) => !badItemKeys.has(itemKey(item)));
    if (state.playback.shuffleMode === 'off') sequentialIndex = Math.max(-1, sequentialIndex - 1);
  }
  const msg = code === 153
    ? tx('유튜브가 이 영상의 출처 확인을 거부했습니다(오류 153). 다음 곡으로 넘어갑니다.', 'YouTube refused this embed (error 153). Moving on.')
    : code === 101 || code === 150
      ? tx('덱 안에서 틀 수 없게 막힌 영상입니다. 다음 곡으로 넘어갑니다.', 'This video cannot be embedded. Moving on.')
      : tx('재생할 수 없는 영상입니다. 다음 곡으로 넘어갑니다.', 'This video cannot be played. Moving on.');
  setSubtitle(msg);
  handlePlaybackErrorSkip();
}

function loadState() {
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      for (const key of LEGACY_STORAGE_KEYS) {
        raw = localStorage.getItem(key);
        if (raw) break;
      }
    }
    if (!raw) return structuredClone(defaultState);
    const parsed = JSON.parse(raw);
    return mergeState(parsed);
  } catch {
    return structuredClone(defaultState);
  }
}

function stateForPersistence() {
  const persistentLibrary = state.library.filter((p) => !p.volatile);
  const persistentIds = new Set(persistentLibrary.map((p) => p.id));
  return {
    ...state,
    library: persistentLibrary,
    onBoard: state.onBoard.filter((id) => persistentIds.has(id)),
  };
}

function saveState({ immediate = false } = {}) {
  bumpDataVersion();
  if (immediate) {
    flushLocalSave();
  } else if (!localSaveTimer) {
    // Serialising the whole library (hundreds of tracks, plus custom theme
    // image data URLs) is expensive, so batch bursts of mutations into one
    // write per frame-ish window. The Documents JSON file remains the durable
    // store and is flushed on close.
    localSaveTimer = window.setTimeout(flushLocalSave, 400);
  }
  schedulePersistentSave();
}

function flushLocalSave() {
  if (localSaveTimer) { clearTimeout(localSaveTimer); localSaveTimer = null; }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateForPersistence()));
  } catch (err) {
    // Quota exceeded (large custom-theme images) must never break the app —
    // the Documents JSON file is the durable store.
    console.warn('localStorage save skipped:', err.message || err);
  }
}

// The stamp goes last: the loaded state carries the schemaVersion and savedAt
// it was read with, and spreading it afterwards kept writing those old values
// back - the file claimed to have been saved on the day it was first created.
function persistentSnapshot() {
  return {
    ...stateForPersistence(),
    schemaVersion: 24,
    app: 'YTDeckPlayer',
    savedAt: new Date().toISOString(),
  };
}

function schedulePersistentSave() {
  if (!window.deckAPI?.savePersistentState) return;
  clearTimeout(persistentSaveTimer);
  persistentSaveTimer = window.setTimeout(() => {
    window.deckAPI.savePersistentState(persistentSnapshot())
      .catch((err) => console.warn('Persistent save failed:', err));
  }, 250);
}

function lang() { return state.settings.language === 'en' ? 'en' : 'ko'; }
function t(key) { return I18N[lang()]?.[key] || I18N.ko[key] || key; }

function linkIconSvg() {
  return '<svg class="link-icon" viewBox="0 -960 960 960" aria-hidden="true"><path d="M440-280H280q-83 0-141.5-58.5T80-480q0-83 58.5-141.5T280-680h160v80H280q-50 0-85 35t-35 85q0 50 35 85t85 35h160v80ZM320-440v-80h320v80H320Zm200 160v-80h160q50 0 85-35t35-85q0-50-35-85t-85-35H520v-80h160q83 0 141.5 58.5T880-480q0 83-58.5 141.5T680-280H520Z"></path></svg>';
}

function refreshIconSvg() {
  return '<svg class="refresh-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.65 6.35A7.95 7.95 0 0 0 12 4a8 8 0 1 0 7.75 10h-2.1A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h8V3z"></path></svg>';
}

function applyLanguage() {
  document.documentElement.lang = lang() === 'en' ? 'en' : 'ko';
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    if (node === els.trackTitle && currentItem) return;
    node.textContent = t(node.dataset.i18n);
  });
  if (currentItem) setTrackTitleText(composeTrackTitle(currentItem));
  if (els.searchBtn) els.searchBtn.title = t('tbOpen');
  if (els.addBtn) {
    els.addBtn.innerHTML = `${linkIconSvg()}<span>${t(window.innerWidth < 700 ? 'addLinkCompact' : 'addLink')}</span>`;
    els.addBtn.title = lang() === 'en' ? 'Save a YouTube link as a chip' : '유튜브 링크를 칩으로 저장';
  }
  if (els.apiBtn) {
    els.apiBtn.innerHTML = `${refreshIconSvg()}<span>${t(window.innerWidth < 700 ? 'refreshAllCompact' : 'refreshAll')}</span>`;
    els.apiBtn.title = lang() === 'en' ? 'Refresh track lists for saved playlist chips' : '저장된 플레이리스트의 곡 목록 다시 불러오기';
  }
  if (els.langBtn) {
    els.langBtn.textContent = lang() === 'ko' ? '한/EN' : 'EN/한';
    els.langBtn.classList.toggle('active', lang() === 'en');
  }
  if (els.reserveBtn) {
    els.reserveBtn.title = t('reserveSpaceTitle');
  }
  updateDockButton();
  if (els.reserveBtn && lastLockPayload && Object.keys(lastLockPayload).length) updateReserveButton(lastLockPayload);
  const menuMap = { toggleOnBoard: 'toggleOnBoard', rename: 'rename', refresh: 'refresh', delete: 'delete' };
  Object.entries(menuMap).forEach(([action, key]) => {
    const btn = els.contextMenu?.querySelector(`[data-menu="${action}"]`);
    if (btn) btn.textContent = t(key);
  });
}

function cycleLanguage() {
  state.settings.language = lang() === 'ko' ? 'en' : 'ko';
  applyLanguage();
  updateClock();
  render();
}

function iconSvg(kind) {
  const paths = {
    prev: '<path d="M6 5h2.2v14H6V5Zm4.2 7L18 18.4V5.6L10.2 12Z"/>',
    next: '<path d="M15.8 5H18v14h-2.2V5ZM6 18.4l7.8-6.4L6 5.6v12.8Z"/>',
    play: '<path d="M8 5v14l11-7L8 5Z"/>',
    pause: '<path d="M7 5h4v14H7V5Zm6 0h4v14h-4V5Z"/>',
    speedDown: '<path d="M6.3 12 14 5.2v13.6L6.3 12Zm8.2 0L22 5.2v13.6L14.5 12Z"/>',
    speedUp: '<path d="M2 5.2 9.5 12 2 18.8V5.2Zm8 0 7.7 6.8-7.7 6.8V5.2Z"/>',
    shuffle: '<path d="M17.6 4.4 21 7.8l-3.4 3.4V8.9h-1.35c-1.65 0-2.58.64-3.55 2.42l-1.12 2.05C10.25 15.8 8.7 17 6.1 17H3v-2h3.1c1.65 0 2.58-.64 3.55-2.42l1.12-2.05C12.1 8.1 13.65 6.9 16.25 6.9h1.35V4.4ZM3 7h3.1c1.1 0 2.02.2 2.8.62l-1.1 1.82C7.34 9.14 6.8 9 6.1 9H3V7Zm11.92 7.55c.42.3.87.45 1.33.45h1.35v-2.3L21 16.1l-3.4 3.4V17h-1.35c-1.14 0-2.12-.28-2.98-.86l1.65-1.6Z"/>',
    loop: '<path d="M7 7h8.2l-2-2H16l3.5 3.5L16 12h-2.8l2-2H7a4 4 0 0 0 0 8h2v2H7A6 6 0 0 1 7 7Zm10 10H8.8l2 2H8l-3.5-3.5L8 12h2.8l-2 2H17a4 4 0 0 0 0-8h-2V4h2a6 6 0 0 1 0 12Z"/>',
    theme: '<path d="M12 3a9 9 0 0 0 0 18h.6c1.04 0 1.62-1.18 1-2l-.18-.24c-.48-.64-.02-1.56.78-1.56H16a5 5 0 0 0 5-5A9 9 0 0 0 12 3Zm-4.3 9.2a1.35 1.35 0 1 1 0-2.7 1.35 1.35 0 0 1 0 2.7Zm3.1-3.9a1.35 1.35 0 1 1 0-2.7 1.35 1.35 0 0 1 0 2.7Zm3.9.1a1.35 1.35 0 1 1 0-2.7 1.35 1.35 0 0 1 0 2.7Zm2.8 3.9a1.35 1.35 0 1 1 0-2.7 1.35 1.35 0 0 1 0 2.7Z"/>',
    pin: '<path d="m14.1 3 6.9 6.9-2.1 2.1-1.4-1.4-3.9 3.9.5 3.2-1.6 1.6-3.7-3.7L4.4 20 3 18.6l4.4-4.4-3.7-3.7 1.6-1.6 3.2.5 3.9-3.9L11 4.1 14.1 3Z"/>',
  };
  const cls = kind === 'shuffle' || kind === 'loop' ? 'mode-icon' : 'control-icon';
  return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${paths[kind] || ''}</svg>`;
}

function updatePlayButtonLabel(forcePlaying = null) {
  const playing = forcePlaying ?? (ready && player?.getPlayerState?.() === YT.PlayerState.PLAYING);
  els.playBtn.innerHTML = iconSvg(playing ? 'pause' : 'play');
  els.playBtn.title = playing ? t('pause') : t('play');
}

async function hydratePersistentState() {
  try {
    const fileState = await window.deckAPI?.loadPersistentState?.();
    if (fileState && Array.isArray(fileState.library)) {
      state = mergeState(fileState);
      activeOnBoard = [...state.onBoard];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return;
    }
  } catch (err) {
    console.warn('Persistent load failed:', err);
  }
  // No Documents state yet: migrate legacy localStorage into the Documents file on first save.
  state = mergeState(state);
  activeOnBoard = [...state.onBoard];
  schedulePersistentSave();
}

function mergeState(parsed) {
  return {
    ...structuredClone(defaultState),
    ...parsed,
    playback: { ...defaultState.playback, ...(parsed.playback || {}) },
    settings: { ...defaultState.settings, ...(parsed.settings || {}) },
  };
}

function uid(prefix = 'pl') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function parseYouTubeUrl(raw) {
  const urlText = (raw || '').trim();
  if (!urlText) return null;

  try {
    const url = new URL(urlText);
    const list = url.searchParams.get('list');
    const videoId = url.searchParams.get('v');

    if (list) return { type: 'playlist', playlistId: list, videoId, url: urlText };

    if (url.hostname.includes('youtu.be')) {
      const id = url.pathname.split('/').filter(Boolean)[0];
      if (id) return { type: 'video', videoId: id, url: urlText };
    }

    if (url.hostname.includes('youtube.com') && videoId) {
      return { type: 'video', videoId, url: urlText };
    }
  } catch {
    // fall through
  }

  const maybeList = urlText.match(/[?&]list=([^&]+)/)?.[1] || (urlText.startsWith('PL') ? urlText : null);
  if (maybeList) return { type: 'playlist', playlistId: maybeList, url: urlText };

  const maybeVideo = urlText.match(/^[a-zA-Z0-9_-]{11}$/)?.[0];
  if (maybeVideo) return { type: 'video', videoId: maybeVideo, url: urlText };

  return null;
}


function canonicalUrlForParsed(parsed) {
  if (!parsed) return '';
  if (parsed.type === 'playlist' && parsed.playlistId) return `https://www.youtube.com/playlist?list=${encodeURIComponent(parsed.playlistId)}`;
  if (parsed.type === 'video' && parsed.videoId) return `https://www.youtube.com/watch?v=${encodeURIComponent(parsed.videoId)}`;
  return parsed.url || '';
}

function videoTrackFromParsed(parsed, name = '') {
  if (!parsed?.videoId) return null;
  return {
    videoId: parsed.videoId,
    title: name || `YouTube video ${parsed.videoId}`,
    channel: 'YouTube',
    duration: 0,
    thumbnail: thumbnailForVideo(parsed.videoId),
    addedAt: new Date().toISOString(),
  };
}

function createPlaylistObjectFromParsed(parsed, opts = {}) {
  const isPlaylist = parsed.type === 'playlist';
  const name = opts.name || defaultNameFor(parsed);
  return {
    id: uid(opts.volatile ? 'temp' : 'chip'),
    name,
    url: canonicalUrlForParsed(parsed) || parsed.url,
    type: isPlaylist ? 'playlist' : 'video',
    playlistId: parsed.playlistId || null,
    videoId: parsed.videoId || null,
    thumb: thumbnailForVideo(parsed.videoId),
    // sourceTracks = tracks imported from the original YouTube playlist.
    // manualTracks = videos the user explicitly drops onto this chip.
    // tracks = merged playback view used by the queue/UI.
    sourceTracks: isPlaylist ? [] : [],
    manualTracks: [],
    tracks: isPlaylist ? [] : [],
    volatile: Boolean(opts.volatile),
    group: false,
    importMethod: '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

function extractUrlFromDataTransfer(dt) {
  if (!dt) return '';
  const uriList = dt.getData('text/uri-list') || '';
  const plain = dt.getData('text/plain') || '';
  const html = dt.getData('text/html') || '';
  const candidates = [];
  if (uriList) candidates.push(...uriList.split(/\r?\n/).filter((line) => line && !line.startsWith('#')));
  if (plain) candidates.push(plain);
  if (html) {
    const hrefs = [...html.matchAll(/href=["']([^"']+)["']/gi)].map((m) => m[1]);
    candidates.push(...hrefs);
  }
  for (const value of candidates) {
    const match = String(value).match(/https?:\/\/[^\s"'<>]+/);
    if (match && parseYouTubeUrl(match[0])) return match[0];
    if (parseYouTubeUrl(value.trim())) return value.trim();
  }
  return '';
}

function getDropPayload(e) {
  const idText = e.dataTransfer.getData('text/plain') || draggingPlaylistId || '';
  const source = e.dataTransfer.getData('application/x-yt-deck-source') || draggingSource || '';
  if (source && getPlaylist(idText)) return { kind: 'chip', id: idText, source };
  if (getPlaylist(idText)) return { kind: 'chip', id: idText, source };
  const url = extractUrlFromDataTransfer(e.dataTransfer);
  const parsed = parseYouTubeUrl(url);
  if (parsed) return { kind: 'url', url, parsed };
  return { kind: 'unknown', raw: idText };
}

function formatTime(seconds) {
  const s = Math.max(0, Math.floor(Number(seconds) || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  return `${m}:${String(sec).padStart(2, '0')}`;
}

// Status codes stay as they are in the code (other parts test for them); only
// what the pill shows is put in the listener's language.
const STATUS_KO = {
  READY: '준비', PLAY: '재생 중', YT: '재생 중', PAUSE: '일시정지', PAUSED: '일시정지', LOAD: '불러오는 중', SKIP: '건너뜀', 'SKIP 18+': '19+ 건너뜀',
  HALT: '멈춤', EMPTY: '비어 있음', 'ALL BAD': '재생 불가', SYNC: '맞추는 중', PENDING: '적용 대기', IMPORT: '가져오는 중',
  ADDED: '추가됨', GROUP: '묶음', BLOCK: '막힘', THEME: '테마', WAIT: '기다리는 중', SLEEP: '취침', TIME: '시간', ALARM: '알람',
  RETRY: '다시 시도', BROWSER: '브라우저', 'BAD ITEM': '잘못된 항목', BUFFER: '버퍼링', END: '끝', ERROR: '오류', AD: '광고',
};
const tx = (ko, en) => (lang() === 'en' ? en : ko);
function setStatus(text) {
  els.statusText.textContent = lang() === 'ko' ? (STATUS_KO[text] || text) : text;
  els.statusText.dataset.code = text;
  // The mascot animates only while something is playing, so the motion means
  // something rather than running all day regardless.
  document.body.classList.toggle('deck-playing', text === 'PLAY' || text === 'YT');
}

function currentSubtitleText() {
  return currentItem?.channel || '';
}

function restoreSubtitleToCurrent() {
  if (currentItem) els.trackSub.textContent = currentSubtitleText();
}

function setSubtitle(text, options = {}) {
  if (subtitleRestoreTimer) {
    clearTimeout(subtitleRestoreTimer);
    subtitleRestoreTimer = null;
  }
  els.trackSub.textContent = text || '';
  const isSticky = options.sticky === true;
  const shouldRestore = !isSticky && currentItem && (text || '') !== currentSubtitleText();
  if (shouldRestore) {
    subtitleRestoreTimer = window.setTimeout(() => {
      subtitleRestoreTimer = null;
      restoreSubtitleToCurrent();
      setTrackTitleText(composeTrackTitle(currentItem));
    }, options.duration || 2700);
  }
}

/* =========================================================================
 * Data indexes and caches
 * -------------------------------------------------------------------------
 * The deck rebuilds play pools constantly (every track change, every render,
 * every chaos pick). With multi-hundred-track playlists that was O(library)
 * object churn per call. dataVersion is bumped by every mutation path, so the
 * index and the pool cache can be reused until something actually changes.
 * ========================================================================= */
let dataVersion = 0;
let playlistIndex = null;
let playlistIndexVersion = -1;
const poolCache = new Map();
// Distinct-track counts are derived per pool array, so they can ride along
// with the cached array itself instead of being recomputed on every pick.
const poolDistinctCache = new WeakMap();

function poolDistinctCount(pool) {
  let count = poolDistinctCache.get(pool);
  if (count === undefined) {
    count = new Set(pool.map(itemKey)).size;
    poolDistinctCache.set(pool, count);
  }
  return count;
}

function bumpDataVersion() {
  dataVersion += 1;
  if (poolCache.size) poolCache.clear();
}

function getPlaylistIndex() {
  if (!playlistIndex || playlistIndexVersion !== dataVersion) {
    playlistIndex = new Map(state.library.map((p) => [p.id, p]));
    playlistIndexVersion = dataVersion;
  }
  return playlistIndex;
}

function getPlaylist(id) {
  return getPlaylistIndex().get(id);
}

function thumbnailForVideo(videoId) {
  return videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : '';
}

function playlistThumb(playlist) {
  return playlist.thumb
    || playlist.thumbnail
    || playlist.tracks?.find((track) => track.thumbnail)?.thumbnail
    || thumbnailForVideo(playlist.videoId)
    || thumbnailForVideo(playlist.tracks?.find((track) => track.videoId)?.videoId)
    || '';
}

function buildPoolForIds(ids, options = {}) {
  const includeBad = Boolean(options.includeBad);
  const cacheKey = `${dataVersion}|${includeBad ? 1 : 0}|${ids.join(',')}`;
  const cached = poolCache.get(cacheKey);
  if (cached) return cached;
  const pool = [];
  ids.forEach((id) => {
    const playlist = getPlaylist(id);
    if (!playlist) return;

    if (Array.isArray(playlist.tracks) && playlist.tracks.length > 0) {
      playlist.tracks.forEach((track, index) => {
        const item = {
          type: 'track',
          playlistId: playlist.id,
          playlistName: playlist.name,
          videoId: track.videoId,
          title: track.title || `Track ${index + 1}`,
          channel: track.channel || playlist.name,
          duration: track.duration || 0,
          thumbnail: track.thumbnail || playlistThumb(playlist),
        };
        if (includeBad || !badItemKeys.has(itemKey(item))) pool.push(item);
      });
      return;
    }

    if (playlist.type === 'video' && playlist.videoId) {
      const item = {
        type: 'track',
        playlistId: playlist.id,
        playlistName: playlist.name,
        videoId: playlist.videoId,
        title: playlist.name,
        channel: 'Single video',
        duration: 0,
        thumbnail: playlistThumb(playlist),
      };
      if (includeBad || !badItemKeys.has(itemKey(item))) pool.push(item);
      return;
    }

    // Playlist chips must be imported into explicit track lists before they can join
    // the app-level unified queue. Raw YouTube playlist fallback caused NEXT/PREV and
    // shuffle to restart from the first item, so v0.5 keeps it out of the queue.
  });
  // Bound the cache: only a handful of id-set/flag combinations are ever live.
  if (poolCache.size > 12) poolCache.clear();
  poolCache.set(cacheKey, pool);
  return pool;
}

function buildActivePool() {
  return buildPoolForIds(activeOnBoard.length ? activeOnBoard : state.onBoard);
}

function buildVisiblePool() {
  return buildPoolForIds(state.onBoard, { includeBad: true });
}

function activeTrackCount(ids = state.onBoard) {
  return buildPoolForIds(ids, { includeBad: true }).length;
}

function render() {
  normalizeState();
  renderOnBoard();
  renderLibrary();
  applyLanguage();
  updateControls();
  updateLayoutClass();
  applyThemeForCurrentItem(false);
  saveState();
}

function normalizeState() {
  bumpDataVersion();
  const validIds = new Set(state.library.map((p) => p.id));
  state.onBoard = [...new Set(state.onBoard)].filter((id) => validIds.has(id));
  activeOnBoard = [...new Set(activeOnBoard)].filter((id) => validIds.has(id));
  if (activeOnBoard.length === 0 && state.onBoard.length > 0 && !currentItem) activeOnBoard = [...state.onBoard];
  state.library.forEach(normalizePlaylistTrackBuckets);
  state.playback.playbackRate = clampSpeed(state.playback.playbackRate || 1);
  // Saved settings can carry values a later build no longer offers (an older
  // in-deck age-gate mode, say). Fold anything unrecognised back to a default
  // so the UI and the playback path never disagree about what is set.
  if (!['skip', 'browser'].includes(state.settings.gatedPolicy)) state.settings.gatedPolicy = 'skip';
  if (typeof state.settings.blockAds !== 'boolean') state.settings.blockAds = true;
  // Handing an age-restricted track to a full browser window interrupts whatever
  // the user is doing. That is now opt-in rather than the default, and existing
  // installs are moved across once.
  if (!state.settings.gatedSkipDefault) {
    state.settings.gatedPolicy = 'skip';
    state.settings.gatedSkipDefault = true;
  }
  // Entries recorded before playback classification was verified are unreliable:
  // a single transient embed failure was stored as a permanent verdict. Drop
  // them once so the verified path rebuilds only the truly non-embeddable ones.
  if (!state.settings.restrictedIdsVerified) {
    state.settings.restrictedIds = [];
    state.settings.restrictedIdsVerified = true;
  }
  cleanupDetachedVolatileChips(false);
}

function cleanupDetachedVolatileChips(shouldRender = true) {
  const before = state.library.length;
  const onBoardSet = new Set(state.onBoard);
  state.library = state.library.filter((p) => !p.volatile || onBoardSet.has(p.id));
  if (state.library.length !== before) {
    activeOnBoard = activeOnBoard.filter((id) => getPlaylist(id));
    if (shouldRender) render();
  }
}

function isChipOnBoard(id) {
  return state.onBoard.includes(id);
}

// A chip's visible content is fully described by these fields, so rebuilding
// the DOM (and its drag listeners) is only needed when one of them changes.
function chipSignature(playlist, onboard) {
  return [
    playlist.id,
    playlist.name,
    playlist.tracks?.length || 0,
    playlist.type,
    playlist.importPartial ? 1 : 0,
    playlist.importComplete ? 1 : 0,
    playlist.importError ? 1 : 0,
    playlist.volatile ? 1 : 0,
    playlistThumb(playlist),
    onboard ? 1 : 0,
  ].join('');
}

function zoneSignature(playlists, onboard) {
  return `${lang()}${playlists.map((p) => chipSignature(p, onboard)).join('')}`;
}

function renderOnBoard() {
  const totalTracks = activeTrackCount(state.onBoard);
  const importNeededCount = state.onBoard
    .map(getPlaylist)
    .filter((p) => p && p.type === 'playlist' && (!Array.isArray(p.tracks) || p.tracks.length === 0)).length;
  const baseCountText = importNeededCount > 0
    ? tx(`${totalTracks}곡 · ${importNeededCount}개 가져와야 함`, `${totalTracks} tracks • ${importNeededCount} import needed`)
    : tx(`${totalTracks}곡`, `${totalTracks} tracks`);
  els.poolCount.textContent = onboardDirty ? `${baseCountText} · ${tx('다음 곡부터', 'next')}` : baseCountText;

  const playlists = state.onBoard.map(getPlaylist).filter(Boolean);
  const signature = zoneSignature(playlists, true);
  if (els.onBoardChips.dataset.signature === signature) return;
  els.onBoardChips.dataset.signature = signature;
  els.onBoardChips.innerHTML = '';

  if (playlists.length === 0) {
    els.onBoardChips.appendChild(emptyNote(t('dropToOnBoard')));
    return;
  }

  const frag = document.createDocumentFragment();
  playlists.forEach((playlist) => frag.appendChild(createChip(playlist, { onboard: true })));
  els.onBoardChips.appendChild(frag);
}

function renderLibrary() {
  const visibleLibrary = state.library.filter((p) => !p.volatile);
  const onBoardSet = new Set(state.onBoard);
  const signature = `${lang()}${visibleLibrary.map((p) => chipSignature(p, onBoardSet.has(p.id))).join('')}`;
  if (els.libraryChips.dataset.signature === signature) return;
  els.libraryChips.dataset.signature = signature;
  els.libraryChips.innerHTML = '';

  if (visibleLibrary.length === 0) {
    els.libraryChips.appendChild(emptyNote(t('dropToLibrary')));
    return;
  }
  const frag = document.createDocumentFragment();
  visibleLibrary.forEach((playlist) => {
    frag.appendChild(createChip(playlist, { onboard: onBoardSet.has(playlist.id), library: true }));
  });
  els.libraryChips.appendChild(frag);
}

function emptyNote(text) {
  const div = document.createElement('div');
  div.className = 'empty-note';
  div.textContent = text;
  return div;
}

function createChip(playlist, opts = {}) {
  const chip = document.createElement('div');
  chip.className = `chip ${opts.onboard ? 'onboard' : ''}`;
  chip.draggable = true;
  chip.dataset.id = playlist.id;
  chip.dataset.source = opts.onboard ? 'onboard' : 'library';
  chip.title = playlist.url || playlist.name;

  const quality = playlist.importPartial ? tx('일부만', 'partial') : '';
  const trackText = playlist.tracks?.length
    ? `${tx(`${playlist.tracks.length}곡`, `${playlist.tracks.length} tracks`)}${quality ? ` · ${quality}` : ''}`
    : playlist.type === 'video'
      ? (playlist.volatile ? t('sessionOnly') : tx('영상 1개', 'single video'))
      : playlist.importError ? tx('가져오기 실패', 'import failed') : tx('가져와야 함', 'import needed');

  // hqdefault is 4:3 with black bars baked in; mqdefault is the same picture at 16:9 without them
  const thumb = String(playlistThumb(playlist) || '').replace('/hqdefault.jpg', '/mqdefault.jpg');
  chip.innerHTML = `
    ${thumb ? `<div class="chip-thumb" style="background-image:url('${escapeAttr(thumb)}')"></div>` : '<div class="chip-thumb"></div>'}
    <div class="chip-body">
      <div class="chip-title">${escapeHtml(playlist.name)}</div>
      <div class="chip-sub">${escapeHtml(trackText)}</div>
    </div>
  `;

  if (opts.onboard) {
    const x = document.createElement('div');
    x.className = 'chip-x';
    x.setAttribute('role', 'button');
    x.title = t('takeOffBoard');
    x.addEventListener('click', (e) => {
      e.stopPropagation();
      removeFromOnBoard(playlist.id);
    });
    chip.appendChild(x);
  }

  chip.addEventListener('dragstart', (e) => {
    draggingPlaylistId = playlist.id;
    draggingSource = opts.onboard ? 'onboard' : 'library';
    e.dataTransfer.effectAllowed = 'copyMove';
    e.dataTransfer.setData('text/plain', playlist.id);
    e.dataTransfer.setData('application/x-yt-deck-source', draggingSource);
  });
  chip.addEventListener('dragenter', (e) => {
    e.preventDefault();
    chip.classList.add('chip-drag-over');
  });
  chip.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  });
  chip.addEventListener('dragleave', (e) => {
    if (!chip.contains(e.relatedTarget)) chip.classList.remove('chip-drag-over');
  });
  chip.addEventListener('drop', async (e) => {
    e.preventDefault();
    e.stopPropagation();
    chip.classList.remove('chip-drag-over');
    const payload = getDropPayload(e);
    await handleDropOnChip(playlist.id, payload);
  });
  chip.addEventListener('dragend', () => {
    draggingPlaylistId = null;
    draggingSource = null;
    els.onBoardZone.classList.remove('drag-over');
    els.libraryZone.classList.remove('drag-over');
  });
  chip.addEventListener('dblclick', () => toggleOnBoard(playlist.id));
  chip.addEventListener('contextmenu', (e) => openContextMenu(e, playlist.id));

  return chip;
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>'"]/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;'
  }[ch]));
}

// Values that land inside a CSS url(...) need parens and quotes gone, since
// either can terminate the function early.
function escapeAttr(str) {
  return String(str || '').replace(/[\\'"()]/g, '');
}

// Plain quoted HTML attributes only need the markup characters escaped, so
// user-visible text keeps its punctuation (titles, hints, placeholders).
function escapeAttrText(str) {
  return escapeHtml(str);
}

function playbackHasLoadedItem() {
  return Boolean(currentItem) && ready && player && typeof player.getPlayerState === 'function';
}

function commitOnBoardChanges(reason = 'commit') {
  activeOnBoard = [...state.onBoard];
  onboardDirty = false;
  queueBag = [];
  sequentialIndex = -1;
  autoSkipCount = 0;
  setStatus(reason === 'manual' ? 'SYNC' : 'READY');
}

function markOnBoardChanged() {
  bumpDataVersion();
  if (playbackHasLoadedItem()) {
    onboardDirty = true;
    setStatus('PENDING');
    setSubtitle(tx('온보드가 바뀌었습니다 · 지금 곡이 끝나면 적용되고, 다음 곡 버튼을 누르면 바로 적용됩니다', 'On board changed · applies when this track ends, or right away with Next'));
  } else {
    commitOnBoardChanges('instant');
  }
  render();
}

function addToOnBoard(id) {
  if (!getPlaylist(id)) return;
  if (state.onBoard.includes(id)) {
    setSubtitle(t('alreadyOnBoard'));
    return;
  }
  state.onBoard.push(id);
  markOnBoardChanged();
}

function removeFromOnBoard(id, options = {}) {
  const wasOnBoard = state.onBoard.includes(id);
  state.onBoard = state.onBoard.filter((x) => x !== id);
  // Temporary chips dropped directly onto On Board should disappear when they are taken off the board.
  const chip = getPlaylist(id);
  if (chip?.volatile) state.library = state.library.filter((p) => p.id !== id);
  activeOnBoard = activeOnBoard.filter((x) => getPlaylist(x));
  if (wasOnBoard || chip?.volatile) {
    setSubtitle(t('removedFromOnBoard'));
    markOnBoardChanged();
  } else if (!options.silent) {
    render();
  }
}

function toggleOnBoard(id) {
  if (state.onBoard.includes(id)) removeFromOnBoard(id);
  else addToOnBoard(id);
}



function isVideoChip(playlist) {
  return Boolean(playlist) && (playlist.type === 'video' || (playlist.group && Array.isArray(playlist.tracks)));
}

function isPlaylistLikeChip(playlist) {
  return Boolean(playlist) && playlist.type === 'playlist' && !playlist.group;
}

function firstVideoTrackForChip(playlist) {
  if (!playlist) return null;
  if (playlist.type === 'video' && playlist.videoId) {
    return {
      videoId: playlist.videoId,
      title: playlist.name || playlist.videoId,
      channel: 'YouTube',
      duration: 0,
      thumbnail: playlistThumb(playlist),
    };
  }
  if (playlist.group && Array.isArray(playlist.tracks) && playlist.tracks[0]) return playlist.tracks[0];
  return null;
}

function allVideoTracksForChip(playlist) {
  if (!playlist) return [];
  if (playlist.group && Array.isArray(playlist.tracks)) return playlist.tracks;
  const one = firstVideoTrackForChip(playlist);
  return one ? [one] : [];
}

async function createChipFromUrl(url, opts = {}) {
  const parsed = parseYouTubeUrl(url);
  if (!parsed) throw new Error('invalid-url');
  const playlist = createPlaylistObjectFromParsed(parsed, opts);
  state.library.push(playlist);
  if (opts.onBoard) state.onBoard.push(playlist.id);
  render();
  if (playlist.type === 'playlist') await importPlaylistTracksNoKey(playlist.id, { silentFail: true });
  else if (opts.onBoard) markOnBoardChanged();
  else render();
  return playlist;
}


function trackKey(track) {
  return track?.videoId ? String(track.videoId) : '';
}

function dedupeTracks(tracks = []) {
  const seen = new Set();
  const result = [];
  for (const track of tracks || []) {
    const key = trackKey(track);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    result.push(track);
  }
  return result;
}

function isManualTrack(track) {
  return Boolean(track && (track.source === 'manual' || track.manual === true || track.userAdded === true || track.addedBy === 'user'));
}

function inferManualTracksFromLegacy(playlist) {
  const explicit = Array.isArray(playlist.manualTracks) ? playlist.manualTracks : [];
  if (explicit.length) return dedupeTracks(explicit.map((track) => ({ ...track, source: 'manual' })));
  // Backward compatibility: v18 and older stored dropped videos in `tracks` only.
  // Imported YouTube playlist tracks normally have no `addedAt`, while manually
  // dropped videos were created with `addedAt`. Preserve those across refreshes.
  const legacyManual = (playlist.tracks || []).filter((track) => track?.addedAt && !track.importedAt);
  return dedupeTracks(legacyManual.map((track) => ({ ...track, source: 'manual' })));
}

function mergeSourceAndManualTracks(sourceTracks = [], manualTracks = []) {
  return dedupeTracks([
    ...(sourceTracks || []).map((track) => ({ ...track, source: track.source || 'youtube' })),
    ...(manualTracks || []).map((track) => ({ ...track, source: 'manual' })),
  ]);
}

function normalizePlaylistTrackBuckets(playlist) {
  if (!playlist || playlist.type !== 'playlist') return;
  const manual = inferManualTracksFromLegacy(playlist);
  const manualIds = new Set(manual.map(trackKey));
  const source = Array.isArray(playlist.sourceTracks)
    ? playlist.sourceTracks
    : (playlist.tracks || []).filter((track) => trackKey(track) && !manualIds.has(trackKey(track)) && !isManualTrack(track));
  playlist.manualTracks = manual;
  playlist.sourceTracks = dedupeTracks(source.map((track) => ({ ...track, source: track.source || 'youtube' })));
  playlist.tracks = mergeSourceAndManualTracks(playlist.sourceTracks, playlist.manualTracks);
}

function addVideoTrackToPlaylist(target, track) {
  if (!target || !track?.videoId) return false;
  if (isPlaylistLikeChip(target) || target.group) {
    normalizePlaylistTrackBuckets(target);
    const manualTrack = {
      ...track,
      source: 'manual',
      addedAt: track.addedAt || new Date().toISOString(),
    };
    target.manualTracks = Array.isArray(target.manualTracks) ? target.manualTracks : [];
    if (target.manualTracks.some((x) => x.videoId === manualTrack.videoId)) return false;
    target.manualTracks.push(manualTrack);
    target.manualTracks = dedupeTracks(target.manualTracks);
    target.sourceTracks = Array.isArray(target.sourceTracks) ? target.sourceTracks : [];
    target.tracks = mergeSourceAndManualTracks(target.sourceTracks, target.manualTracks);
    target.group = target.group || false;
    target.updatedAt = new Date().toISOString();
    target.thumb = target.thumb || track.thumbnail || thumbnailForVideo(track.videoId);
    if (state.onBoard.includes(target.id) || activeOnBoard.includes(target.id)) markOnBoardChanged();
    else render();
    setStatus('ADDED');
    const countText = `${target.manualTracks.length} manual`;
    setSubtitle(`${t('videoAdded')} (${countText})`);
    return true;
  }
  return false;
}

function createGroupVideoChip(target, sourceTracks, opts = {}) {
  const targetTracks = allVideoTracksForChip(target);
  const tracks = [...targetTracks, ...sourceTracks].filter((x) => x?.videoId);
  const seen = new Set();
  const unique = tracks.filter((track) => {
    if (seen.has(track.videoId)) return false;
    seen.add(track.videoId);
    return true;
  });
  if (unique.length < 2) return null;
  const group = {
    id: uid(opts.volatile || target?.volatile ? 'tempgrp' : 'group'),
    name: `${target?.name || 'Video'} + ${unique[1]?.title || 'Video'}`.slice(0, 64),
    url: '',
    type: 'playlist',
    playlistId: null,
    videoId: unique[0].videoId,
    thumb: unique[0].thumbnail || thumbnailForVideo(unique[0].videoId),
    sourceTracks: unique,
    manualTracks: unique.map((track) => ({ ...track, source: 'manual' })),
    tracks: unique.map((track) => ({ ...track, source: 'manual' })),
    group: true,
    volatile: Boolean(opts.volatile || target?.volatile),
    importMethod: 'manual-group',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  state.library.push(group);
  if (opts.onBoard || state.onBoard.includes(target.id)) state.onBoard.push(group.id);
  setStatus('GROUP');
  setSubtitle(t('groupCreated'));
  markOnBoardChanged();
  return group;
}

function sourceTracksFromPayload(payload) {
  if (payload.kind === 'url') {
    if (payload.parsed.type === 'video') {
      const track = videoTrackFromParsed(payload.parsed);
      return track ? { type: 'video', tracks: [track] } : { type: 'none', tracks: [] };
    }
    return { type: 'playlist', tracks: [], playlistId: payload.parsed.playlistId };
  }
  if (payload.kind === 'chip') {
    const source = getPlaylist(payload.id);
    if (!source) return { type: 'none', tracks: [] };
    if (isPlaylistLikeChip(source)) return { type: 'playlist', tracks: [], playlistId: source.playlistId };
    return { type: 'video', tracks: allVideoTracksForChip(source) };
  }
  return { type: 'none', tracks: [] };
}

async function handleDropOnChip(targetId, payload) {
  const target = getPlaylist(targetId);
  if (!target || !payload || payload.kind === 'unknown') {
    setSubtitle(t('nothingToDrop'));
    return;
  }

  // Dragging an On Board chip onto itself, or onto its library twin, means
  // "take it off the board". This catches self-drops and accidental duplicate drops.
  if (payload.kind === 'chip' && payload.id === targetId) {
    if (payload.source === 'onboard' || isChipOnBoard(payload.id)) {
      removeFromOnBoard(payload.id);
      return;
    }
    setSubtitle(t('nothingToDrop'));
    return;
  }

  const source = sourceTracksFromPayload(payload);

  if (isPlaylistLikeChip(target)) {
    if (source.type === 'playlist') {
      setStatus('BLOCK');
      setSubtitle(t('noPlaylistDrop'));
      return;
    }
    if (source.tracks.length) {
      addVideoTrackToPlaylist(target, source.tracks[0]);
      return;
    }
    setSubtitle(t('nothingToDrop'));
    return;
  }

  if (target.type === 'video' || target.group) {
    if (source.type === 'playlist') {
      setStatus('BLOCK');
      setSubtitle(t('noPlaylistDrop'));
      return;
    }
    if (source.tracks.length) {
      createGroupVideoChip(target, source.tracks, { onBoard: state.onBoard.includes(target.id) });
      return;
    }
  }

  setSubtitle(t('nothingToDrop'));
}

async function handleLibraryDropPayload(payload) {
  if (!payload || payload.kind === 'unknown') {
    setSubtitle(t('nothingToDrop'));
    return;
  }
  if (payload.kind === 'chip') {
    // Dropping any On Board chip back toward Library means deselect it, not duplicate it.
    if (payload.source === 'onboard' || state.onBoard.includes(payload.id)) removeFromOnBoard(payload.id);
    else setSubtitle(t('nothingToDrop'));
    return;
  }
  if (payload.kind === 'url') {
    await createChipFromUrl(payload.url, { volatile: false, onBoard: false });
  }
}

async function handleOnBoardDropPayload(payload) {
  if (!payload || payload.kind === 'unknown') {
    setSubtitle(t('nothingToDrop'));
    return;
  }
  if (payload.kind === 'chip') {
    addToOnBoard(payload.id);
    return;
  }
  if (payload.kind === 'url') {
    await createChipFromUrl(payload.url, { volatile: true, onBoard: true, name: `${t('tempChip')} ${state.library.filter((p) => p.volatile).length + 1}` });
  }
}

function updateControls() {
  els.volumeSlider.value = state.playback.volume;
  els.opacitySlider.value = Math.round((state.settings.opacity || 1) * 100);
  els.speedLabel.textContent = `${formatRate(state.playback.playbackRate || 1)}x`;
  if (els.speedDownBtn) { els.speedDownBtn.innerHTML = iconSvg('speedDown'); els.speedDownBtn.title = t('speedDown'); }
  if (els.speedUpBtn) { els.speedUpBtn.innerHTML = iconSvg('speedUp'); els.speedUpBtn.title = t('speedUp'); }
  els.prevBtn.innerHTML = iconSvg('prev');
  els.nextBtn.innerHTML = iconSvg('next');
  els.prevBtn.title = t('prev');
  els.nextBtn.title = t('next');
  updatePlayButtonLabel();
  updateBassButton();
  applyProgressKnobSettings();
  els.loopBtn.innerHTML = `${iconSvg('loop')}<span>${t('loop')}</span>`;
  els.loopBtn.classList.toggle('active', state.playback.loop);
  const label = state.playback.shuffleMode === 'off' ? t('shuffleOff')
    : state.playback.shuffleMode === 'bag' ? t('shuffleBag')
      : t('shuffleChaos');
  els.shuffleBtn.innerHTML = `${iconSvg('shuffle')}<span>${label}</span>`;
  els.shuffleBtn.classList.toggle('active', state.playback.shuffleMode !== 'off');
  if (els.themeBtn) {
    const mode = state.settings.themeMode || 'aurora';
    const themeName = themeDisplayName(mode);
    const shortName = themeName.replace(/\s+/g, '').slice(0, 9);
    els.themeBtn.innerHTML = `${iconSvg('theme')}<span class="theme-label"><span class="theme-short">${escapeHtml(shortName)}</span><span class="theme-full">${escapeHtml(themeName)}</span></span>`;
    els.themeBtn.title = `${tx('테마', 'Theme')}: ${themeName} — ${t('ctRightClickHint')}`;
    els.themeBtn.classList.toggle('active', mode === 'adaptive');
  }
  if (els.pinBtn) {
    els.pinBtn.innerHTML = `${iconSvg('pin')}<span>${escapeHtml(t('pinLabel'))}</span>`;
    els.pinBtn.setAttribute('aria-pressed', String(pinEnabled));
    els.pinBtn.classList.toggle('active', pinEnabled);
  }
}

function cycleTheme() {
  const order = themeCycleOrder();
  const current = order.indexOf(state.settings.themeMode || 'aurora');
  state.settings.themeMode = order[(current + 1) % order.length];
  lastAppliedAdaptiveKey = '';
  applyThemeForCurrentItem(true);
  updateControls();
  saveState();
  setStatus(state.settings.themeMode === 'adaptive' ? 'ADAPT' : 'THEME');
  setSubtitle(`${tx('테마', 'Theme')}: ${themeDisplayName(state.settings.themeMode)}`);
}

function applyStaticTheme(theme) {
  const root = document.documentElement;
  document.body.dataset.theme = state.settings.themeMode || 'aurora';
  scheduleControlShapeSync();
  document.body.classList.toggle('light-theme', !!theme.light);
  root.style.setProperty('--bg0', theme.bg0);
  root.style.setProperty('--bg1', theme.bg1);
  root.style.setProperty('--panel', theme.panel);
  root.style.setProperty('--panel2', theme.panel2);
  root.style.setProperty('--text', theme.text);
  root.style.setProperty('--muted', theme.muted);
  root.style.setProperty('--accent', theme.accent);
  root.style.setProperty('--accent2', theme.accent2);
  root.style.setProperty('--good', theme.good || theme.accent);
  root.style.setProperty('--line', theme.line || 'rgba(142, 166, 214, 0.18)');
  root.style.setProperty('--theme-art', theme.art ? `url("${theme.art}")` : 'none');
  root.style.setProperty('--theme-art-opacity', String(theme.artOpacity ?? 0));
  root.style.setProperty('--theme-art-size', theme.artSize || 'auto 76%');
  root.style.setProperty('--theme-art-position', theme.artPosition || 'left center');
  // The deck panel gets its own artwork rather than a crop of the gallery
  // illustration. Those are tall scenes drawn to fill a portrait card, and
  // the panel is a wide short strip: every crop of one sat wrong in the
  // other. An emblem is a single motif cut out to transparency, so it has no
  // aspect ratio to mismatch, no rectangle to show an edge and nothing to
  // crop - it just scales to whatever room there is.
  root.style.setProperty('--theme-emblem', theme.emblem ? 'url("' + theme.emblem + '")' : 'none');
  document.body.classList.toggle('has-emblem', !!theme.emblem);
  // The motif is painted as a stencil - the image supplies the shape and the
  // theme supplies the colour - so it can never clash with a palette, carries
  // no baked-in lettering to render wrong, and scales to any box.
  const motif = theme.emblem || null;
  root.style.setProperty('--theme-motif', motif ? 'url("' + motif + '")' : 'none');
  document.body.classList.toggle('has-motif', !!motif);
  root.style.setProperty('--theme-texture-ink', theme.textureInk || 'color-mix(in srgb, var(--text) 9%, transparent)');
  document.body.dataset.texture = theme.texture || 'none';
  // The stencil is filled with the theme's own muted colour, so the motif is
  // always a member of the palette rather than a guest in it.
  root.style.setProperty('--theme-motif-ink', theme.motifInk || 'var(--muted)');
  // A light theme carries dark ink at a fraction of the weight a dark theme
  // carries light ink; these are the two numbers that keep them level.
  root.style.setProperty('--theme-texture-opacity', String(theme.textureOpacity ?? (theme.light ? 0.7 : 1)));
  root.style.setProperty('--theme-emblem-opacity', String(theme.emblemOpacity ?? (theme.light ? 0.20 : 0.30)));
  root.style.setProperty('--theme-watermark-opacity', String(theme.watermarkOpacity ?? (theme.light ? 0.11 : 0.17)));
  document.body.classList.toggle('art-theme', !!theme.art);
  // The mascot is a cut-out character that sits in the deck itself rather
  // than a picture behind a panel. Themes without one simply do not get the
  // element, so nothing is reserved for it.
  // Both layers are real elements: ::before and ::after on the centre panel
  // already belong to Blueprint's corner marks and CRT Phosphor's scanlines.
  (function ensureThemeLayers() {
    const panel = document.querySelector('.center-panel');
    const chips = document.querySelector('.chip-panel');
    const add = (host, cls, first) => {
      if (!host || host.querySelector(':scope > .' + cls)) return;
      const el = document.createElement('div');
      el.className = cls;
      el.setAttribute('aria-hidden', 'true');
      if (first) host.prepend(el); else host.appendChild(el);
    };
    // The texture repeats, so it fills a 1425x190 strip and a 356x389 column
    // equally well. That is the whole point of it being a pattern and not a
    // picture: it has no aspect ratio of its own to fit.
    add(panel, 'theme-texture', true);
    add(chips, 'theme-texture', true);
    add(panel, 'theme-emblem', true);
    add(chips, 'theme-watermark', true);
    const row = panel && panel.querySelector('.track-row');
    const stack = row && row.querySelector('.time-stack');
    if (row && !row.querySelector(':scope > .theme-mascot')) {
      const m = document.createElement('div');
      m.className = 'theme-mascot';
      m.setAttribute('aria-hidden', 'true');
      row.insertBefore(m, stack || null);
    }
  })();
  root.style.setProperty('--theme-mascot', theme.mascot ? 'url("' + theme.mascot + '")' : 'none');
  document.body.classList.toggle('has-mascot', !!theme.mascot);
  // A new theme means new animations, which begin at rate 1, so the track's
  // tempo has to be put back onto them once they exist.
  requestAnimationFrame(applyMascotTempo);
  // Custom theme background image layer (full image or repeating pattern)
  const custom = theme.custom;
  const bgImage = custom?.bgImage && custom?.bgMode !== 'none' ? custom.bgImage : '';
  root.style.setProperty('--custom-bg-image', bgImage ? `url("${bgImage}")` : 'none');
  root.style.setProperty('--custom-bg-size', custom?.bgMode === 'pattern' ? `${Math.max(40, Number(custom.patternSize) || 180)}px auto` : 'cover');
  root.style.setProperty('--custom-bg-repeat', custom?.bgMode === 'pattern' ? 'repeat' : 'no-repeat');
  root.style.setProperty('--custom-bg-position', custom?.bgMode === 'pattern' ? 'top left' : 'center center');
  root.style.setProperty('--custom-bg-opacity', String(Math.min(0.9, Math.max(0.08, Number(custom?.bgOpacity) || 0.45))));
  document.body.classList.toggle('custom-bg-theme', !!bgImage);
}

function applyThemeForCurrentItem(force = false) {
  const mode = state.settings.themeMode || 'aurora';
  if (mode !== 'adaptive') {
    const custom = findCustomTheme(mode);
    applyStaticTheme(custom ? buildCustomThemeObject(custom) : (THEMES[mode] || THEMES.aurora));
    return;
  }
  const key = currentItem?.thumbnail || currentItem?.videoId || 'adaptive-empty';
  if (!force && key === lastAppliedAdaptiveKey) return;
  lastAppliedAdaptiveKey = key;
  applyAdaptiveTheme(currentItem).catch(() => applyStaticTheme(THEMES.aurora));
}

async function applyAdaptiveTheme(item) {
  if (!item?.thumbnail) { applyStaticTheme(THEMES.aurora); return; }
  const color = await sampleImageColor(item.thumbnail);
  const accent = rgbToHex(color.r, color.g, color.b);
  const accent2 = rgbToHex(Math.min(255, color.r + 48), Math.min(255, color.g + 32), Math.min(255, color.b + 64));
  const bg0 = rgbToHex(Math.max(0, Math.round(color.r * 0.08)), Math.max(0, Math.round(color.g * 0.08)), Math.max(0, Math.round(color.b * 0.08)));
  const bg1 = rgbToHex(Math.max(8, Math.round(color.r * 0.16)), Math.max(10, Math.round(color.g * 0.16)), Math.max(14, Math.round(color.b * 0.16)));
  applyStaticTheme({ bg0, bg1, panel: 'rgba(18,22,32,.93)', panel2: 'rgba(9,12,20,.96)', text: '#f5f7ff', muted: '#aeb7c8', accent, accent2, good: accent2 });
}

function sampleImageColor(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const size = 28;
        canvas.width = size; canvas.height = size;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, size, size);
        const data = ctx.getImageData(0, 0, size, size).data;
        let r = 0, g = 0, b = 0, n = 0;
        for (let i = 0; i < data.length; i += 16) {
          const rr = data[i], gg = data[i+1], bb = data[i+2];
          const max = Math.max(rr, gg, bb), min = Math.min(rr, gg, bb);
          if (max < 32 || max - min < 8) continue;
          r += rr; g += gg; b += bb; n += 1;
        }
        if (!n) return reject(new Error('No sample'));
        resolve({ r: Math.round(r/n), g: Math.round(g/n), b: Math.round(b/n) });
      } catch (err) { reject(err); }
    };
    img.onerror = reject;
    img.src = src;
  });
}

function rgbToHex(r, g, b) {
  return `#${[r,g,b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('')}`;
}

/* =========================================================================
 * Custom theme mode
 * -------------------------------------------------------------------------
 * User-defined themes stack up in state.settings.customThemes and join the
 * theme cycle as `custom:<id>` right before 'adaptive'. Each entry stores
 * five base colors plus an optional background image (cover or repeating
 * pattern, as a data URL); the remaining palette is derived automatically.
 * The editor opens by RIGHT-CLICKING the theme chip in the top bar.
 * ========================================================================= */
function getCustomThemes() {
  if (!Array.isArray(state.settings.customThemes)) state.settings.customThemes = [];
  return state.settings.customThemes;
}

function findCustomTheme(mode) {
  if (typeof mode !== 'string' || !mode.startsWith('custom:')) return null;
  return getCustomThemes().find((def) => `custom:${def.id}` === mode) || null;
}

function themeCycleOrder() {
  return [...Object.keys(THEMES), ...getCustomThemes().map((def) => `custom:${def.id}`), 'adaptive'];
}

// Cycling was fine at a handful of themes and is not at two dozen: the chip now
// opens the set at once. Each card is drawn from the theme's own tokens, so the
// list cannot drift from what applying it actually does.
function themePreviewTokens(mode) {
  if (mode === 'adaptive') return null;
  const custom = findCustomTheme(mode);
  if (custom) {
    return {
      bg1: normalizeHex(custom.bg1, '#10141f'),
      panel: normalizeHex(custom.panel2 || custom.bg0, '#0c0f19'),
      text: normalizeHex(custom.text, '#edf3ff'),
      accent: normalizeHex(custom.accent, '#7bdcff'),
      accent2: normalizeHex(custom.accent2 || custom.accent, '#b28cff'),
      art: '',
    };
  }
  const th = THEMES[mode];
  if (!th) return null;
  return { bg1: th.bg1, panel: th.panel2, text: th.text, accent: th.accent, accent2: th.accent2, art: th.art || '' };
}

function themeGalleryFlow() {
  const order = themeCycleOrder();
  const current = state.settings.themeMode || 'aurora';
  const card = (mode) => {
    const tok = themePreviewTokens(mode);
    const on = mode === current;
    const name = themeDisplayName(mode);
    const art = tok && tok.art
      ? '<span class="tg-art" style="background-image:url(&quot;' + escapeAttrText(tok.art) + '&quot;)"></span>'
      : '';
    const face = tok
      ? '<span class="tg-face" style="background:' + escapeAttrText(tok.bg1) + '">' + art
        + '<span class="tg-panel" style="background:' + escapeAttrText(tok.panel) + '"></span>'
        + '<span class="tg-bar" style="background:linear-gradient(90deg,' + escapeAttrText(tok.accent2) + ',' + escapeAttrText(tok.accent) + ')"></span>'
        + '<span class="tg-dot" style="background:' + escapeAttrText(tok.accent) + '"></span>'
        + '</span>'
      : '<span class="tg-face tg-adaptive"><span class="tg-auto">AUTO</span></span>';
    return '<button class="tg-card' + (on ? ' on' : '') + '" type="button" data-theme-key="' + escapeAttrText(mode) + '">'
      + face
      + '<span class="tg-name">' + escapeHtml(name) + '</span>'
      + (on ? '<span class="tg-now">' + escapeHtml(t('themeCurrent')) + '</span>' : '')
      + '</button>';
  };

  // Three shelves instead of one wall of forty-odd cards: the handful that
  // show the deck at its best, the rest of the illustrated ones, and the
  // themes that are a palette and nothing else.
  const flagship = FLAGSHIP_THEMES.filter((k) => order.includes(k));
  const rest = order.filter((k) => !flagship.includes(k));
  const illustrated = (k) => k === 'adaptive' || !THEMES[k] || !!(THEMES[k].art || THEMES[k].mascot || THEMES[k].emblem);
  const groups = [
    { label: t('themeGroupFlagship'), keys: flagship },
    { label: t('themeGroupArt'), keys: rest.filter(illustrated) },
    { label: t('themeGroupPlain'), keys: rest.filter((k) => !illustrated(k)) },
  ].filter((g) => g.keys.length);

  showModal(t('themeGallery'), [
    '<div class="settings-form theme-gallery-form">',
    '  <div class="field-copy tg-head"><strong>' + escapeHtml(order.length + ' ' + t('themeCountLabel')) + '</strong><span>' + escapeHtml(t('themeGalleryHint')) + '</span></div>',
    '<div class="tg-shelves">' + groups.map((g) => '  <div class="tg-group">' + escapeHtml(g.label) + '<span>' + g.keys.length + '</span></div><div class="theme-grid">' + g.keys.map(card).join('') + '</div>').join('') + '</div>',
    '  <div class="form-actions settings-actions">',
    '    <button id="tgNext" class="mini-action" type="button">' + escapeHtml(t('themeNext')) + '</button>',
    '    <button id="tgCustom" class="mini-action" type="button">' + escapeHtml(t('themeCustomNew')) + '</button>',
    '    <button id="tgClose" class="primary-action" type="button">' + escapeHtml(t('close')) + '</button>',
    '  </div>',
    '</div>',
  ].join('\n'));

  document.querySelectorAll('.tg-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.themeKey;
      if (!key) return;
      state.settings.themeMode = key;
      lastAppliedAdaptiveKey = '';
      applyThemeForCurrentItem(true);
      updateControls();
      saveState();
      setSubtitle(`${tx('테마', 'Theme')}: ${themeDisplayName(key)}`);
      hideModal();
    });
  });
  document.querySelector('#tgNext')?.addEventListener('click', () => { cycleTheme(); themeGalleryFlow(); });
  document.querySelector('#tgCustom')?.addEventListener('click', () => { customThemeFlow(); });
  document.querySelector('#tgClose')?.addEventListener('click', hideModal);
}

function themeDisplayName(mode) {
  if (mode === 'adaptive') return 'Adaptive';
  const custom = findCustomTheme(mode);
  if (custom) return custom.name || 'Custom';
  return THEMES[mode]?.name || mode;
}

function hexToRgbSafe(hex, fallback = { r: 128, g: 128, b: 128 }) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || '').trim());
  if (!m) return fallback;
  const n = parseInt(m[1], 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function normalizeHex(hex, fallback) {
  const { r, g, b } = hexToRgbSafe(hex, hexToRgbSafe(fallback));
  return rgbToHex(r, g, b);
}

function mixHex(hexA, hexB, ratio) {
  const a = hexToRgbSafe(hexA);
  const b = hexToRgbSafe(hexB);
  const t = Math.min(1, Math.max(0, ratio));
  return rgbToHex(a.r + (b.r - a.r) * t, a.g + (b.g - a.g) * t, a.b + (b.b - a.b) * t);
}

function rgbaFromHex(hex, alpha) {
  const { r, g, b } = hexToRgbSafe(hex);
  return `rgba(${r},${g},${b},${alpha})`;
}

function isLightColor(hex) {
  const { r, g, b } = hexToRgbSafe(hex);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 150;
}

function buildCustomThemeObject(def) {
  const light = isLightColor(def.bg0);
  const towards = light ? '#ffffff' : '#000000';
  return {
    name: def.name || 'Custom',
    light,
    bg0: normalizeHex(def.bg0, '#10141f'),
    bg1: normalizeHex(def.bg1, '#1a2233'),
    panel: rgbaFromHex(mixHex(def.bg1, towards, 0.22), 0.92),
    panel2: rgbaFromHex(mixHex(def.bg0, towards, 0.16), 0.95),
    text: normalizeHex(def.text, light ? '#232338' : '#eef2ff'),
    muted: mixHex(def.text, def.bg1, 0.42),
    accent: normalizeHex(def.accent, '#7bdcff'),
    accent2: normalizeHex(def.accent2, '#b28cff'),
    good: normalizeHex(def.accent2, '#7bffb3'),
    line: rgbaFromHex(def.accent, 0.24),
    custom: def,
  };
}

// Downscale large picks so the persisted JSON stays reasonable.
function readImageAsThemeDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('read failed'));
    reader.onload = () => {
      const raw = String(reader.result || '');
      const img = new Image();
      img.onerror = () => resolve(raw);
      img.onload = () => {
        const maxSide = 1280;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        if (scale >= 1 && raw.length < 900_000) return resolve(raw);
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/webp', 0.88));
      };
      img.src = raw;
    };
    reader.readAsDataURL(file);
  });
}

function customThemeFlow() {
  const activeMode = state.settings.themeMode || 'aurora';
  const editing = findCustomTheme(activeMode);
  const base = editing ? buildCustomThemeObject(editing) : (THEMES[activeMode] || THEMES.aurora);
  const draft = {
    id: editing?.id || uid('ct'),
    name: editing?.name || '',
    bg0: normalizeHex(base.bg0, '#10141f'),
    bg1: normalizeHex(base.bg1, '#1a2233'),
    accent: normalizeHex(base.accent, '#7bdcff'),
    accent2: normalizeHex(base.accent2, '#b28cff'),
    text: normalizeHex(base.text, '#eef2ff'),
    bgImage: editing?.bgImage || '',
    bgMode: editing?.bgMode || 'none',
    patternSize: Number(editing?.patternSize) || 180,
    bgOpacity: Number(editing?.bgOpacity) || 0.45,
  };

  const savedRows = () => getCustomThemes().map((def) => `
    <div class="ct-saved-row" data-ct-id="${escapeAttr(def.id)}">
      <span class="ct-swatch" style="background:linear-gradient(135deg,${escapeAttr(normalizeHex(def.bg1, '#1a2233'))},${escapeAttr(normalizeHex(def.accent, '#7bdcff'))})"></span>
      <span class="ct-saved-name">${escapeHtml(def.name || 'Custom')}</span>
      <button class="mini-action ct-apply" type="button">${t('ctApply')}</button>
      <button class="mini-action ct-delete" type="button">${t('ctDelete')}</button>
    </div>`).join('') || `<div class="ct-empty">${t('ctEmpty')}</div>`;

  const colorField = (key, label) => `
    <label class="ct-color">${label}<input type="color" data-ct-color="${key}" value="${draft[key]}" /></label>`;

  showModal(t('customThemeTitle'), `
    <div class="settings-form theme-form">
      <section class="settings-field">
        <div class="field-copy"><strong>${t('ctName')}</strong></div>
        <input id="ctName" class="text-input" maxlength="24" placeholder="My Theme" value="${escapeAttrText(draft.name)}" />
        <div class="ct-color-grid">
          ${colorField('bg0', t('ctBg0'))}
          ${colorField('bg1', t('ctBg1'))}
          ${colorField('accent', t('ctAccent'))}
          ${colorField('accent2', t('ctAccent2'))}
          ${colorField('text', t('ctText'))}
        </div>
      </section>

      <section class="settings-field">
        <div class="field-copy">
          <strong>${t('ctBgImage')}</strong>
          <span id="ctImageLabel">${draft.bgImage ? t('currentCustom') : t('ctNoImage')}</span>
        </div>
        <input id="ctImageFile" class="hidden-file-input" type="file" accept="image/png,image/jpeg,image/webp,image/gif" />
        <button id="ctImagePick" class="file-pick-btn" type="button">${t('chooseImage')}</button>
        <div class="ct-bg-controls">
          <label>${t('ctBgMode')}
            <select id="ctBgMode" class="text-input ct-select">
              <option value="none"${draft.bgMode === 'none' ? ' selected' : ''}>${t('ctBgModeNone')}</option>
              <option value="cover"${draft.bgMode === 'cover' ? ' selected' : ''}>${t('ctBgModeCover')}</option>
              <option value="pattern"${draft.bgMode === 'pattern' ? ' selected' : ''}>${t('ctBgModePattern')}</option>
            </select>
          </label>
          <label>${t('ctPatternSize')} <b id="ctPatternValue">${draft.patternSize}px</b>
            <input id="ctPatternSize" type="range" min="60" max="420" step="10" value="${draft.patternSize}" />
          </label>
          <label>${t('ctOpacity')} <b id="ctOpacityValue">${Math.round(draft.bgOpacity * 100)}%</b>
            <input id="ctOpacity" type="range" min="10" max="90" step="5" value="${Math.round(draft.bgOpacity * 100)}" />
          </label>
        </div>
      </section>

      <section class="settings-field ct-saved-field">
        <div class="field-copy"><strong>${t('ctSaved')}</strong><span>${t('ctSavedHelp')}</span></div>
        <div id="ctSavedList" class="ct-saved-list">${savedRows()}</div>
      </section>

      <div class="form-actions settings-actions">
        <button id="ctSave" class="primary-action" type="button">${editing ? t('ctUpdate') : t('ctSave')}</button>
        <button id="ctSaveNew" class="ghost-action" type="button"${editing ? '' : ' style="display:none"'}>${t('ctSaveAsNew')}</button>
        <button id="ctClose" class="ghost-action" type="button">${t('close')}</button>
      </div>
    </div>
  `, { focus: '#ctName' });

  const previewDraft = () => applyStaticTheme(buildCustomThemeObject(draft));
  previewDraft();

  document.querySelectorAll('[data-ct-color]').forEach((input) => {
    input.addEventListener('input', () => {
      draft[input.dataset.ctColor] = input.value;
      previewDraft();
    });
  });
  $('#ctName')?.addEventListener('input', () => { draft.name = $('#ctName').value; });
  $('#ctImagePick')?.addEventListener('click', () => $('#ctImageFile')?.click());
  $('#ctImageFile')?.addEventListener('change', async () => {
    const file = $('#ctImageFile').files?.[0];
    if (!file) return;
    try {
      draft.bgImage = await readImageAsThemeDataUrl(file);
      if (draft.bgMode === 'none') { draft.bgMode = 'cover'; $('#ctBgMode').value = 'cover'; }
      const label = $('#ctImageLabel');
      if (label) label.textContent = t('currentCustom');
      previewDraft();
    } catch {}
  });
  $('#ctBgMode')?.addEventListener('change', () => { draft.bgMode = $('#ctBgMode').value; previewDraft(); });
  $('#ctPatternSize')?.addEventListener('input', () => {
    draft.patternSize = Number($('#ctPatternSize').value);
    const label = $('#ctPatternValue');
    if (label) label.textContent = `${draft.patternSize}px`;
    previewDraft();
  });
  $('#ctOpacity')?.addEventListener('input', () => {
    draft.bgOpacity = Number($('#ctOpacity').value) / 100;
    const label = $('#ctOpacityValue');
    if (label) label.textContent = `${Math.round(draft.bgOpacity * 100)}%`;
    previewDraft();
  });

  const commit = (asNew) => {
    const list = getCustomThemes();
    if (asNew || !editing) draft.id = uid('ct');
    draft.name = (draft.name || '').trim() || `Custom ${list.length + 1}`;
    const entry = { ...draft };
    const existingIdx = list.findIndex((d) => d.id === entry.id);
    if (existingIdx >= 0) list[existingIdx] = entry;
    else list.push(entry);
    state.settings.themeMode = `custom:${entry.id}`;
    lastAppliedAdaptiveKey = '';
    saveState();
    hideModal();
    applyThemeForCurrentItem(true);
    updateControls();
    setStatus('THEME');
    setSubtitle(`${tx('테마', 'Theme')}: ${entry.name}`);
  };
  $('#ctSave')?.addEventListener('click', () => commit(false));
  $('#ctSaveNew')?.addEventListener('click', () => commit(true));
  $('#ctClose')?.addEventListener('click', () => {
    hideModal();
    applyThemeForCurrentItem(true);
  });

  $('#ctSavedList')?.addEventListener('click', (e) => {
    const row = e.target.closest?.('.ct-saved-row');
    if (!row) return;
    const id = row.dataset.ctId;
    if (e.target.classList.contains('ct-apply')) {
      state.settings.themeMode = `custom:${id}`;
      saveState();
      hideModal();
      applyThemeForCurrentItem(true);
      updateControls();
    } else if (e.target.classList.contains('ct-delete')) {
      state.settings.customThemes = getCustomThemes().filter((d) => d.id !== id);
      if (state.settings.themeMode === `custom:${id}`) state.settings.themeMode = 'aurora';
      saveState();
      const listEl = $('#ctSavedList');
      if (listEl) listEl.innerHTML = savedRows();
      applyThemeForCurrentItem(true);
      updateControls();
    }
  });
}


function formatRate(rate) {
  const value = clampSpeed(rate);
  return value.toFixed(1).replace(/\.0$/, '');
}

// --- Mascot tempo ---------------------------------------------------------
// The character moves to the song it is playing, not to a stopwatch: every
// track gets its own beat, stable across replays, and the motion follows the
// speed control because a track played at 1.5x really is faster.
//
// This is a per-track tempo, not a detected one. The audio plays inside
// YouTube's own player - an embed in one engine, a separate view in the other -
// and a page cannot listen to either, so there is no beat here to detect. What
// it can do is make sure two songs never move alike and that one song always
// moves the same way.
const MASCOT_BPM_MIN = 76;
const MASCOT_BPM_SPAN = 57;          // 76-132, where most music actually sits
function trackBeatSeconds(item) {
  const id = String((item && item.videoId) || '');
  let h = 2166136261;
  for (let i = 0; i < id.length; i += 1) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const bpm = MASCOT_BPM_MIN + (Math.abs(h) % MASCOT_BPM_SPAN);
  const rate = clampSpeed(state.playback.playbackRate || 1) || 1;
  return (60 / bpm) / rate;
}
// The stylesheet's durations are written against this beat and never change.
// Changing a running animation's duration restarts it; changing its playback
// rate does not, so the tempo is carried here instead.
const MASCOT_NOMINAL_BEAT = 0.55;
const MASCOT_FPS = 30;
function applyMascotTempo() {
  try {
    const el = document.querySelector('.theme-mascot');
    if (!el || typeof el.getAnimations !== 'function') return;
    const rate = MASCOT_NOMINAL_BEAT / trackBeatSeconds(currentItem);
    if (!isFinite(rate) || rate <= 0) return;
    for (const anim of el.getAnimations()) {
      // updatePlaybackRate keeps the character where it is and changes how fast
      // it carries on from there; assigning playbackRate would jump it.
      if (typeof anim.updatePlaybackRate === 'function') anim.updatePlaybackRate(rate);
      else anim.playbackRate = rate;
      // A continuously interpolated animation makes the whole window composite
      // at the display's refresh rate - 165 times a second on a fast monitor,
      // for a character that sways a few pixels. Quantising the iteration to
      // about thirty positions a second looks the same and costs a fraction;
      // the easing between keyframes still applies on top of it. Themes that
      // already animate in steps (hologram, pixelquest) are left as drawn.
      try {
        const timing = anim.effect && anim.effect.getTiming ? anim.effect.getTiming() : null;
        const seconds = timing ? Number(timing.duration) / 1000 / rate : 0;
        const stepped = /steps\(/.test(getComputedStyle(el).animationTimingFunction || '');
        if (!stepped && seconds > 0 && isFinite(seconds)) {
          const steps = Math.max(2, Math.round(seconds * MASCOT_FPS));
          anim.effect.updateTiming({ easing: `steps(${steps}, end)` });
        }
      } catch (e) {}
    }
  } catch (e) {}
}

function clampSpeed(rate) {
  const value = Number(rate);
  if (!Number.isFinite(value)) return 1;
  const stepped = Math.round(value * 10) / 10;
  return Math.min(SPEED_MAX, Math.max(SPEED_MIN, stepped));
}

function startProgressTimer() {
  if (progressTimer) clearInterval(progressTimer);
  if (progressFrameTimer) { clearTimeout(progressFrameTimer); progressFrameTimer = null; }
  if (progressRaf) cancelAnimationFrame(progressRaf);
  if (progressRewindRaf) cancelAnimationFrame(progressRewindRaf);
  isRewindingProgress = false;
  smoothProgress = {
    time: lastProgressSample.time || 0,
    duration: lastProgressSample.duration || currentItem?.duration || 0,
    lastFrameAt: performance.now(),
    playing: false,
    rate: clampSpeed(state.playback.playbackRate || 1),
    correction: 0,
    correctionUntil: 0,
  };
  sampleProgressNow({ snap: true });
  progressTimer = setInterval(() => sampleProgressNow(), 900);
  kickProgressFrame();
}

function visualProgressAt(now = performance.now()) {
  if (isScrubbingProgress) return scrubPreview.time || 0;
  let cur = smoothProgress.time || 0;
  const dt = Math.max(0, (now - (smoothProgress.lastFrameAt || now)) / 1000);
  if (smoothProgress.playing) cur += dt * (smoothProgress.rate || 1);
  if (smoothProgress.correctionUntil && now < smoothProgress.correctionUntil) {
    cur += (smoothProgress.correction || 0) * dt;
  }
  const dur = smoothProgress.duration || 0;
  if (dur > 0) cur = Math.min(dur, Math.max(0, cur));
  return cur;
}

function sampleProgressNow(options = {}) {
  if (ytMode) return null;
  if (isScrubbingProgress) return;
  if (!ready || !player || typeof player.getCurrentTime !== 'function') return;
  const now = performance.now();
  try {
    const actual = player.getCurrentTime() || 0;
    const duration = player.getDuration() || currentItem?.duration || 0;
    const stateNow = player.getPlayerState?.() ?? -1;
    const rate = clampSpeed(state.playback.playbackRate || 1);
    const predicted = visualProgressAt(now);
    const diff = actual - predicted;
    const shouldSnap = options.snap || Math.abs(diff) > 2.25 || stateNow !== YT.PlayerState.PLAYING;

    lastProgressSample = { time: actual, duration, sampledAt: now, state: stateNow };
    smoothProgress.duration = duration;
    const wasPlaying = smoothProgress.playing;
    smoothProgress.playing = stateNow === YT.PlayerState.PLAYING;
    if (smoothProgress.playing && !wasPlaying) kickProgressFrame();
    smoothProgress.rate = rate;
    smoothProgress.lastFrameAt = now;

    if (shouldSnap) {
      smoothProgress.time = actual;
      smoothProgress.correction = 0;
      smoothProgress.correctionUntil = 0;
    } else {
      smoothProgress.time = predicted;
      smoothProgress.correction = diff / 0.9;
      smoothProgress.correctionUntil = now + 900;
    }
  } catch {}
}

// The bar used to be restyled on every display frame, playing or not. On a
// 165Hz monitor that is 165 style writes and a forced layout (the clientWidth
// read) each second for a bar that moves a few pixels in that time, and it
// kept the whole window compositing at full rate even while idle. Now the
// width is cached, nothing is written unless it would look different, and the
// loop only runs as often as the bar can visibly move.
let progressWidthCache = -1;
let progressPainted = { cur: '', dur: '', knobX: -1, frac: -1 };
let progressFrameTimer = null;

function progressTrackWidth() {
  if (progressWidthCache < 0) progressWidthCache = els.progressWrap?.clientWidth || 0;
  return progressWidthCache;
}

function paintProgress(cur, dur) {
  const curText = formatTime(cur);
  const durText = formatTime(dur);
  if (curText !== progressPainted.cur) { progressPainted.cur = curText; els.currentTime.textContent = curText; }
  if (durText !== progressPainted.dur) { progressPainted.dur = durText; els.durationTime.textContent = durText; }
  const frac = dur > 0 ? Math.min(1, Math.max(0, cur / dur)) : 0;
  const progressWidth = progressTrackWidth();
  // A quarter of a pixel is finer than anything the eye can follow here.
  const knobX = Math.round(Math.max(0, Math.min(progressWidth, progressWidth * frac)) * 4) / 4;
  if (knobX === progressPainted.knobX && Math.abs(frac - progressPainted.frac) < 0.0005) return;
  progressPainted.knobX = knobX;
  progressPainted.frac = frac;
  els.progressFill.style.width = '100%';
  els.progressFill.style.transform = `scaleX(${frac})`;
  els.progressKnob.style.left = '0px';
  els.progressKnob.style.transform = `translate(${knobX}px, -50%) translateX(-50%)`;
}

// How long until the bar could next look different. While playing that is the
// time the knob takes to cross half a pixel; stopped, it is just a slow
// heartbeat so a state change is never more than a moment away.
function progressFrameDelay() {
  if (isScrubbingProgress) return 0;
  if (!smoothProgress.playing) return 250;
  const dur = smoothProgress.duration || 0;
  const width = progressTrackWidth();
  if (!(dur > 0) || !(width > 0)) return 250;
  const pxPerSecond = (width * (smoothProgress.rate || 1)) / dur;
  return Math.min(250, Math.max(0, 500 / pxPerSecond));
}

function scheduleProgressFrame() {
  const delay = progressFrameDelay();
  if (delay < 20) {
    progressRaf = requestAnimationFrame(progressFrame);
    return;
  }
  progressFrameTimer = window.setTimeout(() => {
    progressFrameTimer = null;
    progressRaf = requestAnimationFrame(progressFrame);
  }, delay);
}

// Restart the loop right now - for the moments that cannot wait out a slow
// heartbeat: a scrub starting, playback starting, the window being resized.
function kickProgressFrame() {
  if (progressFrameTimer) { clearTimeout(progressFrameTimer); progressFrameTimer = null; }
  if (progressRaf) cancelAnimationFrame(progressRaf);
  progressRaf = requestAnimationFrame(progressFrame);
}

function progressFrame(now) {
  if (!isRewindingProgress && ready && player && typeof player.getCurrentTime === 'function') {
    const cur = visualProgressAt(now);
    if (!isScrubbingProgress) {
      smoothProgress.time = cur;
      smoothProgress.lastFrameAt = now;
    }
    paintProgress(cur, smoothProgress.duration || lastProgressSample.duration || currentItem?.duration || scrubPreview.duration || 0);
  }
  scheduleProgressFrame();
}

function updateProgress() {
  sampleProgressNow({ snap: true });
  paintProgress(smoothProgress.time, smoothProgress.duration);
}

function animateProgressRewindThen(callback) {
  if (progressRewindRaf) cancelAnimationFrame(progressRewindRaf);
  isRewindingProgress = true;
  isScrubbingProgress = false;
  const dur = smoothProgress.duration || lastProgressSample.duration || currentItem?.duration || 0;
  const startCur = dur > 0 ? Math.min(dur, Math.max(smoothProgress.time || dur, dur * 0.96)) : 1;
  const started = performance.now();
  const total = 920;
  // Slower, decelerating rewind: a mild linear/exponential blend that starts gently
  // and converges to zero velocity at the left edge instead of snapping back.
  const remaining = (x) => {
    const u = Math.min(1, Math.max(0, x));
    return Math.pow(1 - u, 2) * (1 + 1.35 * u) * Math.exp(-0.18 * u);
  };
  const step = (now) => {
    const t = Math.min(1, (now - started) / total);
    const cur = startCur * remaining(t);
    paintProgress(cur, dur || startCur);
    if (t < 1) {
      progressRewindRaf = requestAnimationFrame(step);
    } else {
      isRewindingProgress = false;
      smoothProgress.time = 0;
      smoothProgress.lastFrameAt = performance.now();
      paintProgress(0, dur || startCur);
      callback?.();
    }
  };
  progressRewindRaf = requestAnimationFrame(step);
}

function applyPlaybackRate() {
  applyMascotTempo();
  if (ytMode) { ytSendCommand('rate', clampSpeed(state.playback.playbackRate || 1)); return; }
  if (!ready || !player?.setPlaybackRate) return;
  const rate = clampSpeed(state.playback.playbackRate || 1);
  try {
    player.setPlaybackRate(rate);
    // Some YouTube embeds snap unsupported rates to their nearest internal value.
    // We still expose 0.1-step controls because that is the requested UI behavior.
  } catch {
    // Some embedded videos reject speed changes. Keep UI state anyway.
  }
}

function stepSpeed(delta) {
  const current = clampSpeed(state.playback.playbackRate || 1);
  state.playback.playbackRate = clampSpeed(current + (delta * SPEED_STEP));
  updateControls();
  saveState();
  applyPlaybackRate();
}

function updateBassButton() {
  if (!els.bassBtn) return;
  const level = Number(state.playback.bassBoost || 0);
  els.bassBtn.textContent = `${t('bassLabel')} ${level}`;
  els.bassBtn.classList.toggle('active', level > 0);
  els.bassBtn.title = level > 0
    ? `Bass Boost ${level}/5 - 현재 YouTube IFrame 엔진에서는 실제 음질 변조가 제한됩니다`
    : 'Bass Boost OFF - 클릭하면 1~5단계로 순환합니다';
}

function cycleBassBoost() {
  const next = (Number(state.playback.bassBoost || 0) + 1) % 6;
  state.playback.bassBoost = next;
  updateBassButton();
  saveState();
  setSubtitle(next
    ? `Bass Boost ${next}/5: 현재 IFrame 재생 방식에서는 실제 저음 증폭 DSP가 제한됩니다.`
    : 'Bass Boost OFF');
}

function applyProgressKnobSettings() {
  if (!els.progressKnob) return;
  const size = Math.min(6, Math.max(1, Number(state.settings.progressKnobSize || 1)));
  els.progressKnob.style.setProperty('--knob-scale', String(size));
  const image = state.settings.progressKnobImage || '';
  els.progressKnob.classList.toggle('custom-image', !!image);
  els.progressKnob.style.backgroundImage = image ? `url(${image})` : '';
}

function updateKnobPreview() {
  const preview = $('#knobPreviewKnob');
  const label = $('#knobSizeValue');
  const current = $('#knobCurrentLabel');
  if (!preview && !label && !current) return;
  const size = Math.min(6, Math.max(1, Number(state.settings.progressKnobSize || 1)));
  if (preview) {
    preview.style.setProperty('--knob-scale', String(size));
    const image = state.settings.progressKnobImage || '';
    preview.classList.toggle('custom-image', !!image);
    preview.style.backgroundImage = image ? `url(${image})` : '';
  }
  if (label) label.textContent = `${size.toFixed(1)}x`;
  if (current) current.textContent = state.settings.progressKnobImage ? t('currentCustom') : t('currentDefault');
}

function progressKnobFlow() {
  showModal(t('controlSettings') || 'Control settings', `
    <div class="settings-form knob-form">
      <section class="settings-field lang-field">
        <div class="field-copy"><strong>${t('language')}</strong></div>
        <div class="lang-choice">
          <button type="button" class="mini-action ${lang() === 'ko' ? 'accent' : ''}" data-lang="ko">한국어</button>
          <button type="button" class="mini-action ${lang() === 'en' ? 'accent' : ''}" data-lang="en">English</button>
        </div>
      </section>

      <section class="settings-field file-field">
        <div class="field-copy">
          <strong>${t('knobImage') || 'Handle image'}</strong>
          <span id="knobCurrentLabel" class="file-status">${state.settings.progressKnobImage ? t('currentCustom') : t('currentDefault')}</span>
        </div>
        <input id="knobFile" class="hidden-file-input" type="file" accept="image/png,image/gif,image/webp,image/jpeg" />
        <button id="knobPickBtn" class="file-pick-btn" type="button">${t('chooseImage') || 'Choose image'}</button>
      </section>

      <section class="settings-field knob-size-field">
        <div class="field-copy">
          <strong>${t('knobSize') || 'Handle size'}</strong>
          <span><b id="knobSizeValue">${(state.settings.progressKnobSize || 1).toFixed(1)}x</b></span>
        </div>
        <input id="knobSize" type="range" min="1" max="6" step="0.1" value="${state.settings.progressKnobSize || 1}" />
      </section>

      <section class="settings-field knob-preview-field">
        <div class="field-copy">
          <strong>${t('knobPreview') || 'Size preview'}</strong>
          <span>${t('knobHelp') || ''}</span>
        </div>
        <div class="knob-preview-box" aria-hidden="true">
          <div class="knob-preview-track">
            <div class="knob-preview-fill"></div>
            <div id="knobPreviewKnob" class="knob-preview-knob"></div>
          </div>
        </div>
      </section>

      <div class="form-actions settings-actions">
        <button id="resetKnob" class="ghost-action" type="button">${t('reset') || 'Reset'}</button>
        <button id="closeKnob" class="primary-action" type="button">${t('close') || 'Close'}</button>
      </div>
    </div>
  `);
  const file = $('#knobFile');
  const pick = $('#knobPickBtn');
  const size = $('#knobSize');
  pick?.addEventListener('click', () => file?.click());
  file?.addEventListener('change', () => {
    const selected = file.files?.[0];
    if (!selected) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.settings.progressKnobImage = String(reader.result || '');
      applyProgressKnobSettings();
      updateKnobPreview();
      saveState();
    };
    reader.readAsDataURL(selected);
  });
  size?.addEventListener('input', () => {
    state.settings.progressKnobSize = Number(size.value);
    applyProgressKnobSettings();
    updateKnobPreview();
    saveState();
  });
  $('#resetKnob')?.addEventListener('click', () => {
    state.settings.progressKnobImage = '';
    state.settings.progressKnobSize = 1;
    if (size) size.value = '1';
    applyProgressKnobSettings();
    updateKnobPreview();
    saveState();
  });
  $('#closeKnob')?.addEventListener('click', hideModal);
  updateKnobPreview();
}

function playOrPause() {
  leaveBrowserMode();
  if (ytMode) { ytMode.userPaused = true; ytSendCommand('toggle'); return; }
  if (!ready) return;
  const stateCode = player.getPlayerState?.();
  if (stateCode === YT.PlayerState.PLAYING) {
    player.pauseVideo();
  } else {
    if (!currentItem) playNext(true);
    else player.playVideo();
  }
}

function getNextItem(forceStart = false) {
  const pool = buildActivePool();
  if (pool.length === 0) return null;

  if (state.playback.shuffleMode === 'chaos') {
    if (pool.length === 1) return pool[0];
    // Avoid the most recently played tracks (current + listening history),
    // capped below the pool's distinct-track count so small pools never starve.
    const distinctCount = poolDistinctCount(pool);
    const maxAvoid = Math.min(CHAOS_RECENT_AVOID, Math.max(1, distinctCount - 1));
    const avoid = new Set();
    if (currentItem) avoid.add(itemKey(currentItem));
    for (let i = historyStack.length - 1; i >= 0 && avoid.size < maxAvoid; i -= 1) {
      avoid.add(itemKey(historyStack[i]));
    }
    let candidates = pool.filter((item) => !avoid.has(itemKey(item)));
    if (candidates.length === 0) {
      candidates = currentItem ? pool.filter((item) => itemKey(item) !== itemKey(currentItem)) : pool;
    }
    if (candidates.length === 0) candidates = pool;
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  if (state.playback.shuffleMode === 'bag') {
    if (queueBag.length === 0 || forceStart) queueBag = shuffle([...pool]);
    if (currentItem && queueBag.length > 1 && itemKey(queueBag[0]) === itemKey(currentItem)) {
      const first = queueBag.shift();
      queueBag.push(first);
    }
    return queueBag.shift();
  }

  if (forceStart || sequentialIndex < 0) {
    sequentialIndex = 0;
  } else {
    sequentialIndex += 1;
  }

  if (sequentialIndex >= pool.length) {
    if (!state.playback.loop) return null;
    sequentialIndex = 0;
  }
  return pool[sequentialIndex];
}

// A deck left running for days plays thousands of tracks; nobody steps back
// through more than a few of them.
function pushHistory(item) {
  historyStack.push(item);
  if (historyStack.length > 300) historyStack.splice(0, historyStack.length - 200);
}

function itemKey(item) {
  if (!item) return '';
  return `${item.type}:${item.videoId || item.youtubePlaylistId || item.playlistId}`;
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

async function playNext(forceStart = false, opts = {}) {
  leaveBrowserMode();
  if (ytMode) stopYouTubeMode();
  if (!ready) {
    setStatus('WAIT');
    return;
  }
  if ((opts.manual || forceStart) && onboardDirty) commitOnBoardChanges('manual');
  let next = getNextItem(forceStart || !currentItem);
  if (!next && state.onBoard.some((id) => {
    const p = getPlaylist(id);
    return p && p.type === 'playlist' && (!Array.isArray(p.tracks) || p.tracks.length === 0);
  })) {
    await autoImportOnBoardRawPlaylists();
    if (onboardDirty && !currentItem) commitOnBoardChanges('instant');
    next = getNextItem(forceStart || !currentItem);
  }
  if (!next) {
    const visibleCount = activeTrackCount(activeOnBoard);
    setStatus(visibleCount > 0 ? 'ALL BAD' : 'EMPTY');
    setTrackTitleText(tx('온보드에 틀 곡이 없습니다', 'Nothing on board to play'));
    setSubtitle(visibleCount > 0
      ? tx('가져온 곡이 모두 재생되지 않았습니다 · 곡 목록을 갱신하거나 다른 칩을 올려 보세요', 'Every imported track failed to play · refresh the list or try another chip')
      : tx('칩을 온보드에 올려 주세요 · 플레이리스트는 곡 목록을 가져온 뒤에 재생됩니다', 'Put a chip on board · a playlist plays once its tracks are imported'));
    updatePlayButtonLabel(false);
    return;
  }

  if (currentItem && !opts.skipHistory && itemKey(currentItem) !== itemKey(next)) pushHistory(currentItem);
  playItem(next);
}


function playPrevious() {
  leaveBrowserMode();
  if (!ready) return;
  const prev = historyStack.pop();
  // Nothing to go back to means "restart this track". In the in-deck view
  // that used to tear the view down and seek the stopped embed instead, which
  // simply ended playback.
  if (!prev && ytMode) { if (!ytMode.ad) ytSendCommand('seek', 0); return; }
  if (ytMode) stopYouTubeMode();
  if (prev) {
    // Move the sequential cursor back with the listener. Without this, going
    // back one track and letting it finish resumed from wherever playback had
    // reached - 10, 11, 12, back to 11, then 13, with 12 silently skipped.
    // Picking a track from the browser already realigns the cursor this way.
    if (state.playback.shuffleMode === 'off') {
      const pool = buildActivePool();
      const key = itemKey(prev);
      const idx = pool.findIndex((poolItem) => itemKey(poolItem) === key);
      if (idx >= 0) sequentialIndex = idx;
    }
    playItem(prev, { fromHistory: true });
  } else if (player.seekTo) player.seekTo(0, true);
}


function composeTrackTitle(item) {
  if (!item) return '온보드에 플레이리스트 칩을 올려라';
  return item.title || item.videoId || 'Untitled';
}

function setTrackTitleText(text) {
  const value = text || '';
  els.trackTitle.innerHTML = `<span>${escapeHtml(value)}</span>`;
  window.deckAPI?.setTrayTooltip?.(value);
  els.trackTitle.title = value;
  refreshTitleOverflow();
}

// Whether the title needs to scroll depends on the width it has, so this runs
// again when the layout changes - not only when the title does. A column shows
// the title on two lines instead and never scrolls it.
let titleOverflowRaf = 0;
function refreshTitleOverflow() {
  if (!els.trackTitle) return;
  cancelAnimationFrame(titleOverflowRaf);
  els.trackTitle.classList.remove('marquee');
  titleOverflowRaf = window.requestAnimationFrame(() => {
    const span = els.trackTitle.querySelector('span');
    if (!span) return;
    const wraps = document.body.classList.contains('is-dock-side') || document.body.classList.contains('is-rail');
    const overflow = !wraps && span.scrollWidth > els.trackTitle.clientWidth + 8;
    els.trackTitle.classList.toggle('marquee', overflow);
    if (overflow) {
      const seconds = Math.min(42, Math.max(14, Math.round(span.scrollWidth / 42)));
      els.trackTitle.style.setProperty('--marquee-duration', `${seconds}s`);
    }
  });
}

function handleNaturalEnd() {
  if (onboardDirty) commitOnBoardChanges('ended');
  if (sleepArmed) {
    finishSleep();
    return;
  }
  animateProgressRewindThen(() => playNext(false, { auto: true }));
}

function handlePlaybackErrorSkip() {
  if (onboardDirty) commitOnBoardChanges('error');
  if (sleepArmed) {
    finishSleep();
    return;
  }
  const now = Date.now();
  if (now - lastAutoSkipAt > 8000) autoSkipCount = 0;
  lastAutoSkipAt = now;
  autoSkipCount += 1;
  if (autoSkipCount > 12) {
    setStatus('HALT');
    setSubtitle(tx('재생되지 않는 곡이 계속 나와 자동 넘김을 멈췄습니다 · 인터넷 연결을 확인하거나 곡 목록을 갱신해 보세요', 'Too many tracks in a row failed, so skipping stopped · check the connection or refresh the list'));
    return;
  }
  window.setTimeout(() => playNext(false, { auto: true, skipHistory: true, errorSkip: true }), 750);
}

function playItem(item) {
  if (progressRewindRaf) cancelAnimationFrame(progressRewindRaf);
  // A track already known to be un-embeddable skips the doomed iframe attempt
  // entirely, so the switch to YouTube is immediate instead of error-driven.
  if (ytMode && (!item || itemKey(item) !== itemKey(ytMode.item))) stopYouTubeMode();
  isRewindingProgress = false;
  currentItem = item;
  els.previewFallback.classList.add('hidden');
  setTrackTitleText(composeTrackTitle(item));
  setSubtitle([item.channel, item.playlistName].filter(Boolean).join(' · '), { sticky: true });
  lastProgressSample = { time: 0, duration: item.duration || 0, sampledAt: performance.now(), state: YT.PlayerState.UNSTARTED };
  smoothProgress = { time: 0, duration: item.duration || 0, lastFrameAt: performance.now(), playing: false, rate: clampSpeed(state.playback.playbackRate || 1), correction: 0, correctionUntil: 0 };
  paintProgress(0, item.duration || 0);
  applyThemeForCurrentItem(true);
  applyMascotTempo();
  setStatus('LOAD');

  if (item.type === 'track' && isGated(item)) {
    if (!handleGatedTrack(item)) return;
    autoSkipCount = 0;
    return;
  }

  if (item.type === 'track' && isRestricted(item)) {
    startYouTubeMode(item);
    autoSkipCount = 0;
    return;
  }

  if (item.type === 'track') {
    player.loadVideoById({ videoId: item.videoId, startSeconds: 0, suggestedQuality: 'small' });
    window.setTimeout(() => {
      // Only for the track this timer was set for. A quick skip onto a track
      // that plays in the in-deck view leaves the embed stopped (which reads
      // as cued/unstarted), and nudging it then started the previous video
      // playing underneath the new one.
      if (ytMode || currentItem !== item) return;
      try {
        const st = player.getPlayerState?.();
        if (st === YT.PlayerState.CUED || st === YT.PlayerState.UNSTARTED) player.playVideo?.();
      } catch {}
    }, 650);
  } else {
    setStatus('BAD ITEM');
    handlePlaybackErrorSkip();
  }
  autoSkipCount = 0;
  setTimeout(applyPlaybackRate, 700);
  setTimeout(() => refreshCurrentTitleFromPlayer(), 1200);
}

function refreshCurrentTitleFromPlayer() {
  if (!currentItem || ytMode || !player?.getVideoData) return;
  try {
    const data = player.getVideoData();
    // After a fast skip the player can still be holding the previous video,
    // and its channel name used to be written onto the new track.
    if (data?.video_id && currentItem.videoId && data.video_id !== currentItem.videoId) return;
    if (data?.title && (!currentItem.title || currentItem.title === currentItem.videoId || currentItem.title.startsWith('YouTube video'))) {
      currentItem.title = data.title;
      setTrackTitleText(composeTrackTitle(currentItem));
    }
    if (data?.author) {
      currentItem.channel = data.author;
      setSubtitle(data.author, { sticky: true });
    }
  } catch {}
}

function addPlaylistFlow() {
  showModal(t('addPlaylistTitle'), `
    <div class="form-grid add-link-grid add-link-form">
      <label>${t('nameLabel')}
        <input id="addName" class="text-input" placeholder="${escapeAttrText(t('namePlaceholder'))}" />
      </label>
      <label class="url-field">${t('urlLabel')}
        <textarea id="addUrl" placeholder="${escapeAttrText(t('urlPlaceholder'))}"></textarea>
      </label>
      <p class="help-text">${t('addHelp')}</p>
      <div class="form-actions">
        <button id="cancelAdd" class="ghost-action">${t('cancel')}</button>
        <button id="submitAdd" class="primary-action">${t('submit')}</button>
      </div>
    </div>
  `, { focus: '#addUrl' });
  $('#cancelAdd').addEventListener('click', hideModal);
  $('#submitAdd').addEventListener('click', async () => {
    const name = $('#addName').value.trim();
    const url = $('#addUrl').value.trim();
    const parsed = parseYouTubeUrl(url);
    if (!parsed) {
      alert(t('invalidUrl'));
      return;
    }
    hideModal();
    await createChipFromUrl(url, { name: name || defaultNameFor(parsed), volatile: false, onBoard: false });
  });
}

function defaultNameFor(parsed) {
  if (parsed.type === 'playlist') return lang() === 'en' ? `Playlist ${state.library.length + 1}` : `플레이리스트 ${state.library.length + 1}`;
  return lang() === 'en' ? `Video ${state.library.length + 1}` : `영상 ${state.library.length + 1}`;
}

function apiKeyFlow() {
  const playlistCount = state.library.filter((p) => p.type === 'playlist' && !p.volatile).length;
  if (!playlistCount) {
    setStatus('EMPTY');
    setSubtitle(lang() === 'en' ? 'No saved playlist chips to refresh yet.' : '아직 갱신할 저장 플레이리스트 칩이 없습니다.');
    return;
  }
  refreshAllPlaylists();
}

async function refreshAllPlaylists() {
  setStatus('SYNC');
  setSubtitle(lang() === 'en' ? 'Refreshing saved playlist chips...' : '저장된 플레이리스트 칩의 곡 목록을 갱신하는 중...');
  for (const playlist of state.library) {
    if (playlist.type === 'playlist') {
      await importPlaylistTracksNoKey(playlist.id, { silentFail: false });
    }
  }
}

async function importPlaylistTracksNoKey(id, opts = {}) {
  const playlist = getPlaylist(id);
  if (!playlist || playlist.type !== 'playlist' || playlist.group || !playlist.playlistId) return;
  try {
    normalizePlaylistTrackBuckets(playlist);
    const preservedManualTracks = inferManualTracksFromLegacy(playlist);
    setStatus('IMPORT');
    setSubtitle(tx(`${playlist.name} · 곡 목록을 가져오는 중…`, `${playlist.name} · importing tracks…`));
    const result = await window.deckAPI?.importPlaylistNoKey?.(playlist.playlistId);
    const importedTracks = result?.tracks || [];
    if (!importedTracks.length) throw new Error('0 tracks imported');
    const sourceTracks = dedupeTracks(importedTracks.map((track) => ({ ...track, source: 'youtube' })));
    playlist.sourceTracks = sourceTracks;
    playlist.manualTracks = dedupeTracks(preservedManualTracks.map((track) => ({ ...track, source: 'manual' })));
    playlist.tracks = mergeSourceAndManualTracks(playlist.sourceTracks, playlist.manualTracks);
    playlist.thumb = playlist.thumb || playlist.tracks.find((track) => track.thumbnail)?.thumbnail || '';
    playlist.importMethod = result.method || 'no-key';
    playlist.importPartial = Boolean(result.partial);
    playlist.importComplete = !result.partial;
    playlist.importError = '';
    playlist.updatedAt = new Date().toISOString();
    badItemKeys.clear();
    bumpDataVersion();
    if (state.onBoard.includes(playlist.id) || activeOnBoard.includes(playlist.id)) markOnBoardChanged();
    else render();
    setStatus(onboardDirty ? 'PENDING' : 'READY');
    const quality = result.partial ? 'PARTIAL' : 'FULL';
    const manualNote = playlist.manualTracks.length ? ` + ${playlist.manualTracks.length} manual` : '';
    setSubtitle(tx(`${playlist.name}: ${sourceTracks.length}곡을 가져왔습니다${manualNote}`, `${playlist.name}: ${sourceTracks.length} tracks imported${manualNote}`));
  } catch (err) {
    console.error(err);
    // Do not destroy manually added tracks when online refresh fails.
    normalizePlaylistTrackBuckets(playlist);
    playlist.importError = err.message || String(err);
    playlist.updatedAt = new Date().toISOString();
    render();
    setStatus('RAW');
    const manualNote = playlist.manualTracks?.length ? ` 수동 추가 ${playlist.manualTracks.length}곡은 유지됨.` : '';
    setSubtitle(tx(`${playlist.name}: 곡 목록을 가져오지 못했습니다 · 기존 목록은 그대로 둡니다${manualNote}`, `${playlist.name}: import failed · the existing list is kept${manualNote}`));
    if (!opts.silentFail) setSubtitle(`${playlist.name}: ${lang() === 'en' ? 'track refresh failed; existing/manual tracks preserved' : '곡 목록 갱신 실패, 기존/수동 추가 곡은 유지됨'} (${err.message})`);
  }
}

function showModal(title, bodyHtml, options = {}) {
  // The in-deck video is a native surface drawn above the page: leave it up and
  // it covers the dialog entirely.
  if (ytMode) window.deckAPI?.ytSetViewVisible?.(false);
  els.modalTitle.textContent = title;
  els.modalBody.innerHTML = bodyHtml;
  els.modal.classList.remove('hidden');
  document.body.classList.add('modal-open');
  window.setTimeout(() => {
    const target = options.focus ? document.querySelector(options.focus) : els.modal.querySelector('input, textarea, button');
    target?.focus?.({ preventScroll: true });
  }, 30);
}

function hideModal() {
  // Bring the in-deck video back now that nothing needs to sit above it.
  if (ytMode) window.deckAPI?.ytSetViewVisible?.(true);
  try { trackBrowser?.dispose?.(); } catch {}
  trackBrowser = null;
  els.modal.classList.remove('tb-modal');
  els.modal.classList.add('hidden');
  els.modalBody.innerHTML = '';
  document.body.classList.remove('modal-open');
  // Revert any live custom-theme preview back to the persisted theme.
  applyThemeForCurrentItem();
}

function openContextMenu(e, playlistId) {
  e.preventDefault();
  contextPlaylistId = playlistId;
  els.contextMenu.style.left = `${Math.min(e.clientX, window.innerWidth - 170)}px`;
  els.contextMenu.style.top = `${Math.min(e.clientY, window.innerHeight - 130)}px`;
  els.contextMenu.classList.remove('hidden');
}

function hideContextMenu() {
  els.contextMenu.classList.add('hidden');
}

function renamePlaylist(id) {
  const playlist = getPlaylist(id);
  if (!playlist) return;
  showModal(t('renameTitle'), `
    <div class="form-grid rename-grid">
      <label>${t('newNameLabel')}
        <input id="renameInput" class="text-input" value="${escapeAttr(playlist.name)}" />
      </label>
      <div class="form-actions">
        <button id="cancelRename" class="ghost-action">${t('cancel')}</button>
        <button id="submitRename" class="primary-action">${t('save')}</button>
      </div>
    </div>
  `, { focus: '#renameInput' });
  const input = $('#renameInput');
  input?.select?.();
  $('#cancelRename').addEventListener('click', hideModal);
  $('#submitRename').addEventListener('click', () => {
    const name = input.value.trim();
    if (!name) return;
    playlist.name = name;
    playlist.updatedAt = new Date().toISOString();
    hideModal();
    render();
  });
  input?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') $('#submitRename')?.click();
    if (e.key === 'Escape') hideModal();
  });
}

function deletePlaylist(id) {
  const playlist = getPlaylist(id);
  if (!playlist) return;
  if (!confirm(`'${playlist.name}' 칩을 영구 삭제할까?`)) return;
  state.library = state.library.filter((p) => p.id !== id);
  state.onBoard = state.onBoard.filter((x) => x !== id);
  markOnBoardChanged();
}

// Seeking goes to whichever engine is actually playing: the embedded player,
// or the in-deck YouTube view via its bridge.
function seekPlaybackTo(seconds) {
  const t = Math.max(0, Number(seconds) || 0);
  // The bar is showing the song's position, frozen, while an ad plays on the
  // same element. A seek here would land on the ad's timeline: the ad jumps and
  // the song does not move, so the drag reads as broken. The embedded player
  // refuses a seek during an ad too.
  if (ytMode && ytMode.ad) return;
  if (ytMode) { ytSendCommand('seek', t); return; }
  try { player?.seekTo?.(t, true); } catch {}
}

function progressTimeFromClientX(clientX) {
  // In the in-deck view the iframe player is stopped, so its duration is stale
  // or zero; the view's own reports are the source of truth there.
  const dur = ytMode
    ? (smoothProgress.duration || currentItem?.duration || 0)
    : (player?.getDuration?.() || smoothProgress.duration || lastProgressSample.duration || currentItem?.duration || 0);
  if (!dur || !els.progressWrap) return null;
  const rect = els.progressWrap.getBoundingClientRect();
  const width = Math.max(1, rect.width);
  const pct = Math.min(1, Math.max(0, (clientX - rect.left) / width));
  return { time: dur * pct, duration: dur, pct };
}

function seekFromProgress(event) {
  if (performance.now() < suppressProgressClickUntil) return;
  if (!ytMode && (!ready || !player)) return;
  const info = progressTimeFromClientX(event.clientX);
  if (!info) return;
  seekPlaybackTo(info.time);
  smoothProgress.time = info.time;
  smoothProgress.duration = info.duration;
  smoothProgress.lastFrameAt = performance.now();
  paintProgress(info.time, info.duration);
}

function updateScrubPreview(event, options = {}) {
  if (!ytMode && (!ready || !player)) return;
  const info = progressTimeFromClientX(event.clientX);
  if (!info) return;
  scrubPreview = { time: info.time, duration: info.duration, lastSeekAt: scrubPreview.lastSeekAt || 0 };
  smoothProgress.time = info.time;
  smoothProgress.duration = info.duration;
  smoothProgress.lastFrameAt = performance.now();
  paintProgress(info.time, info.duration);

  const now = performance.now();
  if (options.force || now - (scrubPreview.lastSeekAt || 0) > 115) {
    seekPlaybackTo(info.time);
    scrubPreview.lastSeekAt = now;
  }
}

function beginProgressScrub(event) {
  if (event.button !== 0) return;
  if (!ytMode && (!ready || !player)) return;
  if (ytMode && ytMode.ad) return;
  const info = progressTimeFromClientX(event.clientX);
  if (!info) return;
  event.preventDefault();
  isScrubbingProgress = true;
  isRewindingProgress = false;
  if (progressRewindRaf) cancelAnimationFrame(progressRewindRaf);
  scrubPointerId = event.pointerId;
  els.progressWrap.classList.add('scrubbing');
  // Capture is an optimisation, not a requirement. If it throws (a pointer that
  // is already gone) the scrub must still start, or the bar would be left
  // flagged as scrubbing with no seek and would stop updating entirely.
  try { els.progressWrap.setPointerCapture?.(event.pointerId); } catch {}
  scrubPreview = { time: info.time, duration: info.duration, lastSeekAt: 0 };
  updateScrubPreview(event, { force: true });
  kickProgressFrame();
}

function moveProgressScrub(event) {
  if (!isScrubbingProgress || event.pointerId !== scrubPointerId) return;
  event.preventDefault();
  updateScrubPreview(event);
}

function endProgressScrub(event) {
  if (!isScrubbingProgress || event.pointerId !== scrubPointerId) return;
  event.preventDefault();
  updateScrubPreview(event, { force: true });
  try { els.progressWrap.releasePointerCapture?.(event.pointerId); } catch {}
  els.progressWrap.classList.remove('scrubbing');
  isScrubbingProgress = false;
  scrubPointerId = null;
  suppressProgressClickUntil = performance.now() + 220;
  smoothProgress.time = scrubPreview.time || smoothProgress.time || 0;
  smoothProgress.duration = scrubPreview.duration || smoothProgress.duration || 0;
  smoothProgress.lastFrameAt = performance.now();
  sampleProgressNow({ snap: true });
}

function cancelProgressScrub(event) {
  if (!isScrubbingProgress) return;
  try { els.progressWrap.releasePointerCapture?.(event.pointerId); } catch {}
  els.progressWrap.classList.remove('scrubbing');
  isScrubbingProgress = false;
  scrubPointerId = null;
  suppressProgressClickUntil = performance.now() + 220;
}

function wireDropZone(zone, onDrop, effect = 'copy') {
  zone.addEventListener('dragenter', (e) => {
    e.preventDefault();
    zone.classList.add('drag-over');
  });
  zone.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = effect;
  });
  zone.addEventListener('dragleave', (e) => {
    if (!zone.contains(e.relatedTarget)) zone.classList.remove('drag-over');
  });
  zone.addEventListener('drop', async (e) => {
    e.preventDefault();
    const payload = getDropPayload(e);
    await onDrop(payload);
    zone.classList.remove('drag-over');
  });
}

/* =========================================================================
 * Deck Island — clock / timer / silent color alarm
 * -------------------------------------------------------------------------
 * The top-bar clock pill is a single "living capsule": idle it is a Braun-
 * style HH:MM with a breathing colon (hover reveals seconds + weekday);
 * while a timer runs it becomes a countdown with a progress ring; when the
 * alarm fires the whole shell answers with a color choreography instead of
 * sound: preheat (T-5m) -> bloom (3 gentle border breaths) -> afterglow
 * (pill stays tinted until clicked). All colors come from theme CSS vars.
 * ========================================================================= */
let deckTimer = { running: false, paused: false, endsAt: 0, remainMs: 0, totalMs: 0 };
// Sleep timer: when the countdown ends, the song playing at that moment is the
// LAST one — playback stops instead of advancing ("play for N more minutes").
let sleepArmed = false;
let sleepCueTimer = null;
let alarmAt = 0;
let alarmPhase = 'idle';
let bloomUntil = 0;
let afterglowLabel = '';

function deckPillIcon(kind) {
  if (kind === 'bell') return '<svg class="pill-ico" viewBox="0 0 24 24"><path d="M12 22a2.3 2.3 0 0 0 2.3-2.3H9.7A2.3 2.3 0 0 0 12 22Zm7-5.4v1H5v-1l1.7-1.7V10a5.3 5.3 0 0 1 3.8-5.1V4a1.5 1.5 0 0 1 3 0v.9A5.3 5.3 0 0 1 17.3 10v4.9L19 16.6Z"/></svg>';
  if (kind === 'sun') return '<svg class="pill-ico" viewBox="0 0 24 24"><path d="M12 17a5 5 0 1 1 0-10 5 5 0 0 1 0 10Zm-1-15h2v3h-2V2Zm0 17h2v3h-2v-3ZM2 11h3v2H2v-2Zm17 0h3v2h-3v-2ZM4.2 5.6 5.6 4.2l2.1 2.1-1.4 1.4-2.1-2.1Zm12.1 12.1 1.4-1.4 2.1 2.1-1.4 1.4-2.1-2.1Zm2.1-13.5 1.4 1.4-2.1 2.1-1.4-1.4 2.1-2.1ZM6.3 16.3l1.4 1.4-2.1 2.1-1.4-1.4 2.1-2.1Z"/></svg>';
  return '<svg class="pill-ico" viewBox="0 0 24 24"><path d="M20.6 14.5A8.6 8.6 0 0 1 9.5 3.4 8.6 8.6 0 1 0 20.6 14.5Z"/></svg>';
}

function timerRingSvg(remainFraction) {
  const C = 2 * Math.PI * 8;
  const off = Math.max(0, Math.min(C, C * (1 - remainFraction)));
  return `<svg class="pill-ring" viewBox="0 0 20 20"><circle class="ring-bg" cx="10" cy="10" r="8" fill="none" stroke-width="3"></circle><circle class="ring-fg" cx="10" cy="10" r="8" fill="none" stroke-width="3" stroke-linecap="round" stroke-dasharray="${C.toFixed(2)}" stroke-dashoffset="${off.toFixed(2)}"></circle></svg>`;
}

function formatCountdown(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`;
}

function computeAlarmAt(hhmm) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm || '').trim());
  if (!m) return 0;
  const d = new Date();
  d.setHours(Number(m[1]), Number(m[2]), 0, 0);
  if (d.getTime() <= Date.now()) d.setDate(d.getDate() + 1);
  return d.getTime();
}

function startDeckTimer(minutes) {
  const ms = Math.max(1, Math.round(minutes)) * 60000;
  deckTimer = { running: true, paused: false, endsAt: Date.now() + ms, remainMs: ms, totalMs: ms };
  updateClock();
}

function pauseDeckTimer() {
  if (!deckTimer.running || deckTimer.paused) return;
  deckTimer.paused = true;
  deckTimer.remainMs = Math.max(0, deckTimer.endsAt - Date.now());
  updateClock();
}

function resumeDeckTimer() {
  if (!deckTimer.running || !deckTimer.paused) return;
  deckTimer.paused = false;
  deckTimer.endsAt = Date.now() + deckTimer.remainMs;
  updateClock();
}

function cancelDeckTimer() {
  deckTimer = { running: false, paused: false, endsAt: 0, remainMs: 0, totalMs: 0 };
  sleepArmed = false;
  document.body.classList.remove('sleep-cue');
  updateClock();
}

// Live-adjust a running timer by whole minutes (Teenage Engineering style —
// no stop/restart needed). Falls through to the caller for draft adjustment
// when no timer is running.
function adjustDeckTimer(deltaMinutes) {
  if (!deckTimer.running) return false;
  const delta = deltaMinutes * 60000;
  if (deckTimer.paused) deckTimer.remainMs = Math.max(5000, deckTimer.remainMs + delta);
  else deckTimer.endsAt = Math.max(Date.now() + 5000, deckTimer.endsAt + delta);
  deckTimer.totalMs = Math.max(60000, deckTimer.totalMs + delta);
  updateClock();
  return true;
}

function armSleep() {
  sleepArmed = true;
  clearTimeout(sleepCueTimer);
  document.body.classList.add('sleep-cue');
  sleepCueTimer = window.setTimeout(() => document.body.classList.remove('sleep-cue'), 2600);
  setStatus('SLEEP');
  setSubtitle(t('sleepArmedMsg'));
}

function finishSleep() {
  sleepArmed = false;
  updatePlayButtonLabel(false);
  setStatus('SLEEP');
  setSubtitle(t('sleepDoneMsg'));
  updateClock();
}

function beginAlarmBloom() {
  alarmPhase = 'bloom';
  bloomUntil = Date.now() + 7300;
  afterglowLabel = state.settings.alarmTime || '';
  document.body.classList.remove('alarm-preheat');
  document.body.classList.add('alarm-bloom');
  setStatus('TIME');
  setSubtitle(t('alarmDone'));
}

function dismissAlarm() {
  alarmPhase = 'idle';
  bloomUntil = 0;
  afterglowLabel = '';
  document.body.classList.remove('alarm-bloom', 'alarm-afterglow', 'alarm-preheat');
  if (state.settings.alarmTime) {
    state.settings.alarmTime = '';
    alarmAt = 0;
    saveState();
  }
  updateClock();
}

function tickAlarm(nowMs) {
  if (alarmPhase === 'bloom') {
    if (nowMs >= bloomUntil) {
      alarmPhase = 'afterglow';
      document.body.classList.remove('alarm-bloom');
      document.body.classList.add('alarm-afterglow');
    }
    return;
  }
  if (alarmPhase === 'afterglow') return;
  if (!alarmAt) {
    if (alarmPhase !== 'idle') { alarmPhase = 'idle'; document.body.classList.remove('alarm-preheat'); }
    return;
  }
  if (nowMs >= alarmAt) {
    alarmAt = 0;
    beginAlarmBloom();
    return;
  }
  const pre = nowMs >= alarmAt - 5 * 60000;
  document.body.classList.toggle('alarm-preheat', pre);
  alarmPhase = pre ? 'preheat' : 'idle';
}

function tickTimer(nowMs) {
  if (!deckTimer.running || deckTimer.paused) return;
  if (nowMs >= deckTimer.endsAt) {
    deckTimer = { running: false, paused: false, endsAt: 0, remainMs: 0, totalMs: 0 };
    armSleep();
  }
}

function updateClock() {
  if (!els.deckClock) return;
  const now = new Date();
  const nowMs = now.getTime();
  tickTimer(nowMs);
  tickAlarm(nowMs);
  renderTimeCluster(now);
  const pill = els.deckClock;

  if (alarmPhase === 'afterglow') {
    pill.classList.add('alarm-afterglow');
    pill.classList.remove('timer-active');
    setHtmlIfChanged(pill, `pill:fired:${afterglowLabel}`, `${deckPillIcon('bell')}<span>${escapeHtml(afterglowLabel || t('alarmLabel'))}</span>`);
    pill.title = t('alarmFiredTip');
    return;
  }
  pill.classList.remove('alarm-afterglow');

  // The pill is always a clock; when the big cluster is hidden (low/mini
  // docks) a compact timer suffix keeps the countdown reachable without ever
  // displacing the time of day.
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  const day = now.toLocaleDateString(lang() === 'en' ? 'en-US' : 'ko-KR', { weekday: 'short' });
  const hour = now.getHours();
  const icon = hour >= 6 && hour < 18 ? 'sun' : 'moon';
  let suffix = '';
  if (deckTimer.running) {
    const remain = deckTimer.paused ? deckTimer.remainMs : Math.max(0, deckTimer.endsAt - nowMs);
    suffix = `<span class="pill-timer">${formatCountdown(remain)}</span>`;
  } else if (sleepArmed) {
    suffix = `<span class="pill-timer">${escapeHtml(t('sleepLast'))}</span>`;
  }
  pill.classList.toggle('timer-active', deckTimer.running || sleepArmed);
  // The seconds are only shown on hover, so they are written into their own
  // node rather than rebuilding the whole pill once a second for them.
  setHtmlIfChanged(pill, `pill:${icon}:${hh}:${mm}:${suffix}`, `${deckPillIcon(icon)}<span class="clock-main">${hh}<span class="clock-colon">:</span>${mm}</span>${suffix || '<span class="clock-extra"></span>'}`);
  if (!suffix) {
    const extra = pill.querySelector('.clock-extra');
    const extraText = `:${ss} · ${day}`;
    if (extra && extra.textContent !== extraText) extra.textContent = extraText;
  }
  const tip = deckTimer.running || sleepArmed ? t('timerChipTip') : t('clockTitle');
  if (pill.title !== tip) pill.title = tip;
  // The colon breathes on a two-second cycle. As a CSS animation it ran on
  // every display frame forever; flipping one class from this tick lets a
  // short transition do the fade, and nothing is drawn in between.
  document.body.classList.toggle('colon-dim', now.getSeconds() % 2 === 1);
}

// Time cluster in the center panel — three separate instruments that can all
// be visible at once (Rams: each element honest about one function):
//   row 1: big wall clock (NEVER replaced by anything else)
//   row 2: timer chip (ring + countdown, accent) and alarm chip (bell + time)
//   row 3: track time box (♪-prefixed) — playback time, visually distinct
function setHtmlIfChanged(el, key, html) {
  // The clock ticks twice a second forever; re-parsing identical markup keeps
  // the compositor busy for nothing, so only touch the DOM on real changes.
  if (!el || el.dataset.rendered === key) return;
  el.dataset.rendered = key;
  el.innerHTML = html;
}

function renderTimeCluster(now) {
  const big = els.bigClock;
  if (big) {
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    setHtmlIfChanged(big, `clock:${hh}:${mm}`, `<span class="clock-main">${hh}<span class="clock-colon">:</span>${mm}</span>`);
    big.title = t('clockTitle');
  }
  const timerChip = els.timerChip;
  if (timerChip) {
    if (deckTimer.running) {
      const remain = deckTimer.paused ? deckTimer.remainMs : Math.max(0, deckTimer.endsAt - now.getTime());
      timerChip.classList.remove('hidden');
      timerChip.classList.toggle('timer-ending', !deckTimer.paused && remain <= 60000);
      timerChip.classList.toggle('timer-paused', deckTimer.paused);
      setHtmlIfChanged(timerChip, `timer:${formatCountdown(remain)}`, `${timerRingSvg(deckTimer.totalMs > 0 ? remain / deckTimer.totalMs : 0)}<span>${formatCountdown(remain)}</span>`);
      timerChip.title = t('timerChipTip');
    } else if (sleepArmed) {
      timerChip.classList.remove('hidden');
      timerChip.classList.remove('timer-ending', 'timer-paused');
      setHtmlIfChanged(timerChip, `timer:sleep:${lang()}`, `${deckPillIcon('moon')}<span>${escapeHtml(t('sleepLast'))}</span>`);
      timerChip.title = t('sleepArmedMsg');
    } else {
      timerChip.classList.add('hidden');
    }
  }
  const alarmChip = els.alarmChip;
  if (alarmChip) {
    if (alarmPhase === 'afterglow') {
      alarmChip.classList.remove('hidden', 'alarm-preheat-chip');
      alarmChip.classList.add('alarm-afterglow');
      setHtmlIfChanged(alarmChip, `alarm:fired:${afterglowLabel}`, `${deckPillIcon('bell')}<span>${escapeHtml(afterglowLabel || t('alarmLabel'))}</span>`);
      alarmChip.title = t('alarmFiredTip');
    } else if (state.settings.alarmTime) {
      alarmChip.classList.remove('hidden', 'alarm-afterglow');
      alarmChip.classList.toggle('alarm-preheat-chip', alarmPhase === 'preheat');
      setHtmlIfChanged(alarmChip, `alarm:${state.settings.alarmTime}`, `${deckPillIcon('bell')}<span>${escapeHtml(state.settings.alarmTime)}</span>`);
      alarmChip.title = t('alarmChipTip');
    } else {
      alarmChip.classList.add('hidden');
      alarmChip.classList.remove('alarm-afterglow', 'alarm-preheat-chip');
    }
  }
}

function timeCardFlow() {
  if (alarmPhase === 'afterglow' || alarmPhase === 'bloom') { dismissAlarm(); return; }
  let draftMinutes = deckTimer.totalMs > 0 ? Math.round(deckTimer.totalMs / 60000) : 25;
  showModal(t('timeCard'), `
    <div class="settings-form time-form">
      <section class="settings-field time-clock-field">
        <div id="tcBigClock" class="tc-big">--:--</div>
        <div id="tcDate" class="tc-date"></div>
      </section>

      <section class="settings-field">
        <div class="field-copy"><strong>${t('timerLabel')}</strong><span>${t('timerSleepHelp')}</span><span id="tcTimerStatus" class="tc-status"></span></div>
        <div class="tc-presets">
          ${[5, 10, 25, 50].map((n) => `<button class="mini-action tc-preset${n === draftMinutes ? ' active' : ''}" data-min="${n}" type="button">${n}${t('minShort')}</button>`).join('')}
        </div>
        <div class="tc-adjust">
          <button id="tcMinus" class="step-btn" type="button">−1</button>
          <strong id="tcMinutes">${draftMinutes}${t('minShort')}</strong>
          <button id="tcPlus" class="step-btn" type="button">+1</button>
          <button id="tcTimerMain" class="mini-action accent" type="button">${t('timerStart')}</button>
          <button id="tcTimerCancel" class="mini-action" type="button">${t('cancel')}</button>
        </div>
      </section>

      <section class="settings-field">
        <div class="field-copy"><strong>${t('alarmLabel')}</strong><span>${t('alarmSilentHelp')}</span></div>
        <div class="tc-alarm">
          <input id="tcAlarmTime" class="text-input tc-time-input" type="time" value="${escapeAttr(state.settings.alarmTime || '')}" />
          <button id="tcAlarmSet" class="mini-action accent" type="button">${t('alarmSetBtn')}</button>
          <button id="tcAlarmClear" class="mini-action" type="button">${t('alarmClearBtn')}</button>
        </div>
        <span id="tcAlarmStatus" class="tc-status"></span>
      </section>

      <div class="form-actions settings-actions">
        <button id="tcClose" class="primary-action" type="button">${t('close')}</button>
      </div>
    </div>
  `);

  const setDraft = (minutes) => {
    draftMinutes = Math.min(600, Math.max(1, Math.round(minutes)));
    const label = $('#tcMinutes');
    if (label) label.textContent = `${draftMinutes}${t('minShort')}`;
    document.querySelectorAll('.tc-preset').forEach((btn) => btn.classList.toggle('active', Number(btn.dataset.min) === draftMinutes));
  };

  const refreshCard = () => {
    const big = $('#tcBigClock');
    if (!big) return false;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    big.innerHTML = `${hh}<span class="clock-colon">:</span>${mm}<span class="tc-sec">:${String(now.getSeconds()).padStart(2, '0')}</span>`;
    const date = $('#tcDate');
    if (date) date.textContent = now.toLocaleDateString(lang() === 'en' ? 'en-US' : 'ko-KR', { month: 'long', day: 'numeric', weekday: 'long' });
    const status = $('#tcTimerStatus');
    const mainBtn = $('#tcTimerMain');
    if (status && mainBtn) {
      if (deckTimer.running) {
        const remain = deckTimer.paused ? deckTimer.remainMs : Math.max(0, deckTimer.endsAt - now.getTime());
        status.textContent = `${formatCountdown(remain)}${deckTimer.paused ? ` · ${t('timerPause')}` : ''}`;
        mainBtn.textContent = deckTimer.paused ? t('timerResume') : t('timerPause');
      } else if (sleepArmed) {
        status.textContent = t('sleepArmedMsg');
        mainBtn.textContent = t('timerStart');
      } else {
        status.textContent = '';
        mainBtn.textContent = t('timerStart');
      }
    }
    const alarmStatus = $('#tcAlarmStatus');
    if (alarmStatus) alarmStatus.textContent = state.settings.alarmTime ? `${t('alarmLabel')} ${state.settings.alarmTime}` : '';
    return true;
  };

  const cardTick = window.setInterval(() => { if (!refreshCard()) window.clearInterval(cardTick); }, 500);
  refreshCard();

  // Presets start the sleep timer instantly — one click from card-open to
  // running. +/-1 adjusts the LIVE timer when one is running.
  document.querySelectorAll('.tc-preset').forEach((btn) => {
    btn.addEventListener('click', () => {
      const minutes = Number(btn.dataset.min);
      setDraft(minutes);
      startDeckTimer(minutes);
      refreshCard();
    });
  });
  $('#tcMinus')?.addEventListener('click', () => { if (!adjustDeckTimer(-1)) setDraft(draftMinutes - 1); refreshCard(); });
  $('#tcPlus')?.addEventListener('click', () => { if (!adjustDeckTimer(1)) setDraft(draftMinutes + 1); refreshCard(); });
  $('#tcTimerMain')?.addEventListener('click', () => {
    if (!deckTimer.running) startDeckTimer(draftMinutes);
    else if (deckTimer.paused) resumeDeckTimer();
    else pauseDeckTimer();
    refreshCard();
  });
  $('#tcTimerCancel')?.addEventListener('click', () => { cancelDeckTimer(); refreshCard(); });
  const doSetAlarm = () => {
    const value = $('#tcAlarmTime')?.value || '';
    if (!value) return;
    state.settings.alarmTime = value;
    alarmAt = computeAlarmAt(value);
    document.body.classList.remove('alarm-afterglow', 'alarm-bloom');
    alarmPhase = 'idle';
    saveState();
    refreshCard();
    setStatus('ALARM');
    setSubtitle(`${t('alarmLabel')} ${value}`);
  };
  // Picking a time is enough — the change event sets the alarm without an
  // extra click; Enter and the Set button also work.
  $('#tcAlarmTime')?.addEventListener('change', doSetAlarm);
  $('#tcAlarmTime')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') doSetAlarm(); });
  $('#tcAlarmSet')?.addEventListener('click', doSetAlarm);
  $('#tcAlarmClear')?.addEventListener('click', () => {
    state.settings.alarmTime = '';
    alarmAt = 0;
    document.body.classList.remove('alarm-preheat');
    alarmPhase = 'idle';
    saveState();
    refreshCard();
  });
  $('#tcClose')?.addEventListener('click', hideModal);
}

function startClock() {
  alarmAt = state.settings.alarmTime ? computeAlarmAt(state.settings.alarmTime) : 0;
  updateClock();
  if (clockTimer) clearInterval(clockTimer);
  clockTimer = setInterval(updateClock, 500);
}

/* =========================================================================
 * Track browser — searchable, virtualised view of everything on the deck
 * -------------------------------------------------------------------------
 * A deck can hold thousands of tracks, so the list renders only the rows in
 * view (fixed row height + spacer divs) and filters on a normalised index
 * built once per open. Korean initial-consonant queries are supported,
 * e.g. "ㄱㅇㅇ" matches "고양이".
 * ========================================================================= */
const TB_ROW_HEIGHT = 46;
const TB_OVERSCAN = 6;
const CHOSUNG = ['ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
const CHOSUNG_SET = new Set(CHOSUNG);
let trackBrowser = null;

function toChosung(text) {
  let out = '';
  for (const ch of String(text)) {
    const code = ch.charCodeAt(0);
    if (code >= 0xac00 && code <= 0xd7a3) out += CHOSUNG[Math.floor((code - 0xac00) / 588)];
    else out += ch;
  }
  return out;
}

function isChosungQuery(query) {
  return query.length > 0 && [...query].every((ch) => CHOSUNG_SET.has(ch));
}

function normalizeForSearch(text) {
  return String(text || '').toLowerCase().normalize('NFC');
}

function browserItems(scope) {
  const ids = scope === 'library'
    ? state.library.filter((p) => !p.volatile).map((p) => p.id)
    : state.onBoard;
  return buildPoolForIds(ids, { includeBad: true }).map((item, index) => {
    const haystack = normalizeForSearch(item.title + ' ' + item.channel + ' ' + item.playlistName);
    return Object.assign({}, item, { index: index, haystack: haystack, chosung: toChosung(haystack) });
  });
}

function filterBrowserItems(items, rawQuery) {
  const query = normalizeForSearch(rawQuery).trim();
  if (!query) return items;
  const terms = query.split(/\s+/).filter(Boolean);
  return items.filter((item) => terms.every((term) => (
    isChosungQuery(term) ? item.chosung.includes(term) : item.haystack.includes(term)
  )));
}

function highlightMatch(text, rawQuery) {
  const safe = escapeHtml(text);
  const query = normalizeForSearch(rawQuery).trim();
  if (!query) return safe;
  const term = query.split(/\s+/).filter(Boolean)[0];
  if (!term || isChosungQuery(term)) return safe;
  const at = normalizeForSearch(text).indexOf(term);
  if (at < 0) return safe;
  return escapeHtml(text.slice(0, at)) + '<mark>' + escapeHtml(text.slice(at, at + term.length)) + '</mark>' + escapeHtml(text.slice(at + term.length));
}

function trackBrowserFlow() {
  const initialScope = state.onBoard.length ? 'board' : 'library';
  els.modal.classList.add('tb-modal');
  showModal(t('tbTitle'), [
    '<div class="tb-wrap">',
    '  <div class="tb-head">',
    '    <div class="tb-search-box">',
    '      <svg class="tb-search-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-.7.7l.27.28v.79l5 4.99L20.49 19l-4.99-5Zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14Z"/></svg>',
    '      <input id="tbSearch" class="text-input tb-search" type="text" autocomplete="off" spellcheck="false" placeholder="' + escapeAttrText(t('tbPlaceholder')) + '" />',
    '      <button id="tbClear" class="tb-clear hidden" type="button" title="' + escapeAttrText(t('reset')) + '">×</button>',
    '    </div>',
    '    <div class="tb-scopes">',
    '      <button class="mini-action tb-scope" data-scope="board" type="button">' + t('tbScopeBoard') + '</button>',
    '      <button class="mini-action tb-scope" data-scope="library" type="button">' + t('tbScopeLibrary') + '</button>',
    '      <button id="tbGated" class="mini-action tb-gated" type="button">' + t('tbOnlyGated') + '</button>',
    '    </div>',
    '  </div>',
    '  <div id="tbList" class="tb-list" tabindex="0">',
    '    <div id="tbCanvas" class="tb-canvas"><div id="tbRows"></div></div>',
    '  </div>',
    '  <div class="tb-foot"><span id="tbCount" class="tb-count"></span><span class="tb-hint">' + t('tbHint') + '</span></div>',
    '</div>',
  ].join('\n'), { focus: '#tbSearch' });

  const listEl = $('#tbList');
  const rowsEl = $('#tbRows');
  const canvasEl = $('#tbCanvas');
  const searchEl = $('#tbSearch');
  const countEl = $('#tbCount');
  const clearEl = $('#tbClear');

  trackBrowser = { scope: initialScope, query: '', items: [], filtered: [], sel: 0, renderedRange: '', cols: 1 };

  // A docked deck is wide but very short, so the list flows into as many
  // columns as fit (>=330px each). One column in side docks, three or four in
  // a full-width bottom dock — the same virtualisation covers every case.
  const computeCols = () => Math.max(1, Math.min(4, Math.floor((listEl.clientWidth || 360) / 330)));

  const currentKey = () => (currentItem ? itemKey(currentItem) : '');

  const rowHtml = (item, index) => {
    const isCurrent = itemKey(item) === currentKey();
    const dur = item.duration > 0 ? formatTime(item.duration) : '–';
    const meta = [item.playlistName, item.channel].filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).join(' · ');
    const cls = 'tb-row' + (isCurrent ? ' current' : '') + (index === trackBrowser.sel ? ' selected' : '');
    const lead = isCurrent ? '<span class="tb-playing" aria-hidden="true"></span>' : String(index + 1);
    const thumbStyle = item.thumbnail ? ' style="background-image:url(\'' + escapeAttr(item.thumbnail) + '\')"' : '';
    const badge = isGated(item) ? '<span class="tb-badge" title="' + escapeAttrText(t('agBadgeTitle')) + '">' + escapeHtml(t('agBadge')) + '</span>' : '';
    return '<button class="' + cls + '" data-i="' + index + '" type="button">'
      + '<span class="tb-idx">' + lead + '</span>'
      + '<span class="tb-thumb"' + thumbStyle + '></span>'
      + '<span class="tb-main"><span class="tb-title">' + highlightMatch(item.title || item.videoId, trackBrowser.query) + '</span>'
      + '<span class="tb-meta">' + highlightMatch(meta, trackBrowser.query) + '</span></span>'
      + badge + '<span class="tb-dur">' + dur + '</span></button>';
  };

  // The scrollable height lives on a canvas sized from the item count alone,
  // and the visible window is positioned absolutely inside it. Swapping rows
  // therefore never changes scrollHeight, so the browser cannot 'help' by
  // re-anchoring the scroll position - that feedback loop is what made the
  // list bolt to the bottom after a few wheel ticks.
  const paint = (force) => {
    // A queued frame or a resize notification can arrive after the modal is
    // gone, at which point there is nothing left to paint.
    if (!trackBrowser) return;
    const total = trackBrowser.filtered.length;
    const cols = computeCols();
    if (cols !== trackBrowser.cols) { trackBrowser.cols = cols; force = true; }
    rowsEl.style.gridTemplateColumns = 'repeat(' + cols + ', minmax(0, 1fr))';
    const gridRows = Math.ceil(total / cols);
    const canvasHeight = gridRows * TB_ROW_HEIGHT;
    if (canvasEl.dataset.height !== String(canvasHeight)) {
      canvasEl.dataset.height = String(canvasHeight);
      canvasEl.style.height = canvasHeight + 'px';
    }
    const viewport = listEl.clientHeight || 240;
    const firstRow = Math.max(0, Math.floor(listEl.scrollTop / TB_ROW_HEIGHT) - TB_OVERSCAN);
    const lastRow = Math.min(gridRows, firstRow + Math.ceil(viewport / TB_ROW_HEIGHT) + TB_OVERSCAN * 2);
    const first = firstRow * cols;
    const last = Math.min(total, lastRow * cols);
    const rangeKey = [first, last, total, cols, trackBrowser.sel, currentKey()].join(':');
    if (!force && rangeKey === trackBrowser.renderedRange) return;
    trackBrowser.renderedRange = rangeKey;
    rowsEl.style.transform = 'translateY(' + (firstRow * TB_ROW_HEIGHT) + 'px)';
    rowsEl.innerHTML = total === 0
      ? '<div class="tb-empty">' + escapeHtml(trackBrowser.items.length ? t('tbNoMatch') : t('tbEmptyScope')) + '</div>'
      : trackBrowser.filtered.slice(first, last).map((item, i) => rowHtml(item, first + i)).join('');
    countEl.textContent = total.toLocaleString() + ' ' + t('tbTracks');
  };

  // Coalesce scroll bursts into one repaint per frame.
  let paintFrame = 0;
  const paintSoon = () => {
    if (paintFrame || !trackBrowser) return;
    paintFrame = window.requestAnimationFrame(() => { paintFrame = 0; paint(false); });
  };
  if (trackBrowser) {
    trackBrowser.cancelFrame = () => { if (paintFrame) { cancelAnimationFrame(paintFrame); paintFrame = 0; } };
  }

  const applyFilter = (keepScroll) => {
    trackBrowser.filtered = filterBrowserItems(trackBrowser.items, trackBrowser.query);
    if (trackBrowser.gatedOnly) trackBrowser.filtered = trackBrowser.filtered.filter((x) => isGated(x));
    trackBrowser.sel = Math.min(trackBrowser.sel, Math.max(0, trackBrowser.filtered.length - 1));
    if (!keepScroll) listEl.scrollTop = 0;
    clearEl.classList.toggle('hidden', !trackBrowser.query);
    paint(true);
  };

  document.querySelector('#tbGated')?.addEventListener('click', () => {
    trackBrowser.gatedOnly = !trackBrowser.gatedOnly;
    document.querySelector('#tbGated')?.classList.toggle('active', trackBrowser.gatedOnly);
    trackBrowser.sel = 0;
    applyFilter(false);
  });

  const setScope = (scope) => {
    trackBrowser.scope = scope;
    trackBrowser.items = browserItems(scope);
    trackBrowser.sel = 0;
    document.querySelectorAll('.tb-scope').forEach((btn) => btn.classList.toggle('active', btn.dataset.scope === scope));
    applyFilter(false);
  };

  const revealSelection = () => {
    const top = Math.floor(trackBrowser.sel / trackBrowser.cols) * TB_ROW_HEIGHT;
    const bottom = top + TB_ROW_HEIGHT;
    if (top < listEl.scrollTop) listEl.scrollTop = top;
    else if (bottom > listEl.scrollTop + listEl.clientHeight) listEl.scrollTop = bottom - listEl.clientHeight;
  };

  const moveSelection = (delta) => {
    if (!trackBrowser.filtered.length) return;
    trackBrowser.sel = Math.max(0, Math.min(trackBrowser.filtered.length - 1, trackBrowser.sel + delta));
    revealSelection();
    paint(true);
  };

  const playIndex = (index) => {
    const item = trackBrowser.filtered[index];
    if (!item) return;
    trackBrowser.sel = index;
    playTrackFromBrowser(item);
    paint(true);
  };

  let filterTimer = null;
  if (searchEl) {
    searchEl.addEventListener('input', () => {
      trackBrowser.query = searchEl.value;
      clearTimeout(filterTimer);
      filterTimer = window.setTimeout(() => applyFilter(false), 70);
    });
  }
  if (clearEl) {
    clearEl.addEventListener('click', () => {
      searchEl.value = '';
      trackBrowser.query = '';
      applyFilter(false);
      searchEl.focus();
    });
  }
  document.querySelectorAll('.tb-scope').forEach((btn) => {
    btn.addEventListener('click', () => setScope(btn.dataset.scope));
  });
  if (listEl) listEl.addEventListener('scroll', paintSoon, { passive: true });
  if (rowsEl) {
    rowsEl.addEventListener('click', (e) => {
      const row = e.target.closest ? e.target.closest('.tb-row') : null;
      if (row) playIndex(Number(row.dataset.i));
    });
  }
  const onKeydown = (e) => {
    const cols = trackBrowser.cols || 1;
    if (e.key === 'ArrowDown') { e.preventDefault(); moveSelection(cols); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); moveSelection(-cols); }
    else if (e.key === 'ArrowRight' && cols > 1) { e.preventDefault(); moveSelection(1); }
    else if (e.key === 'ArrowLeft' && cols > 1) { e.preventDefault(); moveSelection(-1); }
    else if (e.key === 'PageDown') { e.preventDefault(); moveSelection(cols * 4); }
    else if (e.key === 'PageUp') { e.preventDefault(); moveSelection(-cols * 4); }
    else if (e.key === 'Home') { e.preventDefault(); moveSelection(-trackBrowser.filtered.length); }
    else if (e.key === 'End') { e.preventDefault(); moveSelection(trackBrowser.filtered.length); }
    else if (e.key === 'Enter') { e.preventDefault(); playIndex(trackBrowser.sel); }
    else if (e.key === 'Escape') { e.preventDefault(); hideModal(); }
  };
  if (searchEl) searchEl.addEventListener('keydown', onKeydown);
  if (listEl) listEl.addEventListener('keydown', onKeydown);

  if (window.ResizeObserver && listEl) {
    const ro = new ResizeObserver(() => { if (trackBrowser) paint(true); });
    ro.observe(listEl);
    const cancel = trackBrowser.cancelFrame;
    trackBrowser.dispose = () => { ro.disconnect(); if (cancel) cancel(); };
  }

  setScope(initialScope);
  window.setTimeout(() => paint(true), 60);
}

// Playing straight from the browser keeps the queue coherent: sequential mode
// continues from the picked track and the shuffle bag stops repeating it.
// A track the user picked out by hand overrides the standing skip policy -
// but only that exact track, and only once. A time window would also catch
// whatever the deck auto-advanced to moments later.
let explicitPlayKey = '';
function markExplicitPlay(item) { explicitPlayKey = item ? itemKey(item) : ''; }
function consumeExplicitPlay(item) {
  if (!item || !explicitPlayKey || itemKey(item) !== explicitPlayKey) return false;
  explicitPlayKey = '';
  return true;
}

function playTrackFromBrowser(item) {
  markExplicitPlay(item);
  if (!ready) { setStatus('WAIT'); return; }
  const pool = buildActivePool();
  const key = itemKey(item);
  const idx = pool.findIndex((poolItem) => itemKey(poolItem) === key);
  if (idx >= 0) sequentialIndex = idx;
  else if (pool.length) window.setTimeout(() => setSubtitle(t('tbOffBoard')), 1400);
  queueBag = queueBag.filter((queued) => itemKey(queued) !== key);
  if (currentItem && itemKey(currentItem) !== key) pushHistory(currentItem);
  playItem(item);
}

/* =========================================================================
 * Google account + in-deck YouTube playback
 * -------------------------------------------------------------------------
 * Age-restricted tracks cannot play in a third-party iframe at all - YouTube
 * blocks that regardless of who is signed in. The deck therefore plays those
 * tracks on youtube.com itself, in a view pinned over the preview panel, using
 * the account the user signed into. Everything else (queue, controls, themes)
 * stays as it was, and the deck takes over again when the track ends.
 * ========================================================================= */
// Videos that showed YouTube's age gate. Those need a real signed-in browser
// session, which only the user's own browser has, so they go straight there
// next time instead of failing in the deck view first.
function gatedSet() {
  if (!Array.isArray(state.settings.gatedIds)) state.settings.gatedIds = [];
  return new Set(state.settings.gatedIds);
}

// A refusal from the watch page is not automatically an age gate. Region locks,
// deleted videos, "sign in to confirm you're not a bot" and YouTube objecting to
// the ad filter all come back through the same channel, and none of them is a
// property of the track worth remembering forever - recording one would quietly
// retire a playable song from the deck for good.
const AGE_GATE_REASON = /(연령|성인\s*인증|sign in to confirm your age|age[-\s]?restricted|inappropriate for some users)/i;

function isAgeGateReason(reason) {
  return AGE_GATE_REASON.test(String(reason || ''));
}

function markGated(videoId) {
  if (!videoId) return;
  const list = Array.isArray(state.settings.gatedIds) ? state.settings.gatedIds : [];
  if (list.includes(videoId)) return;
  list.push(videoId);
  state.settings.gatedIds = list.slice(-400);
  saveState();
}

function isGated(item) {
  return Boolean(item && item.videoId && gatedSet().has(item.videoId));
}

// Age-restricted playback happens in the user's own browser, where they are
// already signed in and verified. The deck holds still rather than talking
// over it, and picks up again on the next command.
// Age-restricted tracks have exactly two honest destinations: the user's own
// signed-in browser, or the skip list. Returns false when the track was skipped.
function handleGatedTrack(item) {
  if (!item) return false;
  if (state.settings.gatedPolicy === 'skip' && !consumeExplicitPlay(item)) {
    markGated(item.videoId);
    setStatus('SKIP 18+');
    setSubtitle(t('ytRestrictedSkip'));
    handlePlaybackErrorSkip();
    return false;
  }
  playInBrowser(item);
  return true;
}

function playInBrowser(item) {
  if (!item || !item.videoId) return;
  markGated(item.videoId);
  stopYouTubeMode();
  try { player?.stopVideo?.(); } catch {}
  document.body.classList.add('browser-mode');
  updatePlayButtonLabel(false);
  setStatus('BROWSER');
  setSubtitle(t('ytOpenedBrowser'), { sticky: true });
  window.deckAPI?.openExternalVideo?.(item.videoId);
}

function leaveBrowserMode() {
  document.body.classList.remove('browser-mode');
}
let ytMode = null;
let ytBoundsTimer = null;

function restrictedSet() {
  if (!Array.isArray(state.settings.restrictedIds)) state.settings.restrictedIds = [];
  return new Set(state.settings.restrictedIds);
}

function markRestricted(videoId) {
  if (!videoId) return;
  const list = Array.isArray(state.settings.restrictedIds) ? state.settings.restrictedIds : [];
  if (list.includes(videoId)) return;
  list.push(videoId);
  state.settings.restrictedIds = list.slice(-400);
  saveState();
}

let ytNoticeRetriedId = null;
let ytCrashRetriedId = null;
function isRestricted(item) {
  return Boolean(item && item.videoId && restrictedSet().has(item.videoId));
}

/* ------------------------------------------------ Playlist import (no login) */
function accountFlow() {
  const savedChannel = state.settings.channelUrl || '';
  const gatedPolicy = state.settings.gatedPolicy === 'skip' ? 'skip' : 'browser';
  const gatedCount = (state.settings.gatedIds || []).length;
  const adOn = state.settings.blockAds !== false;
  showModal(t('ytMyPlaylists'), [
    '<div class="settings-form account-form">',
    // The default path: no account, no setup, just a channel address.
    '  <section class="settings-field">',
    '    <div class="field-copy"><strong>' + escapeHtml(t('chTitle')) + '</strong><span>' + escapeHtml(t('chHelp')) + '</span></div>',
    '    <input id="chInput" class="text-input" placeholder="' + escapeAttrText(t('chPlaceholder')) + '" autocomplete="off" spellcheck="false" value="' + escapeAttrText(savedChannel) + '" />',
    '    <div class="account-actions">',
    '      <button id="chLoad" class="file-pick-btn" type="button">' + escapeHtml(t('chLoad')) + '</button>',
    '      <button id="chWhere" class="mini-action" type="button">' + escapeHtml(t('chWhere')) + '</button>',
    '    </div>',
    '    <span id="chWhereText" class="tc-status hidden">' + escapeHtml(t('chWhereSteps')) + '</span>',
    '    <span id="chMsg" class="tc-status"></span>',
    '  </section>',
    // Age-restricted tracks cannot play in any in-app player, so the only
    // real choice is where they go instead. Make that choice explicit.
    '  <section class="settings-field">',
    '    <div class="field-copy"><strong>' + escapeHtml(t('agTitle')) + '</strong><span>' + escapeHtml(t('agHelp')) + '</span></div>',
    '    <div class="ag-choice">',
    '      <button id="agBrowser" class="mini-action' + (gatedPolicy === 'skip' ? '' : ' on') + '" type="button">' + escapeHtml(t('agBrowser')) + '</button>',
    '      <button id="agSkip" class="mini-action' + (gatedPolicy === 'skip' ? ' on' : '') + '" type="button">' + escapeHtml(t('agSkip')) + '</button>',
    '    </div>',
    '    <span class="tc-status">' + escapeHtml(t('agKnown')) + ': ' + gatedCount + ' ' + escapeHtml(t('agUnit')) + '</span>',
    gatedCount ? '    <div class="account-actions"><button id="agReset" class="mini-action" type="button">' + escapeHtml(t('agReset')) + '</button></div>' : '',
    '  </section>',
    '  <section class="settings-field">',
    '    <div class="field-copy"><strong>' + escapeHtml(t('adTitle')) + '</strong><span>' + escapeHtml(t('adHelp')) + '</span></div>',
    '    <div class="ag-choice">',
    '      <button id="adOn" class="mini-action' + (adOn ? ' on' : '') + '" type="button">' + escapeHtml(t('adOn')) + '</button>',
    '      <button id="adOff" class="mini-action' + (adOn ? '' : ' on') + '" type="button">' + escapeHtml(t('adOff')) + '</button>',
    '    </div>',
    '    <span id="adStats" class="tc-status"></span>',
    '  </section>',
    '  <div class="form-actions settings-actions">',
    '    <button id="agClose" class="primary-action" type="button">' + escapeHtml(t('close')) + '</button>',
    '  </div>',
    '</div>',
  ].join('\n'), { focus: '#chInput' });

  const chMsg = (text) => { const el = document.querySelector('#chMsg'); if (el) el.textContent = text || ''; };

  const setGatedPolicy = (value) => {
    state.settings.gatedPolicy = value;
    saveState();
    document.querySelector('#agBrowser')?.classList.toggle('on', value !== 'skip');
    document.querySelector('#agSkip')?.classList.toggle('on', value === 'skip');
  };
  // Counters come from the main process, which is where both levers live.
  const paintAdStats = (stats) => {
    const el = document.querySelector('#adStats');
    if (!el || !stats) return;
    const unit = t('adUnit') ? ' ' + t('adUnit') : '';
    el.textContent = t('adBlocked') + ': ' + (stats.blocked || 0) + unit
      + '  ·  ' + t('adSkipped') + ': ' + (stats.skipped || 0) + unit;
  };
  const setAdHandling = async (enabled) => {
    state.settings.blockAds = enabled;
    saveState();
    document.querySelector('#adOn')?.classList.toggle('on', enabled);
    document.querySelector('#adOff')?.classList.toggle('on', !enabled);
    try { paintAdStats(await window.deckAPI?.ytSetAdHandling?.(enabled)); } catch {}
  };
  document.querySelector('#adOn')?.addEventListener('click', () => { setAdHandling(true); });
  document.querySelector('#adOff')?.addEventListener('click', () => { setAdHandling(false); });
  (async () => { try { paintAdStats(await window.deckAPI?.ytAdStats?.()); } catch {} })();

  document.querySelector('#agBrowser')?.addEventListener('click', () => setGatedPolicy('browser'));
  document.querySelector('#agSkip')?.addEventListener('click', () => setGatedPolicy('skip'));
  document.querySelector('#agReset')?.addEventListener('click', () => {
    state.settings.gatedIds = [];
    saveState();
    accountFlow();
  });
  document.querySelector('#chWhere')?.addEventListener('click', () => {
    document.querySelector('#chWhereText')?.classList.toggle('hidden');
  });
  const loadChannel = async () => {
    const value = document.querySelector('#chInput')?.value.trim();
    if (!value) { chMsg(t('chNeedInput')); return; }
    const button = document.querySelector('#chLoad');
    if (button) { button.disabled = true; button.textContent = t('chLoading'); }
    chMsg(t('chLoading'));
    try {
      const result = await window.deckAPI?.channelPlaylists?.(value);
      state.settings.channelUrl = value;
      saveState();
      if (!result || !result.playlists?.length) { chMsg(t('chNone')); if (button) { button.disabled = false; button.textContent = t('chLoad'); } return; }
      myPlaylistsFlow({ playlists: result.playlists, source: 'channel', channelName: result.channelName });
    } catch (err) {
      chMsg(/not-a-channel/.test(err.message || '') ? t('chNotChannel') : t('chFailed') + ': ' + (err.message || err));
      if (button) { button.disabled = false; button.textContent = t('chLoad'); }
    }
  };
  document.querySelector('#chLoad')?.addEventListener('click', loadChannel);
  document.querySelector('#chInput')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') loadChannel(); });

  document.querySelector('#agClose')?.addEventListener('click', hideModal);
}
function updateAccountButton() {
  if (!els.accountBtn) return;
  els.accountBtn.title = t('ytMyPlaylists');
  els.accountBtn.innerHTML = '<svg class="control-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.2h16v2.2H4V6.2Zm0 4.7h16v2.2H4v-2.2Zm0 4.7h16v2.2H4v-2.2Z"/></svg>';
}

// Where a remote playlist stands against the library: already linked by id,
// a name-only collision with an unrelated chip, or genuinely new.
function classifyRemotePlaylist(remote) {
  const byId = state.library.find((p) => p.playlistId === remote.playlistId);
  if (byId) return { state: 'linked', chip: byId };
  const name = String(remote.title || '').trim().toLowerCase();
  const byName = state.library.find((p) => !p.volatile && String(p.name || '').trim().toLowerCase() === name);
  if (byName) return { state: 'overlap', chip: byName };
  return { state: 'new', chip: null };
}
function simpleModal(title, headline, detail) {
  showModal(title, '<div class="settings-form"><section class="settings-field"><div class="field-copy"><strong>'
    + escapeHtml(headline) + '</strong>' + (detail ? '<span>' + escapeHtml(detail) + '</span>' : '') + '</div></section></div>');
}

// `preloaded` lets the picker be driven with an already-fetched result (used
// by retries and by tests, since the bridged API object is frozen).
async function myPlaylistsFlow(preloaded = null) {
  simpleModal(t('ytMyPlaylists'), t('ytLoadingPlaylists'));
  let result = preloaded;
  try {
    if (!result) { simpleModal(t('ytMyPlaylists'), t('ytNoPlaylists')); return; }
  } catch (err) {
    simpleModal(t('ytMyPlaylists'), t('ytNoPlaylists'), err.message || String(err));
    return;
  }
  const playlists = (result && result.playlists) || [];
  if (!playlists.length) {
    simpleModal(t('ytMyPlaylists'), t('ytNoPlaylists'));
    return;
  }

  const rows = playlists.map((remote) => {
    const info = classifyRemotePlaylist(remote);
    const label = info.state === 'linked' ? t('ytStateLinked') : info.state === 'overlap' ? t('ytStateOverlap') : t('ytStateNew');
    const detail = info.chip
      ? escapeHtml(info.chip.name) + ' - ' + (info.chip.tracks || []).length + ' ' + escapeHtml(t('ytTracks'))
      : (remote.count || 0) + ' ' + escapeHtml(t('ytTracks'));
    const thumb = remote.thumbnail ? ' style="background-image:url(\'' + escapeAttr(remote.thumbnail) + '\')"' : '';
    return '<label class="yp-row" data-state="' + info.state + '">'
      + '<input type="checkbox" class="yp-check" data-id="' + escapeAttr(remote.playlistId) + '" checked />'
      + '<span class="yp-thumb"' + thumb + '></span>'
      + '<span class="yp-main"><span class="yp-title">' + escapeHtml(remote.title || remote.playlistId) + '</span>'
      + '<span class="yp-meta">' + detail + '</span></span>'
      + '<span class="yp-state yp-' + info.state + '">' + escapeHtml(label) + '</span>'
      + '</label>';
  }).join('');

  showModal(t('ytMyPlaylists'), [
    '<div class="settings-form yp-form">',
    '  <section class="settings-field yp-head">',
    '    <div class="field-copy"><strong>' + playlists.length + ' ' + escapeHtml(t('ytMyPlaylists')) + (preloaded && preloaded.channelName ? ' · ' + escapeHtml(preloaded.channelName) : '') + '</strong><span>' + escapeHtml(t('ytPickHelp')) + '</span></div>',
    '    <div class="yp-bulk"><button id="ypAll" class="mini-action" type="button">' + escapeHtml(t('ytSelectAll')) + '</button><button id="ypNone" class="mini-action" type="button">' + escapeHtml(t('ytSelectNone')) + '</button></div>',
    '  </section>',
    '  <section class="settings-field yp-list-field"><div class="yp-list">' + rows + '</div></section>',
    '  <div class="form-actions settings-actions">',
    '    <button id="ypImport" class="primary-action" type="button">' + escapeHtml(t('ytImportSelected')) + '</button>',
    '    <button id="ypClose" class="ghost-action" type="button">' + escapeHtml(t('close')) + '</button>',
    '  </div>',
    '</div>',
  ].join('\n'));

  document.querySelector('#ypAll')?.addEventListener('click', () => document.querySelectorAll('.yp-check').forEach((c) => { c.checked = true; }));
  document.querySelector('#ypNone')?.addEventListener('click', () => document.querySelectorAll('.yp-check').forEach((c) => { c.checked = false; }));
  document.querySelector('#ypClose')?.addEventListener('click', hideModal);
  document.querySelector('#ypImport')?.addEventListener('click', async () => {
    const chosen = [...document.querySelectorAll('.yp-check')].filter((c) => c.checked).map((c) => c.dataset.id);
    if (!chosen.length) { hideModal(); return; }
    const button = document.querySelector('#ypImport');
    if (button) { button.disabled = true; button.textContent = t('ytImportBusy'); }
    let added = 0;
    let refreshed = 0;
    let failed = 0;
    for (const playlistId of chosen) {
      const remote = playlists.find((p) => p.playlistId === playlistId);
      if (!remote) continue;
      const info = classifyRemotePlaylist(remote);
      let chip = info.state === 'linked' ? info.chip : null;
      if (!chip) {
        // A name collision must never overwrite an unrelated chip, so the
        // account copy is added under a distinct name instead.
        const name = info.state === 'overlap' ? (remote.title || playlistId) + ' (YouTube)' : (remote.title || playlistId);
        chip = {
          id: uid('pl'),
          name,
          url: 'https://www.youtube.com/playlist?list=' + playlistId,
          type: 'playlist',
          playlistId,
          videoId: null,
          thumb: remote.thumbnail || '',
          tracks: [],
          sourceTracks: [],
          manualTracks: [],
          fromChannel: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        state.library.push(chip);
        bumpDataVersion();
        added += 1;
      } else {
        refreshed += 1;
      }
      setSubtitle(t('ytImportBusy') + ' ' + (remote.title || playlistId));
      await importPlaylistTracksNoKey(chip.id, { silentFail: true });
      if (!(getPlaylist(chip.id)?.tracks || []).length) failed += 1;
    }
    render();
    hideModal();
    setStatus('READY');
    setSubtitle(t('ytImportDone') + ' - +' + added + ' / ' + refreshed + ' refreshed' + (failed ? ' / ' + failed + ' empty' : ''));
  });
}

/* ---------------------------------------------------------------- playback */

// Rect of the preview panel in window coordinates, which is where the YouTube
// view is pinned so the deck's own chrome stays visible around it.
function previewRect() {
  const el = els.previewPanel;
  if (!el) return null;
  const r = el.getBoundingClientRect();
  if (r.width < 40 || r.height < 30) return null;
  // Match the embedded iframe's own box, not the panel's: the iframe sits
  // inside the panel border and is clipped by its rounding, so using the panel
  // rect made the in-deck view a visibly larger, harder-edged rectangle. A
  // native surface cannot inherit CSS clipping, so the radius travels with it.
  const host = els.player || document.querySelector('#player');
  const hostRect = host ? host.getBoundingClientRect() : null;
  const box = hostRect && hostRect.width > 40 && hostRect.height > 30 ? hostRect : r;
  const panelRadius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
  const border = parseFloat(getComputedStyle(el).borderTopWidth) || 0;
  return {
    x: Math.round(box.left),
    y: Math.round(box.top),
    width: Math.round(box.width),
    height: Math.round(box.height),
    radius: Math.max(0, Math.round(panelRadius - border)),
  };
}

function pushYtBounds() {
  if (!ytMode) return;
  // A null rect is information, not a reason to stay quiet: the narrow and mini
  // layouts drop the preview panel, and the native view has to go with it or it
  // keeps painting over whatever took its place.
  window.deckAPI?.ytSetBounds?.(previewRect());
}

function scheduleYtBounds() {
  if (!ytMode || document.body.classList.contains('chip-mode')) return;
  clearTimeout(ytBoundsTimer);
  ytBoundsTimer = window.setTimeout(pushYtBounds, 60);
}

// One in-deck view handles every track that cannot use the embedded player.
function ytSendCommand(command, value) {
  window.deckAPI?.ytCommand?.(command, value);
}

// A generation counter lets a newer start supersede an older one, so a slow
// start never tears down the view a faster one already owns.
let ytStartSeq = 0;
async function startYouTubeMode(item) {
  if (!item || !item.videoId) return false;
  const seq = ++ytStartSeq;
  ytMode = { videoId: item.videoId, item, startedAt: Date.now(), ready: false };
  document.body.classList.add('yt-mode');
  els.previewFallback.classList.add('hidden');
  if (els.ytPoster) {
    // Scraped thumbnails are not guaranteed to be quote-free, and one stray
    // quote here would break the whole declaration.
    const art = String(item.thumbnail || thumbnailForVideo(item.videoId) || '');
    const safeArt = art.replace(/["'\\()\s]/g, encodeURIComponent);
    els.ytPoster.style.backgroundImage = safeArt ? `url("${safeArt}")` : 'none';
  }
  try { player?.stopVideo?.(); } catch {}
  setStatus('YT');
  setSubtitle(t('ytRestrictedBadge'), { sticky: true });
  // Give the layout one frame so the panel rect is final before the view lands.
  // A minimized or hidden deck never paints, so requestAnimationFrame can wait
  // indefinitely - which used to leave the track stuck on "YT" forever with no
  // audio. Whichever comes first wins; the bounds are re-pushed on restore.
  await new Promise((resolve) => {
    let settled = false;
    const settle = () => { if (!settled) { settled = true; resolve(); } };
    window.requestAnimationFrame(settle);
    window.setTimeout(settle, 120);
  });
  pushYtBounds();
  const res = await window.deckAPI?.ytPlay?.(item.videoId);
  // A newer playback started while we waited: it owns the view now, so bow out
  // without touching anything.
  if (seq !== ytStartSeq) return false;
  if (!res || !res.ok) {
    stopYouTubeMode();
    return false;
  }
  // Superseded by a skip to another track: tear down whatever we started.
  if (!currentItem || itemKey(currentItem) !== itemKey(item)) {
    stopYouTubeMode();
    window.deckAPI?.ytStop?.();
    return false;
  }
  // A fresh view starts at YouTube's own defaults, so hand it the deck's
  // current settings. Missing the rate here meant a 1.5x session silently
  // dropped to 1x the moment an embed-blocked track came up.
  //
  // Immediately, not on a timer: the view used to spend its first ~1.8 seconds
  // audible at YouTube's level, which on a quiet deck setting is a burst.
  ytSendCommand('volume', state.playback.volume);
  ytSendCommand('rate', clampSpeed(state.playback.playbackRate || 1));
  // Lets the view tell an ad from the track by length, so a marker that sticks
  // cannot run the song itself forward at speed.
  ytSendCommand('trackseconds', Number(item && item.duration) || 0);
  // Repeated once the page has settled, in case the first pair landed before
  // the bridge was installed.
  window.setTimeout(() => {
    if (!ytMode || !currentItem || itemKey(currentItem) !== itemKey(item)) return;
    ytSendCommand('volume', state.playback.volume);
    ytSendCommand('rate', clampSpeed(state.playback.playbackRate || 1));
  }, 1800);
  // Nothing has been heard back from the view by now: no media element, or a
  // page that never got as far as building a player. ready flips on the first
  // report of any kind, including during an ad, so reaching here means the view
  // is genuinely stuck - and the deck used to sit on the track forever.
  window.setTimeout(() => {
    if (!ytMode || ytMode.item !== item || ytMode.ready) return;
    if (!currentItem || itemKey(currentItem) !== itemKey(item)) return;
    stopYouTubeMode();
    setStatus('SKIP');
    setSubtitle(t('ytStalledSkip'));
    handlePlaybackErrorSkip();
  }, 20000);
  return true;
}

function stopYouTubeMode() {
  if (!ytMode) return;
  ytMode = null;
  els.progressWrap?.classList.remove('ad-locked');
  document.body.classList.remove('yt-mode');
  if (els.ytPoster) els.ytPoster.style.backgroundImage = 'none';
  clearTimeout(ytBoundsTimer);
  window.deckAPI?.ytStop?.();
}

function handleYtEvent(payload) {
  if (!ytMode || !payload) return;
  // Reports are stamped with the video they are about. The page of the track
  // that just finished can still be talking while the next one loads - a
  // second "ended" for it used to be taken as the new track ending, and the
  // deck skipped a song whenever two in-deck tracks played back to back.
  if (payload.videoId && payload.videoId !== ytMode.videoId) return;
  if (payload.type === 'crashed') {
    // the view is gone; once per track, put the same track back up
    const lost = ytMode.item;
    stopYouTubeMode();
    if (lost && ytCrashRetriedId !== lost.videoId) {
      ytCrashRetriedId = lost.videoId;
      setSubtitle(t('recoveredNotice'), { duration: 6000 });
      playItem(lost);
      return;
    }
    setStatus('SKIP');
    handlePlaybackErrorSkip();
    return;
  }
  if (payload.type === 'blocked') {
    const blockedItem = ytMode.item;
    stopYouTubeMode();
    // Only an actual age gate is a permanent verdict; handleGatedTrack records
    // it. Everything else just fails this attempt.
    if (isAgeGateReason(payload.reason)) {
      handleGatedTrack(blockedItem);
      return;
    }
    setStatus('SKIP');
    setSubtitle(t('ytBlockedSkip'));
    handlePlaybackErrorSkip();
    return;
  }
  if (payload.type === 'progress') {
    if (ytMode.blocked) { ytMode.blocked = false; setSubtitle(t('ytRestrictedBadge'), { sticky: true }); }
    ytMode.ready = true;
    ytMode.ad = !!payload.ad;
    // YouTube's ad-blocker notice is hidden along with the rest of the site's
    // dialogs, so say it here - once per track. When YouTube also holds the
    // player at the start, the track used to sit at 0:00 for good; after a few
    // seconds of that (and only if the listener did not pause it) move on.
    if (payload.adNotice) {
      if (!ytMode.adNoticeShown) {
        ytMode.adNoticeShown = true;
        setSubtitle(t('ytAdNotice'), { duration: 9000 });
      }
      const held = payload.paused && !payload.ad && !ytMode.userPaused && (Number(payload.time) || 0) < 1;
      ytMode.heldReports = held ? (ytMode.heldReports || 0) + 1 : 0;
      if (ytMode.heldReports >= 8) {
        // The first time, load the same track again: by now the view has
        // dropped to plain-speed ads, and that normally clears the hold.
        const heldItem = ytMode.item;
        if (heldItem && ytNoticeRetriedId !== heldItem.videoId) {
          ytNoticeRetriedId = heldItem.videoId;
          window.deckAPI?.note?.('Held at 0:00 under the ad-block notice; loading the track again', { video: heldItem.videoId });
          stopYouTubeMode();
          window.deckAPI?.ytStop?.();
          playItem(heldItem);
          return;
        }
        stopYouTubeMode();
        setStatus('SKIP');
        window.deckAPI?.note?.('Still held after the retry; skipped', { video: ytMode.item?.videoId });
        setSubtitle(t('ytAdNoticeSkip'), { duration: 9000 });
        handlePlaybackErrorSkip();
        return;
      }
    }
    els.progressWrap?.classList.toggle('ad-locked', !!payload.ad);
    updatePlayButtonLabel(!payload.paused);
    if (payload.ad) {
      // An ad is its own video element; showing its clock on the deck's bar
      // would look like the song jumped. Freeze the bar and say so - but a
      // paused deck still has to read as paused. Freezing matters now that the
      // bar glides between reports: without this it would drift through the ad.
      smoothProgress.playing = false;
      smoothProgress.lastFrameAt = performance.now();
      setStatus(payload.paused ? 'PAUSE' : 'AD');
      return;
    }
    // YouTube resets playbackRate on its own (new load, after an ad), so keep
    // nudging it back to whatever the deck is set to instead of setting it once.
    const wantRate = clampSpeed(state.playback.playbackRate || 1);
    if (Number.isFinite(payload.rate) && Math.abs(payload.rate - wantRate) > 0.01) ytSendCommand('rate', wantRate);
    const duration = Number(payload.duration) || 0;
    const time = Number(payload.time) || 0;
    if (duration > 0 && !isScrubbingProgress) {
      // Ease onto each report instead of snapping to it. The bar is being
      // interpolated by rAF between these 500ms updates, so assigning the raw
      // value yanked it backwards twice a second - that was the judder.
      const now = performance.now();
      const predicted = visualProgressAt(now);
      const diff = time - predicted;
      const snap = payload.paused || Math.abs(diff) > 2.25;
      smoothProgress.duration = duration;
      const wasPlaying = smoothProgress.playing;
      smoothProgress.playing = !payload.paused;
      if (smoothProgress.playing && !wasPlaying) kickProgressFrame();
      smoothProgress.rate = clampSpeed(state.playback.playbackRate || 1);
      smoothProgress.lastFrameAt = now;
      if (snap) {
        smoothProgress.time = time;
        smoothProgress.correction = 0;
        smoothProgress.correctionUntil = 0;
      } else {
        smoothProgress.time = predicted;
        smoothProgress.correction = diff / 0.5;
        smoothProgress.correctionUntil = now + 500;
      }
      lastProgressSample = { time, duration, sampledAt: now, state: payload.paused ? 2 : 1 };
      paintProgress(smoothProgress.time, duration);
    }
    setStatus(payload.paused ? 'PAUSE' : 'YT');
    return;
  }
  if (payload.type === 'ended') {
    const finished = ytMode.item;
    stopYouTubeMode();
    if (onboardDirty) commitOnBoardChanges('ended');
    if (sleepArmed) { finishSleep(); return; }
    if (currentItem && finished && itemKey(currentItem) !== itemKey(finished)) return;
    playNext(false, { auto: true });
  }
}

function wireEvents() {
  els.addBtn.addEventListener('click', addPlaylistFlow);
  els.apiBtn.addEventListener('click', apiKeyFlow);
  els.themeBtn?.addEventListener('click', themeGalleryFlow);
  els.themeBtn?.addEventListener('contextmenu', (e) => { e.preventDefault(); customThemeFlow(); });
  els.searchBtn?.addEventListener('click', trackBrowserFlow);
  els.accountBtn?.addEventListener('click', accountFlow);

  window.deckAPI?.onYtEvent?.(handleYtEvent);
  window.addEventListener('keydown', (e) => {
    // Ctrl/Cmd+F (and plain F3) open the track browser from anywhere.
    const inField = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '');
    if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') || e.key === 'F3') {
      e.preventDefault();
      if (els.modal.classList.contains('hidden')) trackBrowserFlow();
      else if (trackBrowser) $('#tbSearch')?.focus();
    } else if (e.key === 'Escape' && !els.modal.classList.contains('hidden') && !inField) {
      hideModal();
    }
  });
  els.deckClock?.addEventListener('click', timeCardFlow);
  els.bigClock?.addEventListener('click', timeCardFlow);
  els.timerChip?.addEventListener('click', timeCardFlow);
  els.timerChip?.addEventListener('wheel', (e) => {
    e.preventDefault();
    adjustDeckTimer(e.deltaY < 0 ? 1 : -1);
  }, { passive: false });
  els.alarmChip?.addEventListener('click', () => {
    if (alarmPhase === 'afterglow' || alarmPhase === 'bloom') dismissAlarm();
    else timeCardFlow();
  });
  els.controlSettingsBtn?.addEventListener('click', progressKnobFlow);
  els.bassBtn?.addEventListener('click', cycleBassBoost);
  els.langBtn?.addEventListener('click', cycleLanguage);
  document.addEventListener('click', (event) => {
    const pick = event.target.closest?.('[data-lang]');
    if (!pick || pick.dataset.lang === lang()) return;
    state.settings.language = pick.dataset.lang === 'en' ? 'en' : 'ko';
    applyLanguage();
    updateClock();
    render();
    saveState();
    progressKnobFlow();
  });
  els.playBtn.addEventListener('click', playOrPause);
  els.nextBtn.addEventListener('click', () => playNext(false, { manual: true }));
  els.prevBtn.addEventListener('click', playPrevious);
  els.progressWrap.addEventListener('pointerdown', beginProgressScrub);
  els.progressWrap.addEventListener('pointermove', moveProgressScrub);
  els.progressWrap.addEventListener('pointerup', endProgressScrub);
  els.progressWrap.addEventListener('pointercancel', cancelProgressScrub);
  els.progressWrap.addEventListener('click', seekFromProgress);
  els.speedDownBtn.addEventListener('click', () => stepSpeed(-1));
  els.speedUpBtn.addEventListener('click', () => stepSpeed(1));

  els.shuffleBtn.addEventListener('click', async () => {
    const current = MODES.indexOf(state.playback.shuffleMode);
    state.playback.shuffleMode = MODES[(current + 1) % MODES.length];
    queueBag = [];
    sequentialIndex = -1;
    render();
    if (state.playback.shuffleMode !== 'off') await autoImportOnBoardRawPlaylists();
  });

  els.loopBtn.addEventListener('click', () => {
    state.playback.loop = !state.playback.loop;
    render();
  });

  els.volumeSlider.addEventListener('input', () => {
    state.playback.volume = Number(els.volumeSlider.value);
    if (ready) player.setVolume(state.playback.volume);
    if (ytMode) ytSendCommand('volume', state.playback.volume);
    saveState();
  });

  els.opacitySlider.addEventListener('input', async () => {
    state.settings.opacity = Number(els.opacitySlider.value) / 100;
    saveState();
    await window.deckAPI?.setOpacity(state.settings.opacity);
  });

  wireDropZone(els.onBoardZone, handleOnBoardDropPayload, 'copy');
  wireDropZone(els.libraryZone, handleLibraryDropPayload, 'move');

  els.contextMenu.addEventListener('click', async (e) => {
    const action = e.target?.dataset?.menu;
    if (!action || !contextPlaylistId) return;
    hideContextMenu();
    if (action === 'toggleOnBoard') toggleOnBoard(contextPlaylistId);
    if (action === 'rename') renamePlaylist(contextPlaylistId);
    if (action === 'refresh') await importPlaylistTracksNoKey(contextPlaylistId, { silentFail: false });
    if (action === 'delete') deletePlaylist(contextPlaylistId);
  });

  document.addEventListener('click', (e) => {
    if (!els.contextMenu.contains(e.target)) hideContextMenu();
  });

  els.modalClose.addEventListener('click', hideModal);
  els.modal.addEventListener('click', (e) => {
    if (e.target === els.modal) hideModal();
  });

  els.dockBtn.addEventListener('click', () => window.deckAPI?.dockBottom());
  els.reserveBtn?.addEventListener('click', async () => {
    state.settings.reserveSpace = !state.settings.reserveSpace;
    saveState();
    const result = await window.deckAPI?.setReserveSpace?.(state.settings.reserveSpace);
    updateReserveButton(result || { enabled: state.settings.reserveSpace });
  });
  els.pinBtn.addEventListener('click', async () => {
    pinEnabled = !pinEnabled;
    els.pinBtn.classList.toggle('active', pinEnabled);
    updateControls();
    await window.deckAPI?.setAlwaysOnTop(pinEnabled);
  });
  els.minBtn.addEventListener('click', () => window.deckAPI?.minimize());
  els.closeBtn.addEventListener('click', gracefulClose);

  window.deckAPI?.onLockChanged?.((payload) => {
    const mode = typeof payload === 'string' ? payload : (payload?.mode || (payload ? 'bottom' : 'free'));
    // "top" is the bottom bar at the other edge: same layout, so it wears the
    // same dock value and keeps its real edge alongside.
    document.body.dataset.dock = mode === 'top' ? 'bottom' : mode;
    document.body.dataset.edge = mode;
    // The shutdown routine releases the reserved strip before the fade-out.
    // That is a transient teardown, not the user's choice, so it must never be
    // written back as the saved preference (the deck used to start with SPACE
    // switched off after every normal close).
    if (typeof payload?.reserveSpaceEnabled === 'boolean' && !gracefulClosing) {
      state.settings.reserveSpace = payload.reserveSpaceEnabled;
    }
    lastLockPayload = typeof payload === 'object' && payload ? payload : {};
    updateDockButton();
    updateReserveButton(lastLockPayload);
    updateLayoutClass();
  });
  window.deckAPI?.onDisplayChanged?.(() => updateLayoutClass());
  wireChipDrag();
  window.deckAPI?.onTrayCommand?.((command) => {
    if (command === 'playPause') playOrPause();
    else if (command === 'next') playNext(false, { manual: true });
    else if (command === 'prev') playPrevious();
  });

  window.addEventListener('resize', () => { updateLayoutClass(); scheduleYtBounds(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { scheduleYtBounds(); kickProgressFrame(); } });
  new ResizeObserver(() => { updateLayoutClass(); scheduleYtBounds(); }).observe(document.body);
  // The bar's width is read from here instead of on every paint.
  if (els.progressWrap) {
    new ResizeObserver(() => {
      progressWidthCache = -1;
      progressPainted.knobX = -1;
      kickProgressFrame();
    }).observe(els.progressWrap);
  }

  window.addEventListener('beforeunload', () => {
    try { flushLocalSave(); } catch {}
    try { window.deckAPI?.savePersistentState?.(persistentSnapshot()); } catch {}
  });

  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
      e.preventDefault();
      playOrPause();
    }
    if (e.code === 'ArrowRight' && e.ctrlKey) playNext(false, { manual: true });
    if (e.code === 'ArrowLeft' && e.ctrlKey) playPrevious();
    if (e.code === 'ArrowUp' && e.ctrlKey) stepSpeed(1);
    if (e.code === 'ArrowDown' && e.ctrlKey) stepSpeed(-1);
  });
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function gracefulClose() {
  if (gracefulClosing) return;
  gracefulClosing = true;
  try { stopYouTubeMode(); } catch {}
  try { flushLocalSave(); } catch {}
  try {
    els.closeBtn.disabled = true;
    els.closeBtn.textContent = '...';
    hideModal();
    hideContextMenu();
    const originalOpacity = Number(state.settings.opacity || 0.96);
    const originalVolume = Number(state.playback.volume || 72);
    try { await window.deckAPI?.setReserveSpace?.(false); } catch {}
    try { player?.setVolume?.(originalVolume); } catch {}
    const durationMs = 2800;
    const started = performance.now();
    while (true) {
      const p = Math.min(1, (performance.now() - started) / durationMs);
      const volume = Math.max(0, Math.round(originalVolume * (1 - p)));
      const opacity = Math.max(0, originalOpacity * (1 - p));
      try { player?.setVolume?.(volume); } catch {}
      try { await window.deckAPI?.setOpacity?.(opacity); } catch {}
      if (p >= 1) break;
      await sleep(33);
    }
    try { player?.pauseVideo?.(); } catch {}
    try { await window.deckAPI?.setAlwaysOnTop?.(false); } catch {}
    await window.deckAPI?.close?.();
  } catch {
    await window.deckAPI?.close?.();
  }
}

async function autoImportOnBoardRawPlaylists() {
  const raw = state.onBoard
    .map(getPlaylist)
    .filter((p) => p && p.type === 'playlist' && (!Array.isArray(p.tracks) || p.tracks.length === 0));
  for (const playlist of raw) {
    await importPlaylistTracksNoKey(playlist.id, { silentFail: true });
  }
}

let lastLockPayload = {};
// The dock button says where the deck is. It is never drawn as "on": only
// real switches (pin, reserve) carry the filled state.
function updateDockButton() {
  if (!els.dockBtn) return;
  const mode = document.body.dataset.edge || 'bottom';
  const arrow = { bottom: '↓', top: '↑', left: '←', right: '→' }[mode];
  els.dockBtn.classList.remove('active');
  els.dockBtn.textContent = arrow ? `${t('dockLabel')} ${arrow}` : t('dockFree');
}

function updateReserveButton(payload = {}) {
  if (!els.reserveBtn) return;
  const enabled = Boolean(payload.enabled ?? state.settings.reserveSpace);
  const registered = Boolean(payload.registered ?? payload.appBarRegistered);
  const failed = enabled && !registered && (document.body.dataset.dock || 'bottom') !== 'free';
  const message = payload.appBarStatus?.message || '';
  els.reserveBtn.classList.toggle('active', enabled && registered);
  els.reserveBtn.classList.toggle('warn', failed);
  // Only a registration that was tried and refused is a failure. A floating
  // deck reserves nothing, and a deck that has just been docked is still
  // waiting on the shell; neither used to read anything but FAIL.
  const refused = failed && payload.appBarStatus && payload.appBarStatus.action === 'register' && payload.appBarStatus.ok === false;
  els.reserveBtn.classList.toggle('warn', Boolean(refused));
  els.reserveBtn.textContent = refused ? t('reserveFailed') : t('reserveLabel');
  els.reserveBtn.setAttribute('aria-pressed', String(enabled));
  els.reserveBtn.title = !enabled
    ? (lang() === 'en' ? 'Reserve space is off. The deck will float above other windows.' : '공간 예약이 꺼져 있어 덱이 다른 창 위에 떠 있습니다.')
    : registered
      ? (lang() === 'en' ? 'Reserve space is active. Maximize a window again to make it stop before the deck.' : '공간 예약이 켜졌습니다. 기존 최대화 창은 복원 후 다시 최대화해 보세요.')
      : (lang() === 'en' ? `Reserve space failed. ${message}${payload.appBarStatus?.logFile ? ` Log: ${payload.appBarStatus.logFile}` : ''}` : `공간 예약 등록에 실패했습니다. ${message}${payload.appBarStatus?.logFile ? ` 로그: ${payload.appBarStatus.logFile}` : ''}`);
}

/* Carrying the deck: the title strip is not an OS drag region any more. A press
 * that travels a few pixels folds the deck into a square that follows the
 * cursor; release unfolds it where it was dropped. The motion is drawn by the
 * main process in overlays, not by this window: here the page only swaps to a
 * plain chip face, which is the picture the overlay starts from and ends on. */
function wireChipDrag() {
  const bar = document.querySelector('[data-drag-zone]');
  const app = document.getElementById('app');
  const art = document.getElementById('chipArt');
  if (!bar || !app || !window.deckAPI?.dragStart) return;
  let press = null;
  let carrying = false;
  const fold = () => {
    const thumb = artOf();
    if (art) art.classList.toggle('no-art', !thumb);
    if (art) art.style.backgroundImage = thumb ? 'url("' + String(thumb).replace(/"/g, '%22') + '")' : '';
    document.body.classList.remove('chip-out');
    document.body.classList.add('chip-mode');
    const accent = getComputedStyle(document.body).getPropertyValue('--accent').trim();
    const bg = getComputedStyle(document.getElementById('chipFace')).backgroundColor;
    // Two frames, so the chip face is on screen before the overlay takes over
    // from an identical picture.
    requestAnimationFrame(() => requestAnimationFrame(() => { window.deckAPI.dragStart({ accent, bg, art: thumb || '' }); }));
  };
  const unfold = () => {
    if (!document.body.classList.contains('chip-mode')) return;
    document.body.classList.remove('chip-mode');
    document.body.classList.add('chip-out');
    updateLayoutClass();
    scheduleYtBounds();
    kickProgressFrame();
    window.setTimeout(() => { document.body.classList.remove('chip-out'); scheduleYtBounds(); }, 420);
  };
  const finish = (cancel) => {
    if (!press) return;
    const was = carrying;
    press = null;
    carrying = false;
    if (!was) return;
    // The fold waits two frames before telling main; a release inside those
    // frames must not arrive first.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      Promise.resolve(window.deckAPI.dragEnd(cancel === true)).then((ok) => { if (!ok) unfold(); }, unfold);
    }));
  };
  // The overlays take a moment to exist the first time; start them as soon as
  // the pointer is over the strip rather than when the drag begins.
  const artOf = () => (currentItem && (currentItem.thumbnail || (currentItem.videoId ? thumbnailForVideo(currentItem.videoId) : ''))) || '';
  let warmArt = null;
  bar.addEventListener('pointerenter', () => {
    const thumb = artOf();
    // Have the artwork decoded here and in the overlays before it is needed.
    if (thumb) { warmArt = new Image(); warmArt.src = thumb; if (art) art.style.backgroundImage = 'url("' + String(thumb).replace(/"/g, '%22') + '")'; }
    window.deckAPI.dragWarm?.({ art: thumb });
  });
  bar.addEventListener('pointerleave', () => { if (!carrying) window.deckAPI.dragRest?.(); });
  bar.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || press) return;
    if (event.target.closest('button, input, select, a, .clock-pill')) return;
    press = { x: event.screenX, y: event.screenY };
    try { bar.setPointerCapture(event.pointerId); } catch {}
  });
  bar.addEventListener('pointermove', (event) => {
    if (!press || carrying) return;
    if (Math.hypot(event.screenX - press.x, event.screenY - press.y) < 6) return;
    carrying = true;
    fold();
  });
  bar.addEventListener('pointerup', () => finish(false));
  bar.addEventListener('pointercancel', () => finish(true));
  bar.addEventListener('lostpointercapture', () => finish(false));
  window.addEventListener('keydown', (event) => { if (event.key === 'Escape' && carrying) finish(true); });
  window.deckAPI.onChip?.((payload) => { if (payload && payload.phase === 'end') unfold(); });
}

// Every control in the control row takes the corner radius the theme gave its
// transport buttons, so a theme has one shape language instead of three.
let controlShapeRaf = 0;
function scheduleControlShapeSync() {
  if (controlShapeRaf) cancelAnimationFrame(controlShapeRaf);
  controlShapeRaf = requestAnimationFrame(() => {
    controlShapeRaf = requestAnimationFrame(() => {
      controlShapeRaf = 0;
      const ref = els.prevBtn;
      if (!ref) return;
      delete document.body.dataset.ctlShape;
      const cs = getComputedStyle(ref);
      const r = parseFloat(cs.borderTopLeftRadius) || 0;
      const h = ref.getBoundingClientRect().height || 0;
      const round = cs.borderTopLeftRadius.includes('%') ? parseFloat(cs.borderTopLeftRadius) >= 40 : (h > 0 && r >= h / 2 - 1);
      document.body.style.setProperty('--ctl-r', round ? '999px' : r + 'px');
      document.body.dataset.ctlShape = round ? 'round' : 'square';
    });
  });
}

function updateLayoutClass() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const dock = document.body.dataset.dock || 'bottom';
  document.body.classList.toggle('is-mini', h < 104);
  document.body.classList.toggle('is-slim', h >= 104 && h < 164);
  document.body.classList.toggle('is-low', h < 200);
  document.body.classList.toggle('is-narrow', w < 760);
  document.body.classList.toggle('is-tall', h >= 340);
  refreshTitleOverflow();
  // A side dock an eighth of the screen wide: one column of everything.
  document.body.classList.toggle('is-rail', w < 250);
  document.body.classList.toggle('is-rail-thin', w < 130);
  document.body.classList.toggle('is-dock-side', dock === 'right' || dock === 'left');
  document.body.classList.toggle('is-portraitish', dock === 'right' || dock === 'left' || h > w * 0.82);
}

function seedDemoIfEmpty() {
  if (state.library.length > 0) return;
  state.library.push({
    id: uid('chip'),
    name: '예시: 영상 1개',
    url: 'https://www.youtube.com/watch?v=M7lc1UVf-VE',
    type: 'video',
    playlistId: null,
    videoId: 'M7lc1UVf-VE',
    thumb: thumbnailForVideo('M7lc1UVf-VE'),
    tracks: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
}

async function boot() {
  await hydratePersistentState();
  wireEvents();
  startClock();
  updateAccountButton();
  seedDemoIfEmpty();
  setTrackTitleText(els.trackTitle.textContent);
  commitOnBoardChanges('boot');
  render();
  applyThemeForCurrentItem(true);
  await window.deckAPI?.setOpacity(state.settings.opacity || 0.96);
  // Main reads this from the settings file before the window exists; pushing it
  // again keeps the two in step if that read ever falls back to the default.
  try { await window.deckAPI?.ytSetAdHandling?.(state.settings.blockAds !== false); } catch {}
  const reserve = await window.deckAPI?.setReserveSpace?.(state.settings.reserveSpace !== false);
  updateReserveButton(reserve || { enabled: state.settings.reserveSpace !== false });
}


boot();
