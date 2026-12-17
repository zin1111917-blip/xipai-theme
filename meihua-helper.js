// 美化助手 v1.5（酒馆助手脚本），配套主题：江湖·昼夜 v1.5。代码为本美化自写。
// 感谢：锦囊图标 pouch-with-beads，SeregaCthtuf，game-icons.net（CC BY 3.0），去底框后使用。
(() => {
const VERSION = '1.5';
const W = window.parent;
const D = W.document;
const H = D.documentElement;
const nav = W.navigator;
const ua = nav.userAgent || '';
const iPadOS = /Macintosh/.test(ua) && nav.maxTouchPoints > 1;
const touch = iPadOS || /iPhone|iPad|iPod|Android/i.test(ua) || W.matchMedia('(hover: none) and (pointer: coarse)').matches;
const BOOT_S = (() => { try { return (W.performance.now() / 1000).toFixed(1); } catch (e) { return '?'; } })();
const ALIVE = {}; W.__jhAlive = ALIVE;
const dupT = W.setTimeout(() => { if (W.__jhAlive && W.__jhAlive !== ALIVE) { try { W.toastr.warning('美化助手同时开着两份，会重复干活、变卡。请到 酒馆助手 → 脚本库，只留“美化助手（自动更新）”，把旧的那份删掉。', '美化助手', { timeOut: 20000 }); } catch (e) { /* 没有提示框就算了 */ } } }, 5000);
const STYLE_ID = 'jhfix-tablet-style';
const TOGGLE_ID = 'jhfix-qr-toggle';
const FULL_ID = 'jhfix-input-full-btn';
const STORE_KEY = 'jhfix-qr-open';
const cleanups = [];
cleanups.push(() => W.clearTimeout(dupT));
const on = (target, type, fn, opt) => { target.addEventListener(type, fn, opt); cleanups.push(() => target.removeEventListener(type, fn, opt)); };
const layW = () => H.clientWidth || W.innerWidth;
let vhHook = null;
const STORE_NS = 'jianghu_helper';
const scriptVars = () => { try { return getVariables({ type: 'script', script_id: getScriptId() }) || {}; } catch (e) { return {}; } };
const stCtx = () => { try { return W.SillyTavern.getContext(); } catch (e) { return null; } };
let wiped = null;
const storeAll = () => {
if (wiped) return wiped;
const c = stCtx(), es = c && c.extensionSettings;
if (!es) return null;
if (!es[STORE_NS] || typeof es[STORE_NS] !== 'object') { es[STORE_NS] = JSON.parse(JSON.stringify(scriptVars())); try { c.saveSettingsDebounced(); } catch (e) { /* 存不了就只管这次 */ } }
return es[STORE_NS];
};
const readVar = k => { const st = storeAll(), v = (st || scriptVars())[k]; return v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v; };
const writeVar = obj => {
try {
const st = storeAll();
const all = st || Object.assign({}, scriptVars());
Object.entries(obj).forEach(([k, v]) => { if (v === null || v === undefined) delete all[k]; else all[k] = JSON.parse(JSON.stringify(v)); });
if (wiped) return;
if (st) stCtx().saveSettingsDebounced(); else replaceVariables(all, { type: 'script', script_id: getScriptId() });
} catch (e) { console.warn('[美化助手] 存不了', e); }
};
const FEAT_DEFAULT = { autoTheme: true, alpha: true, fixer: true, qr: true, dnBtn: true, cnTime: true, plugFit: true, verse: true, touchFit: true, panelFit: true, wiScroll: true, kbReset: true, tapClose: true, dragGuard: true, inputFit: false, zen: false, emblem: true, avOut: true, avFollow: false, xpFever: false, xpLite: false };
const FEAT = (() => { const v = readVar('feat'); return Object.assign({}, FEAT_DEFAULT, v || {}); })();
const featHooks = {};
const VERSE_DEFAULT = { user: '十步杀一人，千里不留行', char: '桃李春风一杯酒，江湖夜雨十年灯' };
const VERSES = (() => { const v = readVar('verse2'); return Object.assign({}, VERSE_DEFAULT, v || {}); })();
const verseOf = mes => {
const w = mes && mes.querySelector && mes.querySelector('.mesAvatarWrapper'); if (!w) return;
if (!FEAT.verse) { w.removeAttribute('data-jh-verse'); return; }
const t = String(VERSES[mes.getAttribute('is_user') === 'true' ? 'user' : 'char'] || '').trim().replace(/[，,。；;、]\s*/g, '\n').replace(/\n+$/, '');
if (w.getAttribute('data-jh-verse') !== t) w.setAttribute('data-jh-verse', t);
};
featHooks.verse = () => D.querySelectorAll('#chat .mes').forEach(verseOf);
cleanups.push(() => D.querySelectorAll('#chat .mesAvatarWrapper[data-jh-verse]').forEach(w => w.removeAttribute('data-jh-verse')));
const GLASS_CSS = "html.jh-pic #chat{background:linear-gradient(var(--SmartThemeChatTintColor),var(--SmartThemeChatTintColor)),var(--jh-chat-pic,none) center / cover no-repeat!important;background-attachment:scroll!important} html.jh-ppic body .drawer-content,html.jh-ppic body #left-nav-panel,html.jh-ppic body #right-nav-panel{background:linear-gradient(var(--jh-ov-panel,var(--SmartThemeBlurTintColor)),var(--jh-ov-panel,var(--SmartThemeBlurTintColor))),var(--jh-panel-pic,none) center / cover no-repeat!important}  html.jh-unify-bg #chat{background:transparent!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:none!important}  html.jh-unify-chat body::after{content:\"\"!important;position:fixed;inset:0;pointer-events:none;z-index:0;background-image:var(--jh-cv-img,none);background-size:var(--jh-cv-size,auto);background-repeat:var(--jh-cv-repeat,repeat);background-position:var(--jh-cv-pos,0 0);background-color:var(--jh-cv-color,transparent)} html.jh-unify-chat #bg1,html.jh-unify-chat #bg_custom{filter:var(--jh-bg-filter,brightness(1)) var(--jh-cv-filter,brightness(1))!important;transform:scale(1.06);position:fixed!important;inset:0}  html.jh-unify-chat #sheld > #chat{background:transparent!important;background-image:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:none!important;border-color:transparent!important}html.jh-unify-chat #sheld{box-shadow:none!important} html.jh-none #sheld > #chat{background-image:none!important; background-color:var(--jh-ov-chat,var(--SmartThemeChatTintColor))!important; box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}html.jh-none #sheld::before{display:none!important} html.jh-bg #sheld > #chat{background:transparent!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:none!important;border-color:transparent!important}html.jh-bg #sheld::before{display:none!important} html.jh-m-xuan{--jh-xuan-grain:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='a'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' seed='7' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .32  0 0 0 0 .26  0 0 0 0 .19  0 0 0 1.6 -.86'/%3E%3C/filter%3E%3Cfilter id='b'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.7' numOctaves='2' seed='23' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1  0 0 0 0 .98  0 0 0 0 .93  0 0 0 1.5 -.86'/%3E%3C/filter%3E%3Cfilter id='c'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.012 .22' numOctaves='2' seed='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5  0 0 0 0 .44  0 0 0 0 .34  0 0 0 .9 -.42'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url%28%23c%29' opacity='.35'/%3E%3Crect width='100%25' height='100%25' filter='url%28%23a%29'/%3E%3Crect width='100%25' height='100%25' filter='url%28%23b%29' opacity='.3'/%3E%3C/svg%3E\")} html.jh-m-xuan #chat .mes:not(.smallSysMes){background-image:var(--jh-xuan-grain)!important;background-size:240px 240px!important;background-repeat:repeat!important;background-position:0 0!important}#jhfix-alpha [hidden]{display:none!important} #chat{scrollbar-width:thin;scrollbar-color:transparent transparent}#chat:hover{scrollbar-color:rgba(128,128,128,.35) transparent}#chat::-webkit-scrollbar{width:6px!important;background:transparent!important}#chat::-webkit-scrollbar-track,#chat::-webkit-scrollbar-corner{background:transparent!important;box-shadow:none!important;border:none!important}#chat::-webkit-scrollbar-thumb{background:transparent!important;border:none!important;box-shadow:none!important}#chat:hover::-webkit-scrollbar-thumb{background:rgba(128,128,128,.35)!important;border-radius:3px} html.jh-alpha-ov:not(.jh-unify-chat):not(.jh-pic) #sheld > #chat{background-color:var(--jh-ov-chat)!important}html.jh-alpha-ov .drawer-content,html.jh-alpha-ov #left-nav-panel,html.jh-alpha-ov #right-nav-panel{background-color:var(--jh-ov-panel)!important} html.jh-alpha-ov.jh-ov-pimg:not(.jh-ppic) .drawer-content,html.jh-alpha-ov.jh-ov-pimg:not(.jh-ppic) #left-nav-panel,html.jh-alpha-ov.jh-ov-pimg:not(.jh-ppic) #right-nav-panel{box-shadow:inset 0 0 0 200vmax var(--jh-ov-panel)!important} html.jh-alpha-ov.jh-ov-mblock #chat .mes:not([is_user=\"true\"]) .mes_block{background-color:var(--jh-ov-mes)!important}html.jh-alpha-ov.jh-ov-mblock #chat .mes[is_user=\"true\"] .mes_block{background-color:var(--jh-ov-umes)!important}html.jh-alpha-ov #chat .mes:not([is_user=\"true\"]){background-color:var(--jh-ov-mes)!important}html.jh-alpha-ov #chat .mes[is_user=\"true\"]{background-color:var(--jh-ov-umes)!important}html.jh-alpha-ov.jh-unify-chat body::after{background-color:var(--jh-ov-chat,var(--jh-cv-color,transparent))}";
const baseCss = `
html.jhfix-gen #chat .mes.last_mes:not([is_user="true"]) .mes_text, html.jhfix-gen #chat .mes.last_mes:not([is_user="true"]) .mes_text * { animation: none !important; transition: none !important; }
#jhfix-alpha [hidden] { display: none !important; }
html:not(.jhfix-qr-off) #qr--bar { flex-wrap: nowrap !important; overflow-x: auto !important; overflow-y: hidden !important;
justify-content: flex-start !important; justify-content: safe center !important; gap: 0 6px;
scrollbar-width: none !important; -webkit-overflow-scrolling: touch; }
html:not(.jhfix-qr-off) #qr--bar::-webkit-scrollbar { display: none !important; }
html:not(.jhfix-qr-off) #qr--bar.jhfix-more-r { -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 32px), transparent); mask-image: linear-gradient(to right, #000 calc(100% - 32px), transparent); }
html:not(.jhfix-qr-off) #qr--bar.jhfix-more-l { -webkit-mask-image: linear-gradient(to right, transparent, #000 32px); mask-image: linear-gradient(to right, transparent, #000 32px); }
html:not(.jhfix-qr-off) #qr--bar.jhfix-more-l.jhfix-more-r { -webkit-mask-image: linear-gradient(to right, transparent, #000 32px, #000 calc(100% - 32px), transparent); mask-image: linear-gradient(to right, transparent, #000 32px, #000 calc(100% - 32px), transparent); }
html:not(.jhfix-qr-off) #qr--bar .qr--buttons { width: auto !important; min-width: 0 !important; flex: 0 0 auto !important; flex-wrap: nowrap !important; flex-direction: row !important; }
html:not(.jhfix-qr-off) #qr--bar .qr--button { white-space: nowrap; }
html.jhfix-qr-closed #qr--bar { display: none !important; }
#${TOGGLE_ID} { display: flex; align-items: center; justify-content: center; cursor: pointer; opacity: .75;
width: var(--bottomFormBlockSize, 2.2em); height: var(--bottomFormBlockSize, 2.2em); transition: opacity .2s, color .2s; }
#${TOGGLE_ID}:hover, html:not(.jhfix-qr-closed) #${TOGGLE_ID} { opacity: 1; }
html:not(.jhfix-qr-closed) #${TOGGLE_ID} { color: var(--SmartThemeQuoteColor); }
[data-jhfix-ph]::placeholder { color: var(--jhfix-ph) !important; opacity: .9 !important; }
#${TOGGLE_ID} svg { width: 1.25em; height: 1.25em; }
#${TOGGLE_ID}.jhfix-empty, html.jhfix-qr-off #${TOGGLE_ID} { display: none !important; }
html.jhfix-input #rightSendForm { position: relative; }
#${FULL_ID} { display: none; align-items: center; justify-content: center; cursor: pointer; opacity: .5;
position: absolute; right: 100%; top: 0; width: 22px !important; height: 22px !important; min-width: 0 !important; padding: 0 !important; margin: 0 !important;
font-size: 12px !important; line-height: 1 !important; border: none !important; outline: none !important; background: none !important; box-shadow: none !important; z-index: 2; }
html.jhfix-input #${FULL_ID} { display: flex; }
html:not(.jhfix-input) #${FULL_ID} { display: none !important; }
html.jhfix-input #send_textarea { padding-right: 24px !important; }
#${FULL_ID}:hover, html.jhfix-input-full #${FULL_ID} { opacity: 1; }
.jhfix-imp .jhfix-imp-rows { display: grid; grid-template-columns: auto auto; justify-content: center; gap: 2px 14px; margin-top: 8px; text-align: left; }
.jhfix-imp .popup-controls { flex-wrap: wrap !important; justify-content: center !important; align-items: center; align-content: center; gap: 8px 10px !important; height: auto !important; }
.jhfix-imp .popup-controls .menu_button { margin: 0 !important; flex: 0 0 auto; }
html.jhfix-input-full #send_textarea { height: calc(var(--jhfix-vh, 100dvh) - var(--topBarBlockSize, 40px) - 26px) !important; max-height: none !important; }
html.jhfix-input-full #qr--bar { display: none !important; }
#jhfix-zen-seal { display: none; }
#jhfix-zen-seal {
position: fixed; z-index: 3004; width: 44px; height: 44px; box-sizing: border-box;
align-items: center; justify-content: center; font-size: 16px; line-height: 1;
color: var(--SmartThemeQuoteColor); background: var(--SmartThemeBlurTintColor);
border: 1px solid var(--SmartThemeBorderColor); border-radius: 50%;
box-shadow: 0 3px 10px rgba(0, 0, 0, .4); opacity: .82;
touch-action: none; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; cursor: pointer;
}
#jhfix-zen-seal.jhfix-drag { opacity: 1; scale: 1.12; }
@keyframes jhfix-breathe { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }
body[data-generating="true"] #jhfix-zen-seal:not(.jhfix-drag) { animation: jhfix-breathe 2.4s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { body[data-generating="true"] #jhfix-zen-seal { animation: none; } }
@media screen and (max-width: 1000px) { html { height: 100% !important; min-height: 100% !important; } }
html.jhfix-zen #jhfix-zen-seal { display: flex; }
html.jhfix-zen.jhfix-input-full #jhfix-zen-seal { display: none; }
html.jhfix-zen:not(.jhfix-zen-hide) #jhfix-zen-seal { opacity: .55; }
html.jhfix-zen-hide #top-bar, html.jhfix-zen-hide #top-settings-holder { visibility: hidden !important; pointer-events: none !important; }
html.jhfix-zen-hide #form_sheld { position: absolute !important; left: 0 !important; right: 0 !important; bottom: 0 !important; visibility: hidden !important; pointer-events: none !important; }
html.jhfix-zen-hide.jhfix-zen-hide #sheld { top: 0 !important; height: var(--jhfix-vh, 100dvh) !important; max-height: none !important;
left: 0 !important; right: 0 !important; margin: 0 !important; width: 100vw !important; width: 100dvw !important; min-width: 0 !important; max-width: none !important; }
html.jhfix-zen-hide #chat { flex: 1 1 auto !important; height: auto !important; max-height: none !important; }
}
html.jhfix-input-full #leftSendForm, html.jhfix-input-full #rightSendForm { align-items: flex-end !important; align-content: flex-end !important; }
`;
const touchCss = `
html.jhfix-touch, html.jhfix-touch body { overscroll-behavior: none !important; }
html.jhfix-touch * { scrollbar-width: none !important; }
html.jhfix-touch *::-webkit-scrollbar { display: none !important; width: 0 !important; height: 0 !important; }
html.jhfix-touch .cropper-point { width: 14px !important; height: 14px !important; border-radius: 50%; opacity: 1 !important; background-color: #fff !important; box-shadow: 0 0 0 2px rgba(0, 0, 0, .6); }
html.jhfix-touch .cropper-point.point-nw { left: -7px !important; top: -7px !important; }
html.jhfix-touch .cropper-point.point-ne { right: -7px !important; top: -7px !important; }
html.jhfix-touch .cropper-point.point-sw { left: -7px !important; bottom: -7px !important; }
html.jhfix-touch .cropper-point.point-se { right: -7px !important; bottom: -7px !important; }
html.jhfix-touch .cropper-point.point-n { top: -7px !important; margin-left: -7px !important; }
html.jhfix-touch .cropper-point.point-s { bottom: -7px !important; margin-left: -7px !important; }
html.jhfix-touch .cropper-point.point-e { right: -7px !important; margin-top: -7px !important; }
html.jhfix-touch .cropper-point.point-w { left: -7px !important; margin-top: -7px !important; }
html.jhfix-touch .cropper-point.point-se::before { display: none !important; }
html.jhfix-touch .cropper-point::after { content: ""; position: absolute; inset: -14px; }
html.jhfix-touch .cropper-line::after { content: ""; position: absolute; inset: -9px; }
html.jhfix-touch { height: 100% !important; min-height: 100% !important; }
html.jhfix-wi #WorldInfo #wi-holder,
html.jhfix-wi #WorldInfo #world_popup,
html.jhfix-wi #WorldInfo #world_popup_entries_list {
overflow: visible !important; max-height: none !important; height: auto !important;
}
html.jhfix-tablet #bg1, html.jhfix-tablet #bg_custom, html.jhfix-tablet #expression-wrapper { touch-action: none; }
html.jhfix-touch .scrollableInner, html.jhfix-touch #chat { -webkit-overflow-scrolling: touch; overscroll-behavior: contain; }
html.jhfix-wi #WorldInfo #world_popup, html.jhfix-wi #WorldInfo #wi-holder, html.jhfix-wi #WorldInfo #world_popup_entries_list {
width: auto !important; max-width: 100% !important; min-width: 0 !important; margin-left: 0 !important; margin-right: 0 !important; margin-top: 0 !important; box-sizing: border-box !important;
}
html.jhfix-wi #WorldInfo #world_popup > .flex-container { flex-wrap: wrap !important; row-gap: 4px; }
html.jhfix-wi #WorldInfo .world_entry, html.jhfix-wi #WorldInfo .world_entry_form, html.jhfix-wi #WorldInfo .world_entry .inline-drawer { max-width: 100% !important; min-width: 0 !important; box-sizing: border-box; }
html.jhfix-wi #WorldInfo.openDrawer { overflow-y: auto !important; overflow-x: hidden !important; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; }
html.jhfix-drag .drag-handle { padding: .35em .6em; font-size: 1.15em; touch-action: none; }
html.jhfix-tablet body {
position: fixed !important; top: 0 !important; left: 0 !important; right: 0 !important;
width: 100% !important; height: var(--jhfix-vh, 100dvh) !important; max-height: none !important;
overflow: hidden !important;
}
html.jhfix-tablet #sheld {
height: calc(var(--jhfix-vh, 100dvh) - var(--topBarBlockSize) - 1px) !important;
max-height: calc(var(--jhfix-vh, 100dvh) - var(--topBarBlockSize) - 1px) !important;
}
html.jhfix-tablet #form_sheld { padding-bottom: env(safe-area-inset-bottom, 0px); }
@media screen and (max-width: 1000px) {
html.jhfix-touch:not(.jhfix-tablet):not(.jhfix-zen-hide) body:not(.waifuMode) #sheld {
height: calc(var(--jhfix-vh, 100dvh) - var(--topBarBlockSize)) !important; max-height: none !important;
}
}
html.jhfix-touch:not(.jhfix-kb) #form_sheld { padding-bottom: env(safe-area-inset-bottom, 0px); }
html.jhfix-tablet #sheld {
width: var(--sheldWidth) !important; min-width: 100px !important; max-width: none !important;
left: 0 !important; right: 0 !important; margin: 0 auto !important;
}
html.jhfix-tablet .drawer-content:not(.fillLeft):not(.fillRight) {
width: calc(100dvw - 8px) !important; min-width: 0 !important; max-width: none !important;
left: calc((var(--sheldWidth) - 100dvw) / 2 + 4px) !important; right: auto !important; margin: 0 !important;
top: var(--topBarBlockSize) !important;
}
html.jhfix-tablet .zoomed_avatar { z-index: 4000 !important; }
html.jhfix-tablet .drawer-content.openDrawer:not(.fillLeft):not(.fillRight) {
max-height: calc(var(--jhfix-vh, 100dvh) - var(--topBarBlockSize) - env(safe-area-inset-bottom, 0px) - 6px) !important;
overflow-y: auto !important; overflow-x: hidden !important;
-webkit-overflow-scrolling: touch; overscroll-behavior: contain; touch-action: pan-x pan-y;
}
html.jhfix-tablet .fillLeft.openDrawer, html.jhfix-tablet .fillRight.openDrawer {
max-height: calc(var(--jhfix-vh, 100dvh) - var(--topBarBlockSize) - env(safe-area-inset-bottom, 0px)) !important;
}
html.jhfix-tablet dialog.popup { max-height: calc(var(--jhfix-vh, 100dvh) - 12px) !important; }
html.jhfix-tablet.jhfix-kb dialog.popup { bottom: calc(100dvh - var(--jhfix-vh, 100dvh)) !important; }
html.jhfix-tablet #top-settings-holder {
padding-left: env(safe-area-inset-left, 0px); padding-right: env(safe-area-inset-right, 0px); box-sizing: border-box;
}
`;
let style = D.getElementById(STYLE_ID);
if (!style) { style = D.createElement('style'); style.id = STYLE_ID; }
style.textContent = baseCss + GLASS_CSS + (touch ? touchCss : '');
D.head.appendChild(style);
cleanups.push(() => style.remove());
const readOpen = () => {
try { const v = W.localStorage.getItem(STORE_KEY); if (v !== null) return v === '1'; } catch (e) { /* 读不到就用默认 */ }
return !touch;
};
const applyOpen = open => H.classList.toggle('jhfix-qr-closed', FEAT.qr && !open);
const applyQr = () => { H.classList.toggle('jhfix-qr-off', !FEAT.qr); applyOpen(readOpen()); };
applyQr(); featHooks.qr = applyQr;
cleanups.push(() => H.classList.remove('jhfix-qr-closed', 'jhfix-qr-off'));
const POUCH_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="currentColor" d="M183.67 39.476c-22.415-.138-45.717 19.62-33.445 46.525 11.5-.8 22.8 2.301 31.3 8.801 2.9-18.4 11.5-29.3 31.4-36.9-6.015-12.822-17.514-18.354-29.255-18.426zm124.586 17.676c-13.735-.04-27.711 6.519-33.33 19.75 4.5 7.9 7.199 18.099 7.299 28.799 8.2-8.4 34.3-16.3 50.8-11.5 2.2-2.7 5.001-5.5 8.801-8.2-.765-19.14-16.993-28.8-33.57-28.85zm-74.76 12.857c-25.004.35-51.358 25.618-27.47 57.793 12.8-.2 26.2 1.599 43.4 5.399 10.3-7.3 17.3-19.699 16.9-28.399-1.328-25-16.802-35.017-32.83-34.793zM375.88 91.445c-9.132.046-18.863 3.293-27.354 9.756 12.5 9.2 18.7 22.9 19.9 40.3 15.1-6.9 29.801-11.3 40.401-14.3v-1.1c-.262-23.166-15.513-34.745-32.947-34.656zM150.863 102.1c-16.537-.15-33.388 9.051-35.238 27.201 7.6 9.7 20.401 27.2 34.201 33 9.6-11.3 17.899-27.6 34.399-31.3-.6-19.25-16.824-28.751-33.362-28.901zm169.858 6.488c-10.111-.282-20.996 3.424-29.996 11.112-19 19.5 1.5 61.3 28.4 58 8.9-11.4 20.4-20.4 32.4-27.5.8-2.4 1.1-4.799 1-6.899-.25-22.687-14.953-34.242-31.804-34.713zM94.926 131.201c-13.9 9.7 44.2 50.401 31 58.601 40.5 22.2 80.4 18.6 127.7 20 66.5 5.1 103.499-6.101 158.099-27.201 10.5-23.2 25.5-33.5 25.5-33.5.2-1.2.3-2.4.3-3.6.3-4.1-2.2-8.8-6.6-8-18.3 5.9-81.1 17.601-106 59.801-5.8 7.9-15.4 8.5-22.5 2-17.4-14.4-26.5-38.401-47.7-48.201-15.1-4.3-31.5-7.099-47-7.299-58.1-2.3-33.5 82.6-103.7-3.5-2.8-3.1-5-7.801-9.1-9.101zm318.959 67.246c-1.05.085-2.147.417-3.26 1.054-43.2 21.3-107.1 31.5-157.6 26.4-39.7-1.5-81.999 2.1-119.199-14.7-5.6-1.7-10.4-6.3-15.9-6.5-7.6.2-10.3 11.1-3.6 14.8 35.9 20.5 79.799 22.2 120.399 21.7 59.4 5.2 130.4-1 183.3-27.7 8.225-4.112 3.206-15.65-4.14-15.054zm7.54 31.254c-90.4 39.3-225.399 39.8-308.099 7.3-59.8 92-31.201 90 43.399 128.4l-.399 1.6c-24.3-2.4-48.5-9.5-70-21.3-1.9 3-5.301 10.101-2.101 21.601 21.3.2 42.1 22.1 45.7 44 14.7-20.8 48.3-34.301 70.5-15.601 13.2 9.9 25.1 30.9 23.5 48.2 4.2 1.1 121.7 17.6 188 .5 62.7-17.4 43.2-11.6 42.7-24.8-.6-13.1 16.3-39 9.9-50.1-5.5-9.6.1-24.3-7.5-32.9-69.1 8.9-134.299 59.3-206.199 33.9l.5-1.5c74.9 20 136.1-42.899 207.2-48.199 7.1-31.3-17.8-57.701-37.1-91.101zM79.206 382.994c-11.1-.063-22.132 4.324-27.379 13.308-13 21.9-3.3 54.4 20.6 54.7 18.6 3.1 38.1-5.801 41.5-25.401 4.1-15.8-9.4-35.4-22-40.5-4.022-1.378-8.377-2.083-12.72-2.107zm95.524 19.73c-14.182-.04-29.179 11.74-34.604 22.678-11 22.7 10.7 48 35.3 47.1 18-.4 33.4-18.1 32.5-31.5-.6-15.7-12.2-33.3-27.2-37.5a23.39 23.39 0 0 0-5.996-.778z"/></svg>\n';
const updateFade = () => {
const bar = D.getElementById('qr--bar');
if (!bar) return;
const max = bar.scrollWidth - bar.clientWidth;
bar.classList.toggle('jhfix-more-l', max > 2 && bar.scrollLeft > 2);
bar.classList.toggle('jhfix-more-r', max > 2 && bar.scrollLeft < max - 2);
};
on(D, 'scroll', e => { if (e.target && e.target.id === 'qr--bar') updateFade(); }, true);
on(W, 'resize', updateFade);
const setFull = on => {
H.classList.toggle('jhfix-input-full', !!on && FEAT.inputFit);
if (vhHook) vhHook();
const b = D.getElementById(FULL_ID); if (b) b.className = 'interactable fa-solid ' + (H.classList.contains('jhfix-input-full') ? 'fa-compress' : 'fa-expand');
const c = D.getElementById('chat'); if (c && !on) W.setTimeout(() => { c.scrollTop = c.scrollHeight; }, 60);
};
const ensureFull = () => {
if (wiped) return;
const holder = D.getElementById('rightSendForm');
if (!holder || D.getElementById(FULL_ID)) return;
const b = D.createElement('div');
b.id = FULL_ID; b.className = 'interactable fa-solid fa-expand'; b.tabIndex = 0; b.title = '放大 / 收回输入框（Ctrl+Shift+F，Esc 收回）';
['mousedown', 'touchstart'].forEach(t => b.addEventListener(t, ev => { if (D.activeElement && D.activeElement.id === 'send_textarea') ev.preventDefault(); }, { passive: false }));
b.addEventListener('touchend', ev => { if (D.activeElement && D.activeElement.id === 'send_textarea') { ev.preventDefault(); setFull(!H.classList.contains('jhfix-input-full')); } });
b.addEventListener('click', () => setFull(!H.classList.contains('jhfix-input-full')));
holder.insertBefore(b, holder.firstChild);
};
const applyInput = () => { H.classList.toggle('jhfix-input', FEAT.inputFit); if (!FEAT.inputFit) setFull(false); };
applyInput(); featHooks.inputFit = applyInput;
on(D, 'keydown', ev => {
if (ev.key === 'Escape' && H.classList.contains('jhfix-input-full')) { setFull(false); return; }
if (FEAT.inputFit && (ev.ctrlKey || ev.metaKey) && ev.shiftKey && !ev.altKey && (ev.key === 'F' || ev.key === 'f')) {
ev.preventDefault(); ev.stopPropagation();
const on = !H.classList.contains('jhfix-input-full');
setFull(on);
if (on) D.getElementById('send_textarea')?.focus();
}
}, true);
if (typeof eventOn === 'function' && typeof tavern_events === 'object' && tavern_events.GENERATION_STARTED) eventOn(tavern_events.GENERATION_STARTED, () => setFull(false));
cleanups.push(() => { H.classList.remove('jhfix-input', 'jhfix-input-full'); D.getElementById(FULL_ID)?.remove(); });
const ZEN_KEY = 'jhfix-zen', ZEN_POS = 'jhfix-zen-pos', SEAL = 44;
const lsGet = k => { try { return W.localStorage.getItem(k); } catch (e) { return null; } };
const lsSet = (k, v) => { try { W.localStorage.setItem(k, v); } catch (e) { /* 存不了就只管这一次 */ } };
let zenOn = lsGet(ZEN_KEY) === '1';
let zenPos = { x: 1, y: .78 };
try { const p = JSON.parse(lsGet(ZEN_POS) || 'null'); if (p && p.y >= 0 && p.y <= 1) zenPos = { x: p.x >= 0 && p.x <= 1 ? p.x : p.side === 'l' ? 0 : 1, y: p.y }; } catch (e) { /* 用默认位置 */ }
const placeSeal = () => {
const el = D.getElementById('jhfix-zen-seal'); if (!el) return;
const vw = W.innerWidth, vh = W.innerHeight, hid = H.classList.contains('jhfix-zen-hide');
const tb = D.getElementById('top-bar'), fs = D.getElementById('form_sheld');
const lo = hid || !tb ? 8 : tb.getBoundingClientRect().bottom + 8;
const hi = Math.max(lo, (hid || !fs || !fs.offsetHeight ? vh : fs.getBoundingClientRect().top) - SEAL - 8);
el.style.left = Math.round(Math.min(vw - SEAL - 8, Math.max(8, zenPos.x * (vw - SEAL)))) + 'px';
el.style.top = Math.round(Math.min(hi, Math.max(lo, zenPos.y * (vh - SEAL)))) + 'px';
};
const zenSwap = hide => {
const c = D.getElementById('chat'), sh = D.getElementById('sheld'), fs = D.getElementById('form_sheld');
let pt = 0, pb = 0;
if (hide && c && sh) {
const cs = W.getComputedStyle(c), r = sh.getBoundingClientRect();
pt = (parseFloat(cs.paddingTop) || 0) + Math.max(0, r.top);
pb = (parseFloat(cs.paddingBottom) || 0) + Math.max(0, W.innerHeight - r.bottom) + (fs ? fs.offsetHeight : 0) + 8;
}
let anchor = null, at = 0, bottom = false;
if (c && sh) {
bottom = c.scrollHeight - c.scrollTop - c.clientHeight < 4;
const ref = Math.max(0, c.getBoundingClientRect().top) + 1;
const first = list => { for (const e of list) { const b = e.getBoundingClientRect(); if (b.height > 0 && b.bottom > ref) return e; } return null; };
const m = first(c.querySelectorAll(':scope > .mes'));
anchor = m && (first(m.querySelectorAll('.mes_text > *')) || m);
if (anchor) at = anchor.getBoundingClientRect().top;
}
H.classList.toggle('jhfix-zen-hide', hide);
if (vhHook) vhHook();
if (c) ['padding-top', 'padding-bottom'].forEach((k, i) => { if (hide) c.style.setProperty(k, (i ? pb : pt) + 'px', 'important'); else c.style.removeProperty(k); });
if (c) {
if (bottom) { if (c.scrollHeight - c.scrollTop - c.clientHeight >= 4) c.scrollTop = c.scrollHeight; }
else if (anchor && anchor.isConnected) { const d = anchor.getBoundingClientRect().top - at; if (Math.abs(d) > .5) c.scrollTop += d; }
}
};
const applyZen = () => {
const was = H.classList.contains('jhfix-zen-hide'), live = FEAT.zen && zenOn;
H.classList.toggle('jhfix-zen', !!FEAT.zen);
if (live && !was) {
if (H.classList.contains('jhfix-input-full')) setFull(false);
const ta = D.getElementById('send_textarea'); if (ta && D.activeElement === ta) ta.blur();
[...D.querySelectorAll('.drawer-content.openDrawer:not(.pinnedOpen)')].filter(el => {
const r = el.getBoundingClientRect(), cs = W.getComputedStyle(el);
return r.width > 40 && r.height > 40 && cs.visibility !== 'hidden' && cs.display !== 'none' && r.bottom > 0 && r.top < W.innerHeight && r.right > 0 && r.left < W.innerWidth;
}).forEach(el => { const t = el.closest('.drawer') && el.closest('.drawer').querySelector(':scope > .drawer-toggle'); if (t) t.click(); });
}
if (was !== live) zenSwap(live);
placeSeal();
const sl = D.getElementById('jhfix-zen-seal'); if (sl) sl.className = 'fa-solid ' + (live ? 'fa-compress' : 'fa-expand');
};
const ensureZen = () => {
if (wiped) return;
if (!D.getElementById('jhfix-zen-seal')) {
const el = D.createElement('div'); el.id = 'jhfix-zen-seal'; el.className = 'fa-solid fa-expand'; el.title = '点：收起 / 唤回顶栏和输入栏；按住可拖动';
let sx = 0, sy = 0, ox = 0, oy = 0, moved = false, pid = null;
el.addEventListener('pointerdown', ev => { pid = ev.pointerId; moved = false; sx = ev.clientX; sy = ev.clientY; const b = el.getBoundingClientRect(); ox = sx - b.left; oy = sy - b.top; try { el.setPointerCapture(pid); } catch (e) { /* 不支持就算了 */ } ev.preventDefault(); });
el.addEventListener('pointermove', ev => {
if (ev.pointerId !== pid) return;
if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 8) return;
moved = true; el.classList.add('jhfix-drag');
el.style.left = Math.min(W.innerWidth - SEAL - 2, Math.max(2, ev.clientX - ox)) + 'px';
el.style.top = Math.min(W.innerHeight - SEAL - 2, Math.max(2, ev.clientY - oy)) + 'px';
});
const up = ev => {
if (ev.pointerId !== pid) return; pid = null; el.classList.remove('jhfix-drag');
if (moved) {
const b = el.getBoundingClientRect();
const f = (v, max) => Math.min(1, Math.max(0, (parseFloat(v) || 0) / Math.max(1, max - SEAL)));
zenPos = { x: f(el.style.left, W.innerWidth), y: f(el.style.top, W.innerHeight) };
lsSet(ZEN_POS, JSON.stringify(zenPos)); placeSeal();
} else if (ev.type === 'pointerup') { zenOn = !zenOn; lsSet(ZEN_KEY, zenOn ? '1' : '0'); applyZen(); }
};
el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
D.body.appendChild(el);
}
applyZen();
};
ensureZen(); featHooks.zen = ensureZen;
[1500, 4000].forEach(ms => W.setTimeout(ensureZen, ms));
on(W, 'resize', () => { if (H.classList.contains('jhfix-zen-hide')) { zenSwap(false); zenSwap(true); } placeSeal(); });
on(W, 'orientationchange', () => W.setTimeout(placeSeal, 300));
cleanups.push(() => { H.classList.remove('jhfix-zen', 'jhfix-zen-hide'); if (H.classList.contains('jhfix-zen-hide')) zenSwap(false); D.getElementById('jhfix-zen-seal')?.remove(); });
const ensureToggle = () => {
if (wiped) return;
const holder = D.getElementById('leftSendForm');
if (!holder) return;
let btn = D.getElementById(TOGGLE_ID);
if (!btn) {
btn = D.createElement('div');
btn.id = TOGGLE_ID;
btn.className = 'interactable';
btn.tabIndex = 0;
btn.title = `快捷按钮（美化助手 v${VERSION}）`;
btn.innerHTML = POUCH_SVG;
btn.addEventListener('click', () => {
const open = H.classList.contains('jhfix-qr-closed');
applyOpen(open);
try { W.localStorage.setItem(STORE_KEY, open ? '1' : '0'); } catch (e) { /* 存不了就只管这次 */ }
});
holder.appendChild(btn);
}
const bar = D.getElementById('qr--bar');
btn.classList.toggle('jhfix-empty', !bar || !bar.querySelector('.qr--button'));
updateFade();
ensureFull();
};
ensureToggle();
const form = D.getElementById('send_form');
if (form) {
const mo = new W.MutationObserver(() => ensureToggle());
mo.observe(form, { childList: true, subtree: true });
cleanups.push(() => mo.disconnect());
}
cleanups.push(() => D.getElementById(TOGGLE_ID)?.remove());
on(D.getElementById('form_sheld') || D, 'wheel', e => {
const bar = e.target && e.target.closest ? e.target.closest('#qr--bar') : null;
if (!bar || bar.scrollWidth <= bar.clientWidth) return;
if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
bar.scrollLeft += e.deltaY;
e.preventDefault();
}, { passive: false, capture: true });
let nameAlias = null, impBusy = false;
const syncTheme = () => {
const sel = D.getElementById('themes');
const cur = W.SillyTavern?.getContext?.()?.powerUserSettings?.theme;
if (!sel || !cur || sel.value === cur) return;
if ([...sel.options].some(o => o.value === cur)) sel.value = cur;
};
syncTheme();
const themesSel = D.getElementById('themes');
if (themesSel) {
let known = new Set([...themesSel.options].map(o => o.value));
const pickNew = () => {
const now = [...themesSel.options].map(o => o.value);
const added = now.filter(v => !known.has(v));
known = new Set(now);
if (impBusy) return;
if (FEAT.autoTheme && added.length === 1 && known.size > 1) {
themesSel.value = added[0];
themesSel.dispatchEvent(new W.Event('change', { bubbles: true }));
try { W.toastr.success(added[0], '已换上刚导入的主题'); } catch (e) { /* 忽略 */ }
}
};
new W.MutationObserver(() => W.setTimeout(pickNew, 80)).observe(themesSel, { childList: true });
const tmo = new W.MutationObserver(() => W.setTimeout(syncTheme, 50));
tmo.observe(themesSel, { childList: true });
cleanups.push(() => tmo.disconnect());
}
on(D, 'pointerdown', ev => { if (ev.target && ev.target.closest && ev.target.closest('#themes, #ui-preset-delete-button')) syncTheme(); }, true);
const REAPPLY_KEY = 'jhfix-theme-reapply';
const themeGone = new Set();
const impHdr = () => { try { return W.SillyTavern.getContext().getRequestHeaders(); } catch (e) { return { 'Content-Type': 'application/json' }; } };
const impSize = o => { const n = new W.Blob([JSON.stringify(o, null, 4)]).size; return n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(2)} MB`; };
const impTell = (kind, msg, title) => { try { W.toastr[kind](msg, title || '', { timeOut: 5000 }); } catch (e) { /* 忽略 */ } };
const impAsk = (name, oldSize, newSize, altName, ext) => new Promise(resolve => {
const el = (tag, cls, txt) => { const e = D.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; };
const dlg = el('dialog', 'popup jhfix-imp'), body = el('div', 'popup-body'), cont = el('div', 'popup-content'), ctl = el('div', 'popup-controls');
const done = r => { try { dlg.close(); } catch (e) { /* 已经关了 */ } dlg.remove(); resolve(r); };
const rows = el('div', 'jhfix-imp-rows');
[['现有的', oldSize], ['要导入的', newSize]].forEach(([k, v]) => { rows.append(el('span', '', k), el('b', '', v)); });
cont.append(el('h3', '', '已经有同名的主题'), el('b', '', name), rows);
if (ext) cont.append(el('small', '', '新的这份会从外部网址加载样式'));
const btn = (txt, r, cls, tip) => { const b = el('div', 'menu_button ' + cls, txt); b.tabIndex = 0; if (tip) b.title = tip; b.addEventListener('click', () => done(r)); b.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); done(r); } }); return b; };
ctl.append(btn('覆盖', 'over', 'popup-button-ok', '用新的换掉现有的，马上换上'), btn(`另存为「${altName}」`, 'rename', '', '两份都留着'), btn('取消', '', 'popup-button-cancel'));
body.append(cont, ctl); dlg.append(body);
dlg.addEventListener('cancel', ev => { ev.preventDefault(); done(''); });
D.body.append(dlg);
try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); }
});
let impPassing = false;
const impPass = inp => { impPassing = true; try { inp.dispatchEvent(new W.Event('change', { bubbles: true })); } finally { impPassing = false; } };
const impSwap = async (inp, parsed, name) => {
const sel = D.getElementById('themes'), upd = D.getElementById('ui-preset-update-button');
const puS = W.SillyTavern?.getContext?.()?.powerUserSettings;
if (!sel || !upd || !puS) return false;
const has = n => [...sel.options].some(o => o.value === n);
const sleep = ms => new Promise(r => W.setTimeout(r, ms));
const tmp = `${name} 换新中${Date.now() % 100000}`;
const dropToast = () => D.querySelectorAll('#toast-container .toast').forEach(t => { if ((t.textContent || '').includes(tmp)) t.remove(); });
const dropTmp = async () => {
try { await W.fetch('/api/themes/delete', { method: 'POST', headers: impHdr(), body: JSON.stringify({ name: tmp }) }); } catch (e) { /* 留着也只是多一个文件 */ }
[...sel.options].filter(o => o.value === tmp).forEach(o => o.remove());
dropToast();
};
const back = puS.theme;
impBusy = true; nameAlias = { tmp, real: name };
let ok = false;
try {
const dt = new W.DataTransfer();
dt.items.add(new W.File([JSON.stringify(Object.assign({}, parsed, { name: tmp }))], tmp + '.json', { type: 'application/json' }));
inp.files = dt.files;
impPass(inp);
for (let i = 0; i < 1200 && !has(tmp); i++) { await sleep(100); if (i > 80 && !D.querySelector('dialog.popup[open]')) break; }
dropToast();
if (!has(tmp)) return false;
sel.value = tmp; sel.dispatchEvent(new W.Event('change', { bubbles: true }));
puS.theme = name;
if (!has(name)) { const o = D.createElement('option'); o.value = name; o.textContent = name; sel.append(o); }
sel.value = name;
upd.click();
const want = typeof parsed.custom_css === 'string' ? parsed.custom_css : null;
for (let i = 0; i < 40 && !ok; i++) {
await sleep(250);
try {
const r = await W.fetch('/api/settings/get', { method: 'POST', headers: impHdr(), body: '{}', cache: 'no-cache' });
const t = r.ok ? ((await r.json()).themes || []).find(x => x && x.name === name) : null;
ok = !!t && (want === null || t.custom_css === want);
} catch (e) { /* 再等等 */ }
}
await sleep(300);
return ok;
} catch (e) {
console.warn('[美化助手] 不刷新覆盖没成，改用刷新', e);
return false;
} finally {
await dropTmp();
nameAlias = null;
const final = ok ? name : (has(back) ? back : name);
if (has(final)) { puS.theme = final; sel.value = final; sel.dispatchEvent(new W.Event('change', { bubbles: true })); }
themeGone.delete(name);
inp.value = '';
W.setTimeout(() => { impBusy = false; }, 400);
if (ok) impTell('success', '不用刷新', `「${name}」已换成新的`);
}
};
const impHandle = async (inp, file) => {
let parsed = null;
try { parsed = JSON.parse(await file.text()); } catch (e) { /* 不是合法的主题文件：让酒馆自己报错 */ }
const name = parsed && typeof parsed.name === 'string' ? parsed.name : '';
const sel = D.getElementById('themes'), has = n => !!sel && [...sel.options].some(o => o.value === n);
if (!name || (!has(name) && !themeGone.has(name))) return impPass(inp);
let old = null, read = false;
try {
const r = await W.fetch('/api/settings/get', { method: 'POST', headers: impHdr(), body: '{}', cache: 'no-cache' });
if (r.ok) { old = ((await r.json()).themes || []).find(t => t && t.name === name) || null; read = true; }
} catch (e) { /* 读不到就交回酒馆 */ }
if (!read) return impPass(inp);
const save = async obj => { const r = await W.fetch('/api/themes/save', { method: 'POST', headers: impHdr(), body: JSON.stringify(obj) }); if (!r.ok) throw new Error('酒馆没存上（' + r.status + '）'); };
const reload = n => { lsSet(REAPPLY_KEY, n); inp.value = ''; impTell('success', '页面马上刷新一次', `「${n}」已换成新的`); W.setTimeout(() => W.location.reload(), 900); };
if (!old) { if (await impSwap(inp, parsed, name)) return; await save(parsed); return reload(name); }
const next = {};
Object.keys(old).forEach(k => { next[k] = Object.prototype.hasOwnProperty.call(parsed, k) ? parsed[k] : old[k]; });
Object.keys(parsed).forEach(k => { if (!(k in next)) next[k] = parsed[k]; });
if (JSON.stringify(next) === JSON.stringify(old)) { inp.value = ''; return impTell('info', '内容和现有的完全一样，不用再导入', `「${name}」重复了`); }
let alt = name;
for (let i = 2; has(alt) || themeGone.has(alt); i++) alt = `${name} (${i})`;
const pick = await impAsk(name, impSize(old), impSize(next), alt, typeof next.custom_css === 'string' && next.custom_css.includes('@import'));
if (pick === 'over') { if (await impSwap(inp, next, name)) return; await save(next); return reload(name); }
if (pick === 'rename') {
const dt = new W.DataTransfer();
dt.items.add(new W.File([JSON.stringify(Object.assign({}, parsed, { name: alt }), null, 4)], alt + '.json', { type: 'application/json' }));
inp.files = dt.files;
return impPass(inp);
}
inp.value = '';
};
on(D, 'change', ev => {
const inp = ev.target;
if (impPassing || !inp || inp.id !== 'ui_preset_import_file') return;
const file = inp.files && inp.files[0];
if (!file) return;
ev.stopImmediatePropagation();
impHandle(inp, file).catch(err => { inp.value = ''; impTell('error', String(err && err.message || err), '主题没导入'); });
}, true);
(() => {
const n = lsGet(REAPPLY_KEY);
if (!n) return;
try { W.localStorage.removeItem(REAPPLY_KEY); } catch (e) { /* 忽略 */ }
const sel = D.getElementById('themes');
if (!sel || ![...sel.options].some(o => o.value === n)) return;
sel.value = n;
sel.dispatchEvent(new W.Event('change', { bubbles: true }));
impTell('success', n, '已换上新导入的主题');
})();
on(D, 'focusin', ev => { if (ev.target && ev.target.id === 'themes') syncTheme(); }, true);
const rgbOf = str => { const m = String(str).match(/[\d.]+/g); return m && m.length >= 3 ? m.map(Number) : null; };
const lum = c => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const over = (top, a, base) => [0, 1, 2].map(i => top[i] * a + base[i] * (1 - a));
const gradAvg = img => {
if (!img || img === 'none' || !/gradient/.test(img)) return null;
const g = img.replace(/url\("[^"]*"\)/g, '').replace(/url\([^)]*\)/g, '');
const cols = [...g.matchAll(/rgba?\(([^)]+)\)/g)].map(m => m[1].split(',').map(Number));
if (!cols.length) return null;
let sa = 0; const sc = [0, 0, 0];
for (const c of cols) { const a = c[3] === undefined ? 1 : c[3]; sa += a; sc[0] += c[0] * a; sc[1] += c[1] * a; sc[2] += c[2] * a; }
if (sa <= 0) return null;
return [sc[0] / sa, sc[1] / sa, sc[2] / sa, sa / cols.length];
};
const pageBase = () => { const c = rgbOf(W.getComputedStyle(D.body).color) || [230, 230, 230]; return lum(c) > 0.4 ? [22, 24, 28] : [240, 242, 238]; };
let memo = new WeakMap();
const layerOf = (e, win) => {
const cs = win.getComputedStyle(e); const L = [];
const g = gradAvg(cs.backgroundImage); if (g && g[3] > 0.02) L.push(g);
const c = rgbOf(cs.backgroundColor); if (c && (c[3] === undefined || c[3] > 0.02)) L.push(c);
return L;
};
const bgUnder = (el, stop, base, win = W) => {
const chain = [];
let e = el, hit = null;
for (; e && e !== stop.parentElement; e = e.parentElement) { if (memo.has(e)) { hit = memo.get(e); break; } chain.push(e); }
let bg = hit ? hit : Object.assign([...base], { sure: base.sure || 0 });
for (let i = chain.length - 1; i >= 0; i--) {
let clear = 1 - (bg.sure || 0), out = [...bg];
for (const l of layerOf(chain[i], win).reverse()) { const al = l[3] === undefined ? 1 : l[3]; out = over(l, al, out); clear *= 1 - al; }
out.sure = 1 - clear; memo.set(chain[i], out); bg = out;
}
return bg;
};
const toHsl = ([r, g, b]) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let h = 0, sa = 0; const l = (mx + mn) / 2;
if (mx !== mn) { const d = mx - mn; sa = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; } return [h, sa, l]; };
const fromHsl = ([h, sa, l]) => { if (!sa) return [l * 255, l * 255, l * 255]; const q = l < .5 ? l * (1 + sa) : l + sa - l * sa, p = 2 * l - q;
const f = t => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; }; return [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255]; };
const readableLike = (fg, bg) => {
const up = lum(bg) < 0.35;
let [h, sa, l] = toHsl(fg);
for (let i = 0; i < 40; i++) { const c = fromHsl([h, sa, l]); if (ratio(c, bg) >= 4.5) return c.map(Math.round); l = Math.max(0, Math.min(1, l + (up ? .025 : -.025))); }
return up ? [236, 232, 222] : [30, 32, 36];
};
const fixIn = (root, win, stop, base) => {
const els = [...root.querySelectorAll('*')].slice(0, 400);
const opMemo = new Map();
const opOf = e => {
if (!e || e === stop.parentElement) return [1, null];
if (opMemo.has(e)) return opMemo.get(e);
const o = parseFloat(win.getComputedStyle(e).opacity);
const [pop, pf] = opOf(e.parentElement);
const r = o < 1 ? [pop * o, (!pf || o < pf[1]) ? [e, o] : pf] : [pop, pf];
opMemo.set(e, r); return r;
};
const colors = [], faints = new Set();
for (const el of els) {
if (el.dataset.jhfixColor) continue;
if (el.closest && el.closest('.ch_name, .mes_buttons, .mesIDDisplay, .tokenCounterDisplay, .mes_timer, .swipes-counter')) continue;
if (!el.childNodes || ![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
const cs = win.getComputedStyle(el);
const fg = rgbOf(cs.color);
if (!fg) continue;
const [op, faint] = opOf(el);
if (op < 0.6 && op >= 0.15 && faint && faint[1] >= 0.15 && !faint[0].dataset.jhfixOpacity) faints.add(faint[0]);
const bg = bgUnder(el, stop, base, win);
if (bg.sure < 0.5) continue;
const shown = over(fg, fg[3] === undefined ? 1 : fg[3], bg);
if (ratio(shown, bg) >= 4.5) continue;
colors.push([el, readableLike(fg, bg)]);
}
faints.forEach(f => { f.style.setProperty('opacity', '1', 'important'); f.dataset.jhfixOpacity = '1'; });
for (const [el, pick] of colors) {
el.dataset.jhfixOrig = (el.style.getPropertyValue('color') || '') + '|' + (el.style.getPropertyPriority('color') || '');
el.style.setProperty('color', `rgb(${pick.join(', ')})`, 'important');
el.dataset.jhfixColor = '1';
}
};
const fixFields = (root, win, stop, base) => {
const todo = [];
root.querySelectorAll('textarea, input[type="text"], input:not([type])').forEach(el => {
const bg = bgUnder(el, stop, base, win);
const dark = [30, 32, 36], light = [236, 232, 222];
const pick = ratio(dark, bg) >= ratio(light, bg) ? dark : light;
const fg = rgbOf(win.getComputedStyle(el).color);
todo.push([el, pick, !!(fg && ratio(over(fg, fg[3] === undefined ? 1 : fg[3], bg), bg) < 4.5)]);
});
for (const [el, pick, low] of todo) {
el.style.setProperty('--jhfix-ph', `rgb(${pick.join(', ')})`);
el.setAttribute('data-jhfix-ph', '');
if (low) el.style.setProperty('color', `rgb(${pick.join(', ')})`, 'important');
}
};
const GAN = '甲乙丙丁戊己庚辛壬癸', ZHI = '子丑寅卯辰巳午未申酉戌亥', NUM = '〇一二三四五六七八九十';
const MON = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const parseTs = t => {
let m = t.match(/([A-Za-z]{3})[a-z]*\.? (\d{1,2}),? (\d{4})[ ,]+(\d{1,2}):(\d{2})\s*([ap]\.?m\.?)?/i);
if (m) {
const mo = MON.indexOf(m[1].toLowerCase()); if (mo < 0) return null;
let h = +m[4]; const ap = (m[6] || '').toLowerCase();
if (ap.startsWith('p') && h < 12) h += 12; if (ap.startsWith('a') && h === 12) h = 0;
return { y: +m[3], mo: mo + 1, d: +m[2], h, mi: +m[5] };
}
m = t.match(/(\d{4})[年\/.-](\d{1,2})[月\/.-](\d{1,2})日?[ T]*(\d{1,2}):(\d{2})/);
return m ? { y: +m[1], mo: +m[2], d: +m[3], h: +m[4], mi: +m[5] } : null;
};
const cnNum = n => n <= 10 ? NUM[n] : n < 20 ? '十' + NUM[n - 10] : (n % 10 ? NUM[Math.floor(n / 10)] + '十' + NUM[n % 10] : NUM[n / 10] + '十');
const cnDay = d => d <= 10 ? '初' + NUM[d] : d < 20 ? '十' + NUM[d - 10] : d === 20 ? '二十' : d < 30 ? '廿' + NUM[d - 20] : d === 30 ? '三十' : '卅' + NUM[d - 30];
const fmtCn = ({ y, mo, d, h, mi }) => {
const k = ((y - 4) % 60 + 60) % 60;
const ke = Math.floor(mi / 15);
return `${GAN[k % 10]}${ZHI[k % 12]}年${cnNum(mo)}月${cnDay(d)} ${ZHI[Math.floor(((h + 1) % 24) / 2)]}${h % 2 ? '初' : '正'}${ke ? NUM[ke] + '刻' : ''}`;
};
const cnRecent = () => {
D.querySelectorAll('.welcomeRecent .chatDate').forEach(el => {
if (!FEAT.cnTime) { el.removeAttribute('data-jh-cn'); return; }
if (el.hasAttribute('data-jh-cn')) return;
const src = (el.getAttribute('title') || '') + ' ' + (el.textContent || '');
let p = parseTs(src);
if (!p) { const m = src.match(/(\d{4})[年\/.-](\d{1,2})[月\/.-](\d{1,2})/); if (m) p = { mo: +m[2], d: +m[3] }; }
if (p && p.mo >= 1 && p.mo <= 12 && p.d >= 1 && p.d <= 31) el.setAttribute('data-jh-cn', `${cnNum(p.mo)}月${cnDay(p.d)}`);
});
};
cleanups.push(() => D.querySelectorAll('.welcomeRecent .chatDate[data-jh-cn]').forEach(el => el.removeAttribute('data-jh-cn')));
const cnInt = n => {
if (!(n >= 0) || n >= 10000) return String(n);
if (n === 0) return '〇';
const U = ['', '十', '百', '千'], d = String(n).split('').map(Number); let out = '', zero = false;
d.forEach((x, i) => { if (x === 0) { zero = true; return; } if (zero && out) out += '零'; zero = false; out += NUM[x] + U[d.length - 1 - i]; });
return out.replace(/^一十/, '十');
};
const cnFloor = mes => {
const el = mes && mes.querySelector && mes.querySelector('.mesIDDisplay'); if (!el) return;
const m = (el.textContent || '').match(/\d+/);
const num = n => n < 100 ? cnInt(n) : String(n).split('').map(x => +x ? NUM[+x] : '〇').join('');
const v = FEAT.cnTime && m ? '第' + num(+m[0]) + '回' : null;
if (v) { if (el.getAttribute('data-jh-cn') !== v) { el.setAttribute('data-jh-cn', v); el.setAttribute('data-jh-len', String(Math.min(6, v.length))); } } else { el.removeAttribute('data-jh-cn'); el.removeAttribute('data-jh-len'); }
const tm = mes.querySelector('.mes_timer');
if (tm) {
const s = (tm.textContent || '').match(/([\d.]+)\s*s/);
const t = FEAT.cnTime && s ? num(Math.max(1, Math.round(+s[1]))) + '息' : null;
if (t) { if (tm.getAttribute('data-jh-cn') !== t) tm.setAttribute('data-jh-cn', t); } else tm.removeAttribute('data-jh-cn');
}
};
const cnTime = mes => {
cnFloor(mes);
const ts = mes && mes.querySelector && mes.querySelector('.timestamp'); if (!ts) return;
const av = mes.querySelector('.mesAvatarWrapper .avatar');
const put = v => {
if (v) ts.setAttribute('data-jh-cn', v); else ts.removeAttribute('data-jh-cn');
if (av) { const [d1, d2] = v ? v.replace(/^.*年/, '').split(' ') : []; if (v) { av.setAttribute('data-jh-d1', d1); av.setAttribute('data-jh-d2', d2 || ''); } else { av.removeAttribute('data-jh-d1'); av.removeAttribute('data-jh-d2'); } }
};
if (!FEAT.cnTime) { put(null); delete ts.dataset.jhSrc; return; }
const src = (ts.textContent || '').trim();
if (ts.dataset.jhSrc === src) return;
ts.dataset.jhSrc = src;
const p = parseTs(src);
put(p ? fmtCn(p) : null);
};
featHooks.cnTime = () => { cnRecent(); D.querySelectorAll('#chat .mes').forEach(m => { const ts = m.querySelector('.timestamp'); if (ts) delete ts.dataset.jhSrc; cnTime(m); }); };
cleanups.push(() => { D.querySelectorAll('#chat .timestamp[data-jh-src]').forEach(ts => { ts.removeAttribute('data-jh-cn'); delete ts.dataset.jhSrc; }); D.querySelectorAll('#chat .avatar[data-jh-d1]').forEach(a => { a.removeAttribute('data-jh-d1'); a.removeAttribute('data-jh-d2'); }); D.querySelectorAll('#chat .mesIDDisplay[data-jh-cn]').forEach(e => e.removeAttribute('data-jh-cn')); });
const shortOf = mes => {
if (!mes || !mes.getAttribute) return;
const t = mes.getAttribute('is_user') === 'true' && mes.querySelector('.mes_text');
const yes = !!t && (t.textContent || '').trim().length <= 60 && !t.querySelector('img, pre, iframe, details, table, video, audio');
if (yes) { if (!mes.hasAttribute('data-jh-short')) mes.setAttribute('data-jh-short', ''); } else if (mes.hasAttribute('data-jh-short')) mes.removeAttribute('data-jh-short');
};
cleanups.push(() => D.querySelectorAll('#chat .mes[data-jh-short]').forEach(m => m.removeAttribute('data-jh-short')));
const fixMes = (mes, keepMemo) => {
if (wiped) return;
cnTime(mes); verseOf(mes); shortOf(mes);
if (!FEAT.fixer || W.getComputedStyle(H).getPropertyValue('--xp-acc').trim()) return;
if (!keepMemo) memo = new WeakMap();
const mt = mes && (mes.querySelector('.mes_block') || mes.querySelector('.mes_text'));
if (!mt) return;
const base = pageBase();
const stopAt = D.getElementById('chat') || mes;
fixIn(mt, W, stopAt, base);
fixFields(mt, W, stopAt, base);
mt.querySelectorAll('iframe').forEach(fr => {
const run = () => {
let doc = null;
try { doc = fr.contentDocument; } catch (e) { return; }
if (!doc || !doc.body) return;
const frBg = bgUnder(fr, D.getElementById('chat') || mes, base, W);
fixIn(doc.body, doc.defaultView, doc.body, frBg);
};
run();
if (!fr.dataset.jhfixHooked) {
fr.dataset.jhfixHooked = '1';
let t = 0, mo = null;
const watch = () => {
let doc = null; try { doc = fr.contentDocument; } catch (e) { return; }
if (!doc || !doc.body || !W.MutationObserver) return;
if (mo) mo.disconnect();
mo = new W.MutationObserver(() => { W.clearTimeout(t); t = W.setTimeout(() => { if (fr.isConnected) run(); else mo.disconnect(); }, 800); });
mo.observe(doc.body, { childList: true, subtree: true });
cleanups.push(() => mo && mo.disconnect());
};
fr.addEventListener('load', () => { W.setTimeout(run, 300); watch(); });
W.setTimeout(run, 1500); watch();
}
});
};
const restoreIn = doc => doc.querySelectorAll('[data-jhfix-color]').forEach(el => {
const [v, pr] = (el.dataset.jhfixOrig || '|').split('|');
if (v) el.style.setProperty('color', v, pr); else el.style.removeProperty('color');
delete el.dataset.jhfixColor; delete el.dataset.jhfixOrig;
});
const idle = W.requestIdleCallback ? (fn => W.requestIdleCallback(fn, { timeout: 600 })) : (fn => W.setTimeout(() => fn({ timeRemaining: () => 8 }), 30));
let runId = 0;
const runQueue = (list, redo) => {
const id = ++runId; memo = new WeakMap();
const step = dl => {
if (id !== runId) return;
let n = 0;
while (list.length && (n++ === 0 || dl.timeRemaining() > 4)) {
const m = list.shift(); if (!m.isConnected) continue;
if (redo) { restoreIn(m); m.querySelectorAll('iframe').forEach(fr => { try { if (fr.contentDocument) restoreIn(fr.contentDocument); } catch (e) { /* 跨域的不管 */ } }); }
fixMes(m, true);
}
if (list.length) idle(step);
};
idle(step);
};
const recent = () => [...D.querySelectorAll('#chat .mes')].slice(-40).reverse();
const fixAll = () => runQueue(recent(), false);
const refixAll = () => {
const keep = new Set(recent());
D.querySelectorAll('#chat .mes').forEach(m => { if (!keep.has(m) && m.querySelector('[data-jhfix-color]')) restoreIn(m); });
runQueue([...keep], true);
};
const undoFix = () => {
const undo = doc => {
restoreIn(doc);
doc.querySelectorAll('[data-jhfix-opacity]').forEach(el => { el.style.removeProperty('opacity'); delete el.dataset.jhfixOpacity; });
doc.querySelectorAll('[data-jhfix-ph]').forEach(el => { el.style.removeProperty('--jhfix-ph'); el.removeAttribute('data-jhfix-ph'); });
};
undo(D);
D.querySelectorAll('#chat iframe').forEach(fr => { try { if (fr.contentDocument) undo(fr.contentDocument); } catch (e) { /* 跨域的不管 */ } });
};
cleanups.push(undoFix);
featHooks.fixer = () => { runId++; if (FEAT.fixer) fixAll(); else undoFix(); };
const fixId = id => W.setTimeout(() => fixMes(D.querySelector(`#chat .mes[mesid="${id}"]`)), 300);
if (typeof eventOn === 'function' && typeof tavern_events === 'object') {
for (const ev of ['CHARACTER_MESSAGE_RENDERED', 'USER_MESSAGE_RENDERED', 'MESSAGE_UPDATED', 'MESSAGE_SWIPED']) if (tavern_events[ev]) eventOn(tavern_events[ev], fixId);
if (tavern_events.CHAT_CHANGED) eventOn(tavern_events.CHAT_CHANGED, () => W.setTimeout(fixAll, 800));
}
W.setTimeout(fixAll, 800);
[900, 3000].forEach(ms => W.setTimeout(cnRecent, ms));
let generating = false;
const dirty = new Set(); let tmr = 0;
const dirtyAdd = m => dirty.add(m);
const flushDirty = () => { W.clearTimeout(tmr); const l = [...dirty]; dirty.clear(); l.forEach(m => { if (m.isConnected) fixMes(m); }); };
if (typeof eventOn === 'function' && typeof tavern_events === 'object') {
let genT = 0;
if (tavern_events.GENERATION_STARTED) eventOn(tavern_events.GENERATION_STARTED, () => { generating = true; H.classList.add('jh-gen'); W.clearTimeout(genT); genT = W.setTimeout(() => done(), 90000); });
const done = () => { W.clearTimeout(genT); generating = false; H.classList.remove('jh-gen'); W.setTimeout(() => { const m = D.querySelector('#chat .mes.last_mes'); if (m) dirtyAdd(m); flushDirty(); }, 300); };
if (tavern_events.GENERATION_ENDED) eventOn(tavern_events.GENERATION_ENDED, done);
if (tavern_events.GENERATION_STOPPED) eventOn(tavern_events.GENERATION_STOPPED, done);
}
cleanups.push(() => H.classList.remove('jh-gen'));
const chatEl = D.getElementById('chat');
if (chatEl) {
const mo2 = new W.MutationObserver(list => {
for (const m of list) {
const t = m.target && m.target.nodeType === 1 ? m.target : m.target && m.target.parentElement;
const mes = t && t.closest ? t.closest('.mes') : null;
if (mes) { dirty.add(mes); shortOf(mes); }
m.addedNodes && m.addedNodes.forEach(n => { if (n.nodeType === 1 && n.classList && n.classList.contains('mes')) { dirty.add(n); shortOf(n); } });
}
if (D.querySelector('#chat .welcomeRecent .chatDate:not([data-jh-cn])')) cnRecent();
if (!dirty.size) return;
W.clearTimeout(tmr);
if (generating) return;
tmr = W.setTimeout(flushDirty, 1200);
});
mo2.observe(chatEl, { childList: true, subtree: true });
cleanups.push(() => { mo2.disconnect(); W.clearTimeout(tmr); });
}
let syncAlpha = () => {};
try {
const BOX_ID = 'jhfix-alpha';
const SLIDERS = [
{ label: '正文底', keys: ['chat_tint_color'] },
{ label: '面板', keys: ['blur_tint_color'] },
{ label: '消息框', keys: ['bot_mes_blur_tint_color', 'user_mes_blur_tint_color'] },
];
const COLOR_PICKERS = { main_text_color: '#main-text-color-picker', italics_text_color: '#italics-color-picker',
underline_text_color: '#underline-color-picker', quote_text_color: '#quote-color-picker', blur_tint_color: '#blur-tint-color-picker',
chat_tint_color: '#chat-tint-color-picker', user_mes_blur_tint_color: '#user-mes-blur-tint-color-picker',
bot_mes_blur_tint_color: '#bot-mes-blur-tint-color-picker', shadow_color: '#shadow-color-picker', border_color: '#border-color-picker' };
const JH_COLORS = {"jianghu": {"night": {"main_text_color": "rgba(236, 230, 216, 1)", "italics_text_color": "rgba(192, 164, 124, 1)", "underline_text_color": "rgba(214, 186, 132, 1)", "quote_text_color": "rgba(222, 190, 132, 1)", "blur_tint_color": "rgba(15, 18, 24, 0.82)", "chat_tint_color": "rgba(46, 34, 22, 0.62)", "user_mes_blur_tint_color": "rgba(40, 33, 26, 0.5)", "bot_mes_blur_tint_color": "rgba(18, 22, 28, 0.42)", "shadow_color": "rgba(0, 0, 0, 0.7)", "border_color": "rgba(200, 168, 112, 0.26)"}, "day": {"main_text_color": "rgba(34, 30, 26, 1)", "italics_text_color": "rgba(30, 84, 98, 1)", "underline_text_color": "rgba(30, 84, 98, 1)", "quote_text_color": "rgba(30, 84, 98, 1)", "blur_tint_color": "rgba(246, 241, 228, 0.9)", "chat_tint_color": "rgba(226, 208, 166, 0.7)", "user_mes_blur_tint_color": "rgba(232, 240, 238, 0.6)", "bot_mes_blur_tint_color": "rgba(255, 252, 244, 0.55)", "shadow_color": "rgba(0, 0, 0, 0)", "border_color": "rgba(60, 48, 34, 0.22)"}}, "qingshan": {"day": {"main_text_color": "rgba(23, 30, 28, 1)", "italics_text_color": "rgba(82, 67, 43, 1)", "underline_text_color": "rgba(37, 76, 60, 1)", "quote_text_color": "rgba(37, 76, 60, 1)", "blur_tint_color": "rgba(214, 213, 194, 0.92)", "chat_tint_color": "rgba(200, 205, 184, 0.7)", "user_mes_blur_tint_color": "rgba(207, 209, 189, 0.55)", "bot_mes_blur_tint_color": "rgba(243, 239, 229, 0.55)", "shadow_color": "rgba(0, 0, 0, 0)", "border_color": "rgba(182, 154, 103, 0.3)"}, "night": {"main_text_color": "rgba(236, 230, 215, 1)", "italics_text_color": "rgba(187, 164, 127, 1)", "underline_text_color": "rgba(155, 171, 163, 1)", "quote_text_color": "rgba(155, 171, 163, 1)", "blur_tint_color": "rgba(23, 30, 28, 0.86)", "chat_tint_color": "rgba(32, 47, 42, 0.62)", "user_mes_blur_tint_color": "rgba(30, 42, 38, 0.6)", "bot_mes_blur_tint_color": "rgba(23, 30, 28, 0.5)", "shadow_color": "rgba(0, 0, 0, 0.7)", "border_color": "rgba(166, 139, 93, 0.3)"}}, "changfeng": {"day": {"main_text_color": "rgba(21, 29, 41, 1)", "italics_text_color": "rgba(93, 68, 32, 1)", "underline_text_color": "rgba(58, 79, 88, 1)", "quote_text_color": "rgba(58, 79, 88, 1)", "blur_tint_color": "rgba(218, 219, 211, 0.92)", "chat_tint_color": "rgba(203, 211, 207, 0.7)", "user_mes_blur_tint_color": "rgba(213, 217, 209, 0.55)", "bot_mes_blur_tint_color": "rgba(242, 240, 233, 0.55)", "shadow_color": "rgba(0, 0, 0, 0)", "border_color": "rgba(194, 140, 85, 0.3)"}, "night": {"main_text_color": "rgba(235, 231, 221, 1)", "italics_text_color": "rgba(193, 160, 120, 1)", "underline_text_color": "rgba(152, 169, 179, 1)", "quote_text_color": "rgba(152, 169, 179, 1)", "blur_tint_color": "rgba(21, 29, 41, 0.86)", "chat_tint_color": "rgba(30, 46, 62, 0.62)", "user_mes_blur_tint_color": "rgba(28, 41, 57, 0.6)", "bot_mes_blur_tint_color": "rgba(21, 29, 41, 0.5)", "shadow_color": "rgba(0, 0, 0, 0.7)", "border_color": "rgba(167, 125, 76, 0.3)"}}, "daoguang": {"day": {"main_text_color": "rgba(15, 17, 15, 1)", "italics_text_color": "rgba(69, 50, 36, 1)", "underline_text_color": "rgba(96, 40, 31, 1)", "quote_text_color": "rgba(96, 40, 31, 1)", "blur_tint_color": "rgba(208, 190, 166, 0.92)", "chat_tint_color": "rgba(203, 177, 147, 0.7)", "user_mes_blur_tint_color": "rgba(214, 202, 185, 0)", "bot_mes_blur_tint_color": "rgba(232, 226, 216, 0.55)", "shadow_color": "rgba(0, 0, 0, 0)", "border_color": "rgba(195, 161, 122, 0.3)"}, "night": {"main_text_color": "rgba(234, 222, 201, 1)", "italics_text_color": "rgba(179, 143, 113, 1)", "underline_text_color": "rgba(172, 144, 144, 1)", "quote_text_color": "rgba(172, 144, 144, 1)", "blur_tint_color": "rgba(23, 21, 22, 0.86)", "chat_tint_color": "rgba(41, 29, 29, 0.62)", "user_mes_blur_tint_color": "rgba(23, 21, 22, 0)", "bot_mes_blur_tint_color": "rgba(23, 21, 22, 0.5)", "shadow_color": "rgba(0, 0, 0, 0.7)", "border_color": "rgba(168, 139, 98, 0.3)"}}, "liuli": {"day": {"main_text_color": "rgba(25, 25, 35, 1)", "italics_text_color": "rgba(99, 52, 68, 1)", "underline_text_color": "rgba(54, 69, 90, 1)", "quote_text_color": "rgba(54, 69, 90, 1)", "blur_tint_color": "rgba(216, 211, 223, 0.92)", "chat_tint_color": "rgba(203, 196, 214, 0.7)", "user_mes_blur_tint_color": "rgba(212, 206, 220, 0.55)", "bot_mes_blur_tint_color": "rgba(241, 238, 243, 0.55)", "shadow_color": "rgba(0, 0, 0, 0)", "border_color": "rgba(155, 139, 117, 0.3)"}, "night": {"main_text_color": "rgba(234, 230, 236, 1)", "italics_text_color": "rgba(171, 151, 200, 1)", "underline_text_color": "rgba(150, 154, 172, 1)", "quote_text_color": "rgba(150, 154, 172, 1)", "blur_tint_color": "rgba(25, 25, 35, 0.86)", "chat_tint_color": "rgba(34, 35, 51, 0.62)", "user_mes_blur_tint_color": "rgba(31, 32, 47, 0.6)", "bot_mes_blur_tint_color": "rgba(25, 25, 35, 0.5)", "shadow_color": "rgba(0, 0, 0, 0.7)", "border_color": "rgba(162, 140, 113, 0.3)"}}, "mozhu": {"day": {"main_text_color": "rgba(15, 15, 17, 1)", "italics_text_color": "rgba(78, 74, 66, 1)", "underline_text_color": "rgba(142, 27, 31, 1)", "quote_text_color": "rgba(142, 27, 31, 1)", "blur_tint_color": "rgba(222, 219, 214, 0.92)", "chat_tint_color": "rgba(208, 204, 199, 0.7)", "user_mes_blur_tint_color": "rgba(236, 233, 228, 0)", "bot_mes_blur_tint_color": "rgba(245, 243, 240, 0.55)", "shadow_color": "rgba(0, 0, 0, 0)", "border_color": "rgba(143, 134, 126, 0.3)"}, "night": {"main_text_color": "rgba(239, 236, 232, 1)", "italics_text_color": "rgba(168, 162, 155, 1)", "underline_text_color": "rgba(215, 88, 91, 1)", "quote_text_color": "rgba(215, 88, 91, 1)", "blur_tint_color": "rgba(15, 15, 17, 0.86)", "chat_tint_color": "rgba(28, 28, 31, 0.62)", "user_mes_blur_tint_color": "rgba(15, 15, 17, 0)", "bot_mes_blur_tint_color": "rgba(15, 15, 17, 0.5)", "shadow_color": "rgba(0, 0, 0, 0.7)", "border_color": "rgba(168, 162, 155, 0.3)"}}};
const JH_PALETTES = [["jianghu", "江湖原色"], ["qingshan", "青山入画"], ["changfeng", "长风万里"], ["daoguang", "刀光血影"], ["liuli", "琉璃夜雨"], ["mozhu", "墨染朱砂"]];
const PIC_TINT = { dark: 'rgba(12, 14, 18, 0.5)', light: 'rgba(250, 245, 232, 0.55)' };
const pu = () => W.SillyTavern?.getContext?.()?.powerUserSettings;
const alphaOf = c => { const m = rgbOf(c); return m ? (m[3] === undefined ? 1 : m[3]) : 1; };
const withAlpha = (c, a) => { const m = rgbOf(c) || [0, 0, 0]; return `rgba(${Math.round(m[0])}, ${Math.round(m[1])}, ${Math.round(m[2])}, ${a})`; };
const reqHeaders = () => { try { return W.SillyTavern.getContext().getRequestHeaders(); } catch (e) { return { 'Content-Type': 'application/json' }; } };
const clone = o => JSON.parse(JSON.stringify(o || null));
const isJh = () => !!W.getComputedStyle(H).getPropertyValue('--jh-bg').trim();
const isDark = () => { const c = rgbOf(W.getComputedStyle(D.body).color) || [0, 0, 0]; return lum(c) > 0.4; };
const themeName = () => { const n = (pu() || {}).theme || ''; return nameAlias && n === nameAlias.tmp ? nameAlias.real : n; };
const fits = (cols, dn) => { const c = cols && rgbOf(cols.blur_tint_color); if (!c) return false; return dn === 'day' ? lum(c) > 0.35 : lum(c) < 0.35; };
let restoring = false, saveT = 0;
const setColor = (key, a, base) => {
const set = pu(); const picker = D.querySelector(COLOR_PICKERS[key]);
if (!set || !picker) return;
const rgba = withAlpha(base || set[key], a);
if (rgba === set[key]) return;
picker.setAttribute('color', rgba);
picker.dispatchEvent(new W.CustomEvent('change', { detail: { rgba } }));
};
const paint = cols => { if (cols) Object.keys(COLOR_PICKERS).forEach(k => { if (cols[k]) setColor(k, alphaOf(cols[k]), cols[k]); }); };
const snapColors = () => { const set = pu() || {}; const o = {}; Object.keys(COLOR_PICKERS).forEach(k => { o[k] = set[k]; }); return o; };
const allThemes = () => readVar('themes') || {};
const allPresets = () => readVar('presets') || {};
const rec = () => allThemes()[themeName()] || { active: 'orig', base: null, own: null, pal: 'jianghu', dn: 'night' };
const putRec = r => { const all = allThemes(); all[themeName()] = r; writeVar({ themes: all }); };
const putPreset = (id, p) => { const all = allPresets(); if (p) all[id] = p; else delete all[id]; writeVar({ presets: all }); };
const cur = () => { if (!FEAT.alpha) return null; const r = rec(); return r.active === 'orig' ? (r.own || null) : allPresets()[r.active] || r.own || null; };
const readPal = () => rec().pal || 'jianghu';
const readDN = () => rec().dn || 'night';
const readMode = () => { let m = (cur() || {}).mode || 'paper'; if (m === 'glass') m = 'paper'; if (m === 'xuan') m = 'none';
return m === 'paper' && isJh() ? 'none' : m; };
const readMtex = () => { if (!FEAT.alpha) return 'none'; const m = (cur() || {}).mtex || (isJh() ? 'paper' : 'none'); return m === 'paper' && !isJh() ? 'none' : m; };
const readCover = () => !!(cur() || {}).cover;
const readCoverA = () => { const a = (cur() || {}).cover_a; return typeof a === 'number' ? a : 100; };
const jhDefault = () => (JH_COLORS && JH_COLORS[readPal()] && JH_COLORS[readPal()][readDN()]) || null;
const palName = id => ((JH_PALETTES || []).find(x => x[0] === id) || [id, id])[1];
const TINT_RGB = { pic: { dark: [12, 14, 18], light: [250, 245, 232] } };
const baseColors = () => (isJh() ? jhDefault() : null) || rec().base || snapColors();
const alphaKeys = { chat: ['chat_tint_color'], panel: ['blur_tint_color'], mes: ['bot_mes_blur_tint_color', 'user_mes_blur_tint_color'] };
const CSS_VAR = { chat_tint_color: '--SmartThemeChatTintColor', blur_tint_color: '--SmartThemeBlurTintColor', bot_mes_blur_tint_color: '--SmartThemeBotMesBlurTintColor', user_mes_blur_tint_color: '--SmartThemeUserMesBlurTintColor' };
const OV_VAR = { chat: ['--jh-ov-chat'], panel: ['--jh-ov-panel'], mes: ['--jh-ov-mes', '--jh-ov-umes'] };
if (!readVar('presets')) {
const set = pu() || {}, tn = themeName();
const oldPic = readVar('chat_pic');
if (oldPic && !readVar('pics')) writeVar({ pics: [{ path: oldPic }] });
const themes = {};
if (tn && (readVar('chat_style') || readVar('cover') || readVar('palette'))) {
themes[tn] = { active: 'orig', base: null, pal: readVar('palette') || 'jianghu', dn: readVar('daynight') || 'night',
own: { mode: readVar('chat_style') || 'paper', pic: oldPic || null, cover: !!readVar('cover'), cover_a: readVar('cover_a') ?? 100,
alpha: { chat: alphaOf(set.chat_tint_color), panel: alphaOf(set.blur_tint_color), mes: alphaOf(set.bot_mes_blur_tint_color) } } };
}
writeVar({ presets: {}, themes });
}
if (!readVar('clean_v1')) {
const all = allThemes();
Object.keys(all).forEach(k => { if (!/江湖/.test(k)) delete all[k]; });
writeVar({ themes: all, clean_v1: true });
}
if (!readVar('mtex_v1')) {
const conv = (p, jh) => {
if (!p || p.mtex) return;
const m = p.mode === 'glass' ? 'paper' : (p.mode || 'paper');
if (p.tex === 'both') p.mtex = m === 'xuan' ? 'xuan' : 'paper';
else if ((m === 'paper' && jh) || m === 'xuan') { p.mtex = m; p.mode = 'none'; p.alpha = p.alpha || {}; if (!(p.alpha.mes >= .88)) p.alpha.mes = .9; }
delete p.tex;
};
const ths = allThemes(), prs = allPresets();
Object.entries(ths).forEach(([k, t]) => conv(t && t.own, /江湖/.test(k)));
Object.values(prs).forEach(p => conv(p, true));
writeVar({ themes: ths, presets: prs, mtex_v1: true });
}
if (!readVar('xp_chat100_v1')) {
const ths = allThemes();
Object.entries(ths).forEach(([k, t]) => { if (/洗牌/.test(k) && t && t.own && t.own.alpha && typeof t.own.alpha.chat === 'number') t.own.alpha.chat = 1; });
writeVar({ themes: ths, xp_chat100_v1: true });
}
const shownAlpha = (sel, fallback) => { const el = D.querySelector(sel); const c = el && rgbOf(W.getComputedStyle(el).backgroundColor); return c ? (c[3] === undefined ? 1 : c[3]) : fallback; };
const freshState = () => {
const set = pu() || {};
const had = H.classList.contains('jh-alpha-ov'); H.classList.remove('jh-alpha-ov');
const alpha = isJh()
? { chat: alphaOf(set.chat_tint_color), panel: alphaOf(set.blur_tint_color), mes: alphaOf(set.bot_mes_blur_tint_color) }
: { chat: W.getComputedStyle(H).getPropertyValue('--xp-acc').trim() ? 1 : shownAlpha('#chat', alphaOf(set.chat_tint_color)),
panel: shownAlpha('.drawer-content', alphaOf(set.blur_tint_color)), mes: shownAlpha('#chat .mes:not([is_user="true"])', alphaOf(set.bot_mes_blur_tint_color)) };
if (had) H.classList.add('jh-alpha-ov');
return { mode: isJh() ? 'none' : 'paper', mtex: isJh() ? 'paper' : 'none', pic: null, cover: false, alpha };
};
const editPreset = fn => {
const r = rec();
if (r.active !== 'orig' && allPresets()[r.active]) { const p = allPresets()[r.active]; fn(p); putPreset(r.active, p); return; }
if (!r.own) { r.own = freshState(); if (!r.base && !isJh()) r.base = snapColors(); }
r.active = 'orig'; fn(r.own); putRec(r);
W.setTimeout(buildPresetSelect, 0);
};
const saveAsPreset = () => {
const prefix = isJh() ? palName(readPal()) : (themeName() || '方案');
const sep = isJh() ? '' : '·';
const names = new Set(Object.values(allPresets()).map(p => p.name));
let n = 1; while (names.has(prefix + sep + n)) n++;
const id = 'p' + Date.now();
putPreset(id, Object.assign(clone(cur() || freshState()), { name: prefix + sep + n }));
const r = rec(); if (!r.base && !isJh()) r.base = snapColors(); r.active = id; putRec(r);
try { W.toastr.success('已存为方案「' + prefix + sep + n + '」', '', { timeOut: 2500 }); } catch (e) { /* 忽略 */ }
buildPresetSelect(); syncAlpha();
};
const OV = [['--jh-ov-chat', '#chat', 'chat'], ['--jh-ov-panel', '.drawer-content', 'panel'], ['--jh-ov-mes', '#chat .mes:not([is_user="true"])', 'mes'], ['--jh-ov-umes', '#chat .mes[is_user="true"]', 'mes']];
const applyOverride = () => {
const p = cur();
const on = !isJh() && !!p;
H.classList.remove('jh-alpha-ov', 'jh-ov-pimg', 'jh-ov-mblock');
if (!on) { OV.forEach(([v]) => H.style.removeProperty(v)); return; }
const mine = ['jh-unify-chat', 'jh-none', 'jh-glass', 'jh-pic', 'jh-bg', 'jh-m-paper', 'jh-m-xuan', 'jh-ppic'].filter(c => H.classList.contains(c));
mine.forEach(c => H.classList.remove(c));
OV.forEach(([v, sel, a]) => {
const el = D.querySelector(sel); if (!el) return;
const c = rgbOf(W.getComputedStyle(el).backgroundColor); if (!c) return;
const xpChat = a === 'chat' && !!W.getComputedStyle(H).getPropertyValue('--xp-acc').trim();
const al = typeof (p.alpha || {})[a] === 'number' ? p.alpha[a] : xpChat ? 1 : (c[3] === undefined ? 1 : c[3]);
H.style.setProperty(v, `rgba(${Math.round(c[0])}, ${Math.round(c[1])}, ${Math.round(c[2])}, ${al})`);
});
const pEl = D.querySelector('.drawer-content');
const pimg = !!pEl && W.getComputedStyle(pEl).backgroundImage !== 'none' && typeof (p.alpha || {}).panel === 'number';
let mblock = false;
[['--jh-ov-mes', '#chat .mes:not([is_user="true"])'], ['--jh-ov-umes', '#chat .mes[is_user="true"]']].forEach(([v, sel]) => {
const m = D.querySelector(sel), b = m && m.querySelector('.mes_block'); if (!b) return;
const c = rgbOf(W.getComputedStyle(m).backgroundColor), cb = rgbOf(W.getComputedStyle(b).backgroundColor);
const clear = x => !x || (x[3] !== undefined && x[3] < .05);
if (!clear(c) || clear(cb)) return;
mblock = true;
const al = typeof (p.alpha || {}).mes === 'number' ? p.alpha.mes : (cb[3] === undefined ? 1 : cb[3]);
H.style.setProperty(v, `rgba(${Math.round(cb[0])}, ${Math.round(cb[1])}, ${Math.round(cb[2])}, ${al})`);
});
mine.forEach(c => H.classList.add(c));
H.classList.add('jh-alpha-ov');
H.classList.toggle('jh-ov-pimg', pimg);
H.classList.toggle('jh-ov-mblock', mblock);
};
const captureChatLook = () => {
const chat = D.getElementById('chat'); if (!chat) return;
const had = H.classList.contains('jh-unify-chat');
H.classList.remove('jh-unify-chat');
const cs = W.getComputedStyle(chat);
const set = (k, v) => H.style.setProperty(k, v);
set('--jh-cv-img', readMode() === 'none' ? 'none' : (cs.backgroundImage || 'none'));
set('--jh-cv-size', cs.backgroundSize || 'auto');
set('--jh-cv-repeat', cs.backgroundRepeat || 'repeat');
set('--jh-cv-pos', cs.backgroundPosition || '0 0');
set('--jh-cv-color', cs.backgroundColor || 'transparent');
const bf = (cs.backdropFilter || cs.webkitBackdropFilter || 'none').replace(/url\([^)]*\)/g, '').trim();
set('--jh-cv-filter', bf && bf !== 'none' ? bf : 'brightness(1)');
if (had) H.classList.add('jh-unify-chat');
};
let capT = 0;
const recapture = () => { if (!readCover()) return; W.clearTimeout(capT); capT = W.setTimeout(captureChatLook, 120); };
const applyClasses = () => {
if (wiped) return;
const p = cur(), mode = readMode();
H.classList.toggle('jh-pic', mode === 'pic');
H.classList.toggle('jh-none', mode === 'none');
H.classList.toggle('jh-bg', mode === 'bg');
{ const a = (p && p.alpha && typeof p.alpha.chat === 'number') ? p.alpha.chat : alphaOf((baseColors() || {}).chat_tint_color); H.classList.toggle('jh-chat-clear', a < .05); }
H.classList.toggle('jh-m-paper', readMtex() === 'paper'); H.classList.toggle('jh-m-xuan', readMtex() === 'xuan');
if (readCover()) captureChatLook();
H.classList.toggle('jh-unify-chat', readCover());
H.style.setProperty('--jh-cover-a', String(readCoverA() / 100));
if (p && p.pic) H.style.setProperty('--jh-chat-pic', `url("${String(p.pic).replace(/"/g, '%22')}")`); else H.style.removeProperty('--jh-chat-pic');
if (p && p.ppic) H.style.setProperty('--jh-panel-pic', `url("${String(p.ppic).replace(/"/g, '%22')}")`); else H.style.removeProperty('--jh-panel-pic');
H.classList.toggle('jh-ppic', !!(p && p.ppic));
H.classList.toggle('jh-day', readDN() === 'day');
[...H.classList].filter(c => c.startsWith('jh-p-')).forEach(c => H.classList.remove(c));
if (readPal() !== 'jianghu') H.classList.add('jh-p-' + readPal());
H.classList.remove('jh-seam', 'jh-pic-full', 'jh-unify-bg');
applyOverride();
};
const applyColors = () => {
if (wiped) return;
const p = cur(), base = baseColors();
const solid = o => { if (readMtex() !== 'none') ['bot_mes_blur_tint_color', 'user_mes_blur_tint_color'].forEach(k => { if (o[k] && alphaOf(o[k]) < .88) o[k] = withAlpha(o[k], .88); }); return o; };
if (!p) { if (isJh()) paint(solid(clone(base))); else if (rec().base) paint(rec().base); return; }
const out = clone(base) || {};
Object.entries(alphaKeys).forEach(([a, keys]) => keys.forEach(k => { if (out[k] && typeof p.alpha?.[a] === 'number') out[k] = withAlpha(out[k], p.alpha[a]); }));
const tr = TINT_RGB[p.mode];
const ft = rgbOf(out.main_text_color);
const dark = isJh() ? readDN() !== 'day' : ft ? lum(ft) > 0.4 : isDark();
if (tr) { const c = tr[dark ? 'dark' : 'light']; out.chat_tint_color = `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${p.alpha?.chat ?? alphaOf(out.chat_tint_color)})`; }
paint(out);
};
const applyAll = () => { restoring = true; applyClasses(); applyColors(); W.setTimeout(() => { restoring = false; syncAlpha(); refixAll(); }, 500); };
const saveNow = () => {
W.clearTimeout(saveT); saveT = 0;
if (restoring) return;
const snap = snapColors(), r = rec(), p = cur();
if (!isJh() && p) {
const old = r.base || {}, b = {};
Object.keys(snap).forEach(k => { if (snap[k]) b[k] = withAlpha(snap[k], p && old[k] ? alphaOf(old[k]) : alphaOf(snap[k])); });
if (p && TINT_RGB[p.mode] && old.chat_tint_color) b.chat_tint_color = old.chat_tint_color;
r.base = b; putRec(r);
}
if (p) {
p.alpha = { chat: alphaOf(snap.chat_tint_color), panel: alphaOf(snap.blur_tint_color), mes: alphaOf(snap.bot_mes_blur_tint_color) };
if (r.active !== 'orig' && allPresets()[r.active]) putPreset(r.active, p); else { const rr = rec(); rr.own = p; putRec(rr); }
}
};
const saveSoon = () => { W.clearTimeout(saveT); saveT = W.setTimeout(saveNow, 400); recapture(); };
on(D, 'change', ev => { const t = ev.target; if (t && t.tagName === 'TOOLCOOL-COLOR-PICKER') saveSoon(); }, true);
on(D, 'change', ev => {
if (!ev.target || ev.target.id !== 'themes') return;
if (saveT) saveNow();
restoring = true;
W.setTimeout(() => {
applyClasses();
if (isJh() || cur()) applyColors();
buildPresetSelect();
}, 450);
W.setTimeout(() => { if (isJh() || cur()) applyColors(); }, 1300);
W.setTimeout(() => { restoring = false; syncAlpha(); refixAll(); }, 1800);
}, true);
let unlockScroll = null;
const keepScroll = () => {
const chat = D.getElementById('chat'); if (!chat) return;
if (unlockScroll) unlockScroll();
const top = chat.getBoundingClientRect().top;
const anchor = [...chat.querySelectorAll('.mes')].find(m => m.getBoundingClientRect().bottom > top + 4);
if (!anchor) return;
const off = anchor.getBoundingClientRect().top - top;
let busy = false;
const fix = () => {
if (busy || !anchor.isConnected) return;
const d = anchor.getBoundingClientRect().top - chat.getBoundingClientRect().top - off;
if (Math.abs(d) > 1) { busy = true; chat.scrollTop += d; busy = false; }
};
const timers = [0, 60, 200, 500, 1000, 1800, 2600].map(ms => W.setTimeout(fix, ms));
const onScroll = () => fix();
const stop = () => unlockScroll && unlockScroll();
chat.addEventListener('scroll', onScroll);
['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(t => chat.addEventListener(t, stop, { passive: true }));
D.addEventListener('keydown', stop, true);
const ro = W.ResizeObserver ? new W.ResizeObserver(fix) : null; if (ro) ro.observe(chat.firstElementChild || chat);
if (D.fonts && D.fonts.ready) D.fonts.ready.then(fix);
const end = W.setTimeout(stop, 3000);
unlockScroll = () => {
timers.forEach(t => W.clearTimeout(t)); W.clearTimeout(end);
chat.removeEventListener('scroll', onScroll);
['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(t => chat.removeEventListener(t, stop));
D.removeEventListener('keydown', stop, true);
if (ro) ro.disconnect();
unlockScroll = null;
};
};
const setMode = m => {
if (saveT) saveNow();
editPreset(p => {
p.mode = m; p.alpha = p.alpha || {};
});
applyAll();
};
const setScheme = (pal, dn) => { keepScroll(); if (saveT) saveNow(); const r = rec(); r.pal = pal; r.dn = dn; putRec(r); applyAll(); };
const setDN = dn => setScheme(readPal(), dn);
const switchPreset = id => {
if (saveT) saveNow();
const r = rec();
if (!isJh() && !r.base) r.base = snapColors();
r.active = id; putRec(r);
keepScroll(); applyAll();
W.setTimeout(buildPresetSelect, 0);
};
const readPics = () => readVar('pics') || [];
const uploadPic = async () => new Promise(resolve => {
const input = D.createElement('input'); input.type = 'file'; input.accept = 'image/*';
let picked = false;
input.addEventListener('change', async () => {
const f = input.files && input.files[0];
if (!f) return resolve(null);
picked = true;
try {
const bmp = await W.createImageBitmap(f);
const k = Math.min(1, 1800 / Math.max(bmp.width, bmp.height));
const c = D.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
let url = c.toDataURL('image/webp', 0.85);
const ctx = stCtx();
if (ctx && typeof ctx.callGenericPopup === 'function' && ctx.POPUP_TYPE && ctx.POPUP_TYPE.CROP != null) {
let out;
try { out = await ctx.callGenericPopup('拖动方框选要用的部分；整张都要就直接点确定', ctx.POPUP_TYPE.CROP, '', { cropImage: url, cropAspect: NaN }); }
catch (e) { console.warn('[美化助手] 裁剪窗口没打开，整张用', e); out = url; }
if (!out) return resolve(null);
if (typeof out === 'string' && out.startsWith('data:image') && out !== url) {
const im = await new Promise((ok, no) => { const i = new W.Image(); i.onload = () => ok(i); i.onerror = no; i.src = out; });
const c2 = D.createElement('canvas'); c2.width = im.naturalWidth; c2.height = im.naturalHeight;
c2.getContext('2d').drawImage(im, 0, 0);
url = c2.toDataURL('image/webp', 0.85);
}
}
const data = url.split(',')[1];
const r = await W.fetch('/api/files/upload', { method: 'POST', headers: reqHeaders(), body: JSON.stringify({ name: `jianghu-chatpic-${Date.now()}.webp`, data }) });
if (!r.ok) throw new Error(await r.text());
const { path } = await r.json();
writeVar({ pics: [...readPics(), { path }] });
resolve(path);
} catch (e) {
console.error('[美化助手] 配图上传失败', e);
W.toastr.error('配图没传上去：' + (e && e.message ? e.message : e));
resolve(null);
}
});
input.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0'; D.body.appendChild(input);
const drop = () => W.setTimeout(() => input.remove(), 1000);
input.addEventListener('change', drop);
W.addEventListener('focus', () => W.setTimeout(() => { if (!picked && !(input.files && input.files.length)) { resolve(null); drop(); } }, 600), { once: true });
input.click();
});
const isLink = path => /^https?:\/\//i.test(String(path || ''));
const linkPic = async () => {
const ctx = stCtx();
let v = null;
try { v = ctx && typeof ctx.callGenericPopup === 'function' && ctx.POPUP_TYPE ? await ctx.callGenericPopup('贴一张图片的网址（http 或 https 开头）', ctx.POPUP_TYPE.INPUT, '') : W.prompt('贴一张图片的网址（http 或 https 开头）', ''); }
catch (e) { v = W.prompt('贴一张图片的网址（http 或 https 开头）', ''); }
v = typeof v === 'string' ? v.trim() : '';
if (!v) return null;
if (!isLink(v)) { W.toastr.error('要 http:// 或 https:// 开头的图片网址'); return null; }
const ok = await new Promise(res => { const i = new W.Image(); i.onload = () => res(true); i.onerror = () => res(false); i.src = v; W.setTimeout(() => res(false), 15000); });
if (!ok) { W.toastr.error('这个网址的图打不开（可能不是图片，或图床不让外站引用）'); return null; }
if (!readPics().some(x => x.path === v)) writeVar({ pics: [...readPics(), { path: v }] });
return v;
};
const usePic = path => { editPreset(p => { p.pic = path; p.mode = 'pic'; }); applyAll(); };
const deletePic = path => {
writeVar({ pics: readPics().filter(x => x.path !== path) });
const all = allPresets();
Object.values(all).forEach(p => { if (p.pic === path) p.pic = null; if (p.ppic === path) p.ppic = null; });
const ths = allThemes();
Object.values(ths).forEach(t => { if (t && t.own) { if (t.own.pic === path) t.own.pic = null; if (t.own.ppic === path) t.own.ppic = null; } });
writeVar({ presets: all, themes: ths });
if (!isLink(path)) W.fetch('/api/files/delete', { method: 'POST', headers: reqHeaders(), body: JSON.stringify({ path }) }).catch(() => {});
applyClasses();
};
const renderGallery = () => { D.querySelectorAll('.jhfix-gallery').forEach(renderGalleryIn); const c = D.getElementById('jhfix-pics-n'); if (c) c.textContent = String(readPics().length); };
const pickPic = (path, target, toggle) => {
if (target === 'panel') { editPreset(p => { p.ppic = toggle && p.ppic === path ? null : path; }); applyAll(); } else usePic(path);
renderGallery(); syncAlpha();
};
const renderGalleryIn = g => {
g.innerHTML = '';
const target = g.dataset.target === 'panel' ? 'panel' : 'chat';
const curPic = (cur() || {})[target === 'panel' ? 'ppic' : 'pic'];
readPics().forEach(({ path }) => {
const t = D.createElement('div');
t.style.cssText = `position:relative;aspect-ratio:1;border-radius:3px;cursor:pointer;background:center/cover no-repeat url("${path.replace(/"/g, '%22')}");` +
(path === curPic ? 'outline:2px solid var(--SmartThemeQuoteColor);outline-offset:1px' : 'outline:1px solid var(--SmartThemeBorderColor)');
t.title = target === 'panel' ? (path === curPic ? '面板不用这张了' : '面板用这张') : '正文用这张';
t.addEventListener('click', () => pickPic(path, target, true));
const del = D.createElement('div'); del.className = 'fa-solid fa-trash-can'; del.title = '从图库删掉';
del.style.cssText = 'position:absolute;right:2px;top:2px;font-size:11px;padding:3px;border-radius:2px;background:rgba(0,0,0,.55);color:#fff';
del.addEventListener('click', e => { e.stopPropagation(); deletePic(path); renderGallery(); });
t.append(del); g.append(t);
});
const add = D.createElement('div'); add.className = 'fa-solid fa-plus'; add.title = '上传一张';
add.style.cssText = 'aspect-ratio:1;display:flex;align-items:center;justify-content:center;border:1px dashed var(--SmartThemeBorderColor);border-radius:3px;cursor:pointer;font-size:1.2em';
add.addEventListener('click', async () => { const p = await uploadPic(); if (p) pickPic(p, target, false); });
const lk = D.createElement('div'); lk.className = 'fa-solid fa-link'; lk.title = '贴图片网址';
lk.style.cssText = add.style.cssText;
lk.addEventListener('click', async () => { const p = await linkPic(); if (p) pickPic(p, target, false); });
g.append(add, lk);
const cap = D.getElementById('jhfix-gallery-cap'); if (cap && g.id === 'jhfix-gallery') cap.textContent = target === 'panel' ? '面板配图（再点一次选中的那张 = 不用图）' : '正文配图';
};
const mk = (tag, props = {}, css = '') => { const e = D.createElement(tag); Object.assign(e, props); if (css) e.style.cssText = css; return e; };
const iconBtn = (icon, title) => mk('div', { className: 'menu_button fa-solid ' + icon, title }, 'margin:0;padding:4px 8px;flex:none');
const sel = (id, items) => { const s = mk('select', { className: 'text_pole', id }, 'margin:0;flex:1 1 auto;min-width:0;width:auto'); items.forEach(([v, t]) => s.append(mk('option', { value: v, textContent: t }))); return s; };
const rowOf = (...els) => { const d = mk('div', {}, 'display:flex;flex-wrap:nowrap;gap:6px;align-items:center;min-width:0'); d.append(...els); return d; };
const buildPresetSelect = () => {
const s = D.getElementById('jhfix-preset'); if (!s) return;
const r = rec(), all = allPresets();
s.innerHTML = '';
s.append(mk('option', { value: 'orig', textContent: rec().own ? '原版（调过）' : '原版' }));
Object.entries(all).forEach(([id, p]) => s.append(mk('option', { value: id, textContent: p.name })));
s.value = r.active in all ? r.active : 'orig';
const ren = D.getElementById('jhfix-preset-ren'), dl = D.getElementById('jhfix-preset-del');
if (ren) ren.hidden = s.value === 'orig';
if (dl) dl.hidden = s.value === 'orig';
const rs = D.getElementById('jhfix-own-reset'); if (rs) rs.hidden = !(s.value === 'orig' && r.own);
};
syncAlpha = () => {
syncPage();
const box = D.getElementById(BOX_ID); const set = pu();
if (!box || !set) return;
buildPresetSelect();
box.querySelectorAll('[data-jh-key]').forEach(el => { el.value = String(Math.round(alphaOf(set[el.dataset.jhKey]) * 100)); });
const v = (id, val) => { const e = D.getElementById(id); if (e) e.value = val; };
v('jhfix-dn', readDN()); v('jhfix-pal', readPal()); v('jhfix-mode', readMode());
const cb = D.getElementById('jhfix-cover'); if (cb) cb.checked = readCover();
const pb = D.getElementById('jhfix-pic-btn'); if (pb) pb.hidden = readMode() !== 'pic';
const po = D.querySelector('#jhfix-mode option[value=paper]'); if (po) po.hidden = po.disabled = isJh();
box.querySelectorAll('.jhfix-alpha-only').forEach(el => { el.hidden = !FEAT.alpha; });
box.querySelectorAll('.jhfix-alpha-off').forEach(el => { el.hidden = FEAT.alpha; });
v('jhfix-mtex', readMtex()); const mp = D.querySelector('#jhfix-mtex option[value=paper]'); if (mp) mp.hidden = mp.disabled = !isJh();
paintDNBtn();
D.querySelectorAll('.jhfix-jh-only').forEach(el => { el.hidden = !isJh(); });
const g = D.getElementById('jhfix-gallery-row'); if (g && (!FEAT.alpha || readMode() !== 'pic' && (D.getElementById('jhfix-gallery') || { dataset: {} }).dataset.target !== 'panel')) g.hidden = true;
const ppb = D.getElementById('jhfix-ppic-btn'); if (ppb) ppb.style.color = (cur() || {}).ppic ? 'var(--SmartThemeQuoteColor)' : '';
};
const ensureAlpha = () => {
if (wiped || D.getElementById(BOX_ID)) return;
const tsel = D.getElementById('themes');
const row = tsel && tsel.closest('.flex-container');
if (!row) return;
const box = mk('div', { id: BOX_ID }, 'display:grid;grid-template-columns:auto 1fr;gap:4px 10px;align-items:center;margin:4px 0 8px');
const tm = iconBtn('fa-list-check', '批量管理主题：勾选后一起删'); const tcount = mk('span', {}, 'opacity:.8');
const tlist = mk('div', { id: 'jhfix-themes-row', hidden: true }, 'grid-column:1 / -1;display:flex;flex-direction:column;gap:2px;padding:4px 0 6px');
const tdel = iconBtn('fa-trash-can', '删掉勾选的主题'); tdel.hidden = true;
const names = () => [...(D.getElementById('themes') || { options: [] }).options].map(o => o.value).filter(Boolean);
const paintThemes = () => {
tcount.textContent = `共 ${names().length} 个`;
if (tlist.hidden) return;
tlist.innerHTML = '';
const curName = themeName();
names().forEach(n => {
const lab = mk('label', { className: 'checkbox_label', title: n === curName ? '正在用，不能删' : '' }, 'margin:0');
const cb = mk('input', { type: 'checkbox', disabled: n === curName }); cb.dataset.theme = n;
cb.addEventListener('change', () => { tdel.hidden = !tlist.querySelector('input:checked'); });
lab.append(cb, mk('span', { textContent: n === curName ? n + '（在用）' : n }));
tlist.append(lab);
});
tdel.hidden = true;
};
const tall = iconBtn('fa-check-double', '全选 / 全不选（正在用的不选）'); tall.hidden = true;
tall.addEventListener('click', () => {
const cbs = [...tlist.querySelectorAll('input:not(:disabled)')], on2 = cbs.some(c => !c.checked);
cbs.forEach(c => { c.checked = on2; }); tdel.hidden = !tlist.querySelector('input:checked');
});
tm.addEventListener('click', () => { tlist.hidden = !tlist.hidden; tall.hidden = tlist.hidden; paintThemes(); });
tdel.addEventListener('click', async () => {
const picked = [...tlist.querySelectorAll('input:checked')].map(c => c.dataset.theme);
if (!picked.length || !W.confirm(`删掉这 ${picked.length} 个主题？删了找不回来：\n${picked.join('\n')}`)) return;
const failed = [];
for (const n of picked) {
try {
const r = await W.fetch('/api/themes/delete', { method: 'POST', headers: reqHeaders(), body: JSON.stringify({ name: n }) });
if (!r.ok) throw new Error(String(r.status));
[...D.getElementById('themes').options].filter(o => o.value === n).forEach(o => o.remove());
themeGone.add(n);
} catch (e) { failed.push(n); }
}
const all = allThemes(); picked.filter(n => !failed.includes(n)).forEach(n => { delete all[n]; }); writeVar({ themes: all });
try { if (failed.length) W.toastr.error('没删掉：' + failed.join('、')); else W.toastr.success(`已删掉 ${picked.length} 个主题`); } catch (e) { /* 忽略 */ }
paintThemes();
});
box.append(mk('span', { textContent: '主题' }), rowOf(tm, tcount, tall, tdel), tlist);
paintThemes();
const ps = sel('jhfix-preset', []);
ps.title = '原版：这个主题自己；在原版上调的只记在这个主题身上。＋ 把现在的样子存成方案，所有主题都能选';
const ren = iconBtn('fa-pen', '改名'); ren.id = 'jhfix-preset-ren';
const del = iconBtn('fa-trash-can', '删掉这个方案'); del.id = 'jhfix-preset-del';
ps.addEventListener('change', () => switchPreset(ps.value));
ren.addEventListener('click', () => { const id = rec().active, p = allPresets()[id]; if (!p) return; const n = W.prompt('方案名字', p.name); if (n && n.trim()) { p.name = n.trim(); putPreset(id, p); buildPresetSelect(); } });
del.addEventListener('click', () => {
const id = rec().active, p = allPresets()[id]; if (!p || !W.confirm(`删掉方案「${p.name}」？用它的主题都会回原版`)) return;
putPreset(id, null);
const me = themeName(); const all = allThemes(); Object.entries(all).forEach(([k, t]) => { if (k !== me && t.active === id) t.active = 'orig'; }); writeVar({ themes: all });
switchPreset('orig');
});
const add = iconBtn('fa-plus', '把现在的样子存成方案');
add.addEventListener('click', saveAsPreset);
const ors = iconBtn('fa-rotate-left', '原版恢复成主题本来的样子'); ors.id = 'jhfix-own-reset';
ors.addEventListener('click', () => { const r = rec(); r.own = null; putRec(r); applyAll(); if (!isJh() && r.base) { restoring = true; paint(r.base); W.setTimeout(() => { restoring = false; }, 500); } buildPresetSelect(); });
const gear = iconBtn('fa-gear', '美化助手：功能开关、正文底图'); gear.addEventListener('click', () => gotoPage());
const pl = mk('span', { textContent: '方案', className: 'jhfix-alpha-only' });
const prow = rowOf(ps, add, ors, ren, del); prow.classList.add('jhfix-alpha-only');
box.append(pl, prow);
const pals = sel('jhfix-pal', JH_PALETTES || [['jianghu', '江湖原色']]);
pals.addEventListener('change', () => setScheme(pals.value, readDN()));
const dns = sel('jhfix-dn', [['night', '夜'], ['day', '昼']]);
dns.addEventListener('change', () => setDN(dns.value));
[mk('span', { textContent: '配色' }), pals, mk('span', { textContent: '昼夜' }), dns].forEach(el => { el.classList.add('jhfix-jh-only'); box.append(el); });
const ms = sel('jhfix-mode', [['paper', '原样'], ['none', '纯色'], ['pic', '配图'], ['bg', '背景']]);
const pb = iconBtn('fa-images', '图库'); pb.id = 'jhfix-pic-btn';
const grow = mk('div', { id: 'jhfix-gallery-row', hidden: true }, 'grid-column:1 / -1');
const gal = mk('div', { id: 'jhfix-gallery', className: 'jhfix-gallery' }, 'display:grid;grid-template-columns:repeat(auto-fill,minmax(56px,1fr));gap:6px;padding:4px 0');
grow.append(mk('div', { id: 'jhfix-gallery-cap' }, 'opacity:.75;font-size:.9em'), gal);
const openGal = target => { const same = !grow.hidden && (gal.dataset.target || 'chat') === target; gal.dataset.target = target; grow.hidden = same; if (!grow.hidden) renderGallery(); };
pb.addEventListener('click', () => openGal('chat'));
box._openGal = openGal;
ms.addEventListener('change', () => {
const toPic = ms.value === 'pic' && !(cur() || {}).pic;
setMode(ms.value);
if (toPic) { gal.dataset.target = 'chat'; grow.hidden = false; renderGallery(); }
syncAlpha();
if (toPic) grow.hidden = false;
});
const ml = mk('span', { textContent: '正文', className: 'jhfix-alpha-only' }), mrow = rowOf(ms, pb, gear); mrow.classList.add('jhfix-alpha-only');
box.append(ml, mrow, grow);
const ts = sel('jhfix-mtex', [['paper', '书卷'], ['xuan', '宣纸'], ['none', '纯色']]);
ts.title = '每条消息自己的纸：书卷（竹简）/ 宣纸 / 纯色（只剩“消息框”那层颜色）';
ts.addEventListener('change', () => {
editPreset(p => { p.mtex = ts.value; p.alpha = p.alpha || {}; if (ts.value !== 'none' && !(p.alpha.mes >= .6)) p.alpha.mes = .9; });
applyAll(); syncAlpha();
});
const tl = mk('span', { textContent: '消息', className: 'jhfix-alpha-only' }); ts.classList.add('jhfix-alpha-only');
box.append(tl, ts);
const cb = mk('input', { type: 'checkbox', id: 'jhfix-cover' }, 'justify-self:start');
cb.addEventListener('change', () => { editPreset(p => { p.cover = cb.checked; }); applyClasses(); syncAlpha(); });
const gear2 = iconBtn('fa-gear', '美化助手：功能开关'); gear2.addEventListener('click', () => gotoPage());
box.append(mk('span', { textContent: '美化助手', className: 'jhfix-alpha-off' }), Object.assign(rowOf(gear2), { className: 'jhfix-alpha-off' }));
const cl = mk('span', { textContent: '覆盖整页', className: 'jhfix-alpha-only' }); cb.classList.add('jhfix-alpha-only');
box.append(cl, cb);
SLIDERS.forEach(({ label, keys }) => {
const r = mk('input', { type: 'range', min: '0', max: '100', step: '1' }, 'flex:1');
const n = mk('input', { type: 'number', min: '0', max: '100', step: '1', className: 'text_pole' }, 'width:4.2em;margin:0;text-align:center;flex:none');
r.dataset.jhKey = n.dataset.jhKey = keys[0];
const which = Object.keys(alphaKeys).find(a => alphaKeys[a][0] === keys[0]);
const apply = v => { v = Math.max(0, Math.min(100, Math.round(Number(v) || 0))); r.value = n.value = String(v); editPreset(p => { p.alpha = p.alpha || {}; p.alpha[which] = v / 100; }); if (which === 'chat') H.classList.toggle('jh-chat-clear', v < 5); restoring = true; keys.forEach(k => { setColor(k, v / 100); const c = (pu() || {})[k]; if (c && CSS_VAR[k]) H.style.setProperty(CSS_VAR[k], c); }); applyOverride(); recapture(); W.setTimeout(() => { restoring = false; }, 300); };
let dragging = false, raf = 0, want = 0;
const preview = () => {
raf = 0; const a = want / 100, set = pu() || {};
keys.forEach(k => { if (set[k] && CSS_VAR[k]) H.style.setProperty(CSS_VAR[k], withAlpha(set[k], a)); });
if (H.classList.contains('jh-alpha-ov')) (OV_VAR[which] || []).forEach(vn => { const c = H.style.getPropertyValue(vn); if (c) H.style.setProperty(vn, withAlpha(c, a)); });
if (which === 'chat' && H.classList.contains('jh-unify-chat')) { const c = H.style.getPropertyValue('--jh-cv-color'); if (c && c !== 'transparent') H.style.setProperty('--jh-cv-color', withAlpha(c, a)); }
};
r.addEventListener('input', () => {
n.value = r.value; want = Number(r.value) || 0;
if (!dragging) { dragging = true; apply(r.value); return; }
if (!raf) raf = W.requestAnimationFrame(preview);
});
r.addEventListener('change', () => { dragging = false; if (raf) { W.cancelAnimationFrame(raf); raf = 0; } apply(r.value); });
n.addEventListener('change', () => apply(n.value));
n.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); apply(n.value); } });
const sl = mk('span', { textContent: label, className: 'jhfix-alpha-only' }), srow = rowOf(r, n); srow.classList.add('jhfix-alpha-only');
if (which === 'panel') { const ib = iconBtn('fa-image', '面板配图'); ib.id = 'jhfix-ppic-btn'; ib.addEventListener('click', () => box._openGal && box._openGal('panel')); srow.append(ib); }
box.append(sl, srow);
});
row.after(box);
syncAlpha();
};
const PAGE_ID = 'jhfix-page';
const FEAT_ROWS = [
['通用', null, [
['autoTheme', '导入主题后自动换上'],
['alpha', '正文方式与透明度', '关掉：方案、正文方式、三条透明度都不生效，主题原样'],
['fixer', '看不清的字自动换色'],
['qr', '快捷按钮收进锦囊'],
['inputFit', '输入框放大键', '默认关。输入框右上角的小角标，点一下撑满，再点收回；电脑上也可以按 Ctrl+Shift+F，Esc 收回'],
['zen', '沉浸阅读', '屏幕边上多一枚可拖动的印章：点它收起顶栏和输入栏，正文从顶铺到底、左右铺满整个窗口；再点唤回'],
['plugFit', '插件窗口放回屏幕内', '插件弹窗比屏幕高时限高，里面自己滚'],
]],
['江湖主题', 'jh', [
['cnTime', '时间、楼层写成古风', '十一月廿六 丑初一刻；第十五回'],
['dnBtn', '顶栏昼夜按钮'],
['verse', '画像旁题句', '竖排法里通缉令旁边竖着写一句；两句在下面“题句”里改'],
['emblem', '配色的意象图', '每套配色一张（酒葫芦 / 松枝 / 飞鹤 / 红枫 / 紫藤 / 红梅）。欢迎页在告示栏右上角；竖屏聊天时对方每条回复的右上角各一枝，在正文纸的上面、不压字（横屏不放）。关掉就都不显示'],
['avOut', '画像在纸外', '竖排时竹简 / 宣纸只铺在正文那一块，通缉令、回目、题句、名字都浮在外面；关掉 = 整条消息一张纸'],
['avFollow', '通缉令跟着滚动', '横排时通缉令单占一栏，长消息往下滑它跟着走。关着 = 留在消息开头，正文绕着它排、过了它铺满整行'],
]],
['洗牌主题', 'xp', [
['xpFever', '上头特效', '默认关（比较费性能，平板 / 手机慎开）。只在洗牌主题下起作用：关键时刻整屏涨一下血红、异变时睁开一只眼、高压时心跳和重影更急、名字不时抽搐一下、名字做成名牌'],
['xpLite', '流畅模式', '默认关。电脑、平板觉得卡就开（核显、浏览器缩放不是 100% 时更明显）。只在洗牌主题下起作用：正中大花色水印的呼吸、输入栏上方的扫描亮带、花色渗出这三处大面积动画停住，顶栏和输入栏的细线流光也停；样子不变；电视、名字鬼影、最新一楼的镭射线照旧。'],
]],
['手机 / 平板', 'touch', [
['touchFit', 'iPad 横屏按电脑排法', '正文宽度滑条生效、点头像能看大图、键盘弹出时页面不乱'],
['panelFit', '面板放回屏幕内'],
['wiScroll', '世界书单层滚动', '只留最外层一个滚动框，条目能一路滑到底'],
['kbReset', '键盘收起页面回位'],
['dragGuard', '预设 / 正则只从左侧拖', '列表右边按住只当滑动，不会误拖顺序'],
['tapClose', '点空白关面板', '面板以内怎么点都不关；钉住的面板不关'],
]],
];
const setFeat = (k, v) => {
FEAT[k] = v; writeVar({ feat: FEAT });
try { (featHooks[k] || (() => {}))(); } catch (e) { console.warn('[美化助手] 开关', k, e); }
if (k === 'alpha') { applyAll(); }
syncAlpha();
};
const syncPage = () => {
const pg = D.getElementById(PAGE_ID); if (!pg) return;
pg.querySelectorAll('input[data-feat]').forEach(cb => { cb.checked = !!FEAT[cb.dataset.feat]; });
pg.querySelectorAll('[data-grp=jh]').forEach(el => { el.hidden = !isJh(); });
pg.querySelectorAll('[data-grp=xp]').forEach(el => { el.hidden = !W.getComputedStyle(H).getPropertyValue('--xp-acc').trim(); });
const n = D.getElementById('jhfix-pics-n'); if (n) n.textContent = String(readPics().length);
};
const ensurePage = () => {
if (wiped || D.getElementById(PAGE_ID)) return;
const host = D.getElementById('extensions_settings2') || D.getElementById('extensions_settings');
if (!host) return;
const page = mk('div', { id: PAGE_ID, className: 'inline-drawer' });
const head = mk('div', { className: 'inline-drawer-toggle inline-drawer-header' });
head.append(mk('b', { textContent: '美化助手' }), mk('div', { className: 'inline-drawer-icon fa-solid fa-circle-chevron-down down' }));
const body = mk('div', { className: 'inline-drawer-content' });
FEAT_ROWS.forEach(([title, grp, items]) => {
const sec = mk('div', {}, 'margin:6px 0 2px'); if (grp) sec.dataset.grp = grp;
sec.append(mk('div', { textContent: title, title: grp === 'touch' ? '只在触屏设备上起作用' : '' }, 'opacity:.75;margin:2px 0'));
items.forEach(([k, label, tip]) => {
const lab = mk('label', { className: 'checkbox_label', title: tip || '' }, 'margin:2px 0');
const cb = mk('input', { type: 'checkbox' }); cb.dataset.feat = k;
cb.addEventListener('change', () => setFeat(k, cb.checked));
lab.append(cb, mk('span', { textContent: label }));
sec.append(lab);
});
body.append(sec);
});
const pics = mk('div', { className: 'inline-drawer' }, 'margin-top:6px');
const ph = mk('div', { className: 'inline-drawer-toggle inline-drawer-header' });
const pt = mk('span', { textContent: '正文底图 ' }); pt.append(mk('span', { id: 'jhfix-pics-n', textContent: String(readPics().length) }), D.createTextNode(' 张'));
ph.append(pt, mk('div', { className: 'inline-drawer-icon fa-solid fa-circle-chevron-down down' }));
const pc = mk('div', { className: 'inline-drawer-content' });
pc.append(mk('div', { className: 'jhfix-gallery' }, 'display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:6px;padding:4px 0'));
pics.append(ph, pc); body.append(pics);
ph.addEventListener('click', () => W.setTimeout(renderGallery, 0));
const vs = mk('div', { className: 'inline-drawer' }, 'margin-top:6px'); vs.dataset.grp = 'jh';
const vh2 = mk('div', { className: 'inline-drawer-toggle inline-drawer-header' });
vh2.append(mk('span', { textContent: '题句' }), mk('div', { className: 'inline-drawer-icon fa-solid fa-circle-chevron-down down' }));
const vc = mk('div', { className: 'inline-drawer-content' }, 'display:none');
const vgrid = mk('div', {}, 'display:grid;grid-template-columns:auto 1fr;gap:4px 10px;align-items:center;padding:4px 0');
[['user', '你'], ['char', '对方']].forEach(([k, label]) => {
const inp = mk('input', { type: 'text', className: 'text_pole', value: VERSES[k], title: '逗号处另起一列；清空 = 恢复默认' }, 'margin:0;min-width:0');
inp.addEventListener('change', () => {
VERSES[k] = inp.value.trim() || VERSE_DEFAULT[k]; inp.value = VERSES[k];
writeVar({ verse2: VERSES, verses: null });
featHooks.verse();
});
vgrid.append(mk('span', { textContent: label }), inp);
});
vc.append(vgrid); vs.append(vh2, vc); body.append(vs);
const go = iconBtn('fa-sliders', '去用户设置里的美化（方案、配色、正文、透明度）'); go.addEventListener('click', () => gotoAlpha());
const dg = iconBtn('fa-stethoscope', '适配检测：出问题时点一下，把弹出的数字截图发给开发者'); dg.addEventListener('click', () => diag());
const wp = iconBtn('fa-broom', '清空美化助手存的所有东西（方案、开关、题句、传过的底图），页面还原成主题本来的样子。卸载前点');
wp.addEventListener('click', () => {
if (!W.confirm('清空美化助手存的所有东西？\n方案、功能开关、题句、传过的正文底图都会删掉，找不回来。\n清空后页面回到主题本来的样子；要彻底卸载，接着把脚本删掉即可。')) return;
const pics = readPics().map(x => x.path);
pics.filter(x => !isLink(x)).forEach(path => { W.fetch('/api/files/delete', { method: 'POST', headers: reqHeaders(), body: JSON.stringify({ path }) }).catch(() => {}); });
const c = stCtx();
try { if (c && c.extensionSettings) { delete c.extensionSettings[STORE_NS]; c.saveSettingsDebounced(); } } catch (e) { /* 忽略 */ }
try { replaceVariables({}, { type: 'script', script_id: getScriptId() }); } catch (e) { /* 忽略 */ }
wiped = {};
cleanups.splice(0).reverse().forEach(f => { try { f(); } catch (e) { /* 尽量清 */ } });
try { W.toastr.success('已清空。要彻底卸载，现在把美化助手脚本删掉；想继续用就刷新页面', '', { timeOut: 8000 }); } catch (e) { /* 忽略 */ }
});
body.append(rowOf(go, dg, wp));
page.append(head, body);
host.prepend(page);
cleanups.push(() => page.remove());
renderGallery(); syncPage();
};
const openDrawer = btnId => {
const tog = D.querySelector(`#${btnId} .drawer-toggle`), content = D.querySelector(`#${btnId} .drawer-content`);
if (tog && content && !content.classList.contains('openDrawer')) tog.click();
};
const gotoPage = () => {
openDrawer('extensions-settings-button');
W.setTimeout(() => {
ensurePage();
const pg = D.getElementById(PAGE_ID); if (!pg) return;
const c = pg.querySelector(':scope > .inline-drawer-content');
if (c && W.getComputedStyle(c).display === 'none') pg.querySelector(':scope > .inline-drawer-toggle').click();
pg.scrollIntoView({ block: 'start', behavior: 'smooth' });
}, 350);
};
const gotoAlpha = () => {
openDrawer('user-settings-button');
W.setTimeout(() => { ensureAlpha(); syncAlpha(); const b = D.getElementById(BOX_ID); if (b) b.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 350);
};
const paintDNBtn = () => {
const b = D.getElementById('jhfix-dn-btn'); if (!b) return;
b.className = 'drawer-icon fa-solid fa-fw closedIcon interactable ' + (readDN() === 'day' ? 'fa-moon' : 'fa-sun');
const wrap = D.getElementById('jhfix-dn-wrap'); if (wrap) wrap.style.display = isJh() && FEAT.dnBtn ? '' : 'none';
};
const ensureDNBtn = () => {
if (wiped) return;
const holder = D.getElementById('top-settings-holder');
if (!holder || D.getElementById('jhfix-dn-btn')) { paintDNBtn(); return; }
const wrap = mk('div', { className: 'drawer', id: 'jhfix-dn-wrap' });
const tog = mk('div', { className: 'drawer-toggle' });
const b2 = mk('div', { id: 'jhfix-dn-btn', title: '昼 / 夜' });
b2.addEventListener('click', e => { e.stopPropagation(); setDN(readDN() === 'day' ? 'night' : 'day'); W.setTimeout(paintDNBtn, 200); });
tog.append(b2); wrap.append(tog); holder.append(wrap);
paintDNBtn();
};
applyClasses();
const checkFit = () => { if (!isJh()) return; if (!fits(snapColors(), readDN())) applyAll(); };
const refreshJh = () => { applyClasses(); recapture(); ensureDNBtn(); ensureAlpha(); ensurePage(); syncAlpha(); checkFit(); };
featHooks.dnBtn = paintDNBtn;
const applyEmblem = () => H.classList.toggle('jh-no-emblem', !FEAT.emblem); applyEmblem(); featHooks.emblem = applyEmblem;
const applyAvOut = () => H.classList.toggle('jh-av-out', !!FEAT.avOut); applyAvOut(); featHooks.avOut = applyAvOut;
const applyAvFollow = () => H.classList.toggle('jh-av-follow', !!FEAT.avFollow); applyAvFollow(); featHooks.avFollow = applyAvFollow;
cleanups.push(() => H.classList.remove('jh-av-follow'));
cleanups.push(() => H.classList.remove('jh-av-out'));
cleanups.push(() => H.classList.remove('jh-no-emblem'));
ensureDNBtn(); ensureAlpha(); ensurePage();
[1500, 4000].forEach(ms => W.setTimeout(refreshJh, ms));
W.setTimeout(() => { if (cur() || isJh()) applyAll(); }, 1200);
const cssEl = D.getElementById('custom-style');
if (cssEl) {
const mo3 = new W.MutationObserver(() => W.setTimeout(refreshJh, 100));
mo3.observe(cssEl, { childList: true, characterData: true, subtree: true });
cleanups.push(() => mo3.disconnect());
}
on(D, 'click', ev => {
if (!ev.target || !ev.target.closest) return;
if (ev.target.closest('#user-settings-button')) W.setTimeout(() => { ensureAlpha(); syncAlpha(); }, 200);
if (ev.target.closest('#extensions-settings-button')) W.setTimeout(() => { ensurePage(); syncPage(); }, 200);
}, true);
cleanups.push(() => {
if (W.__jhAlive === ALIVE) W.__jhAlive = null;
let cols = null;
try { cols = isJh() ? (JH_COLORS && JH_COLORS.jianghu && JH_COLORS.jianghu.night) : (cur() ? rec().base : null); } catch (e) { cols = null; }
if (!cols) return;
const map = {}; Object.keys(COLOR_PICKERS).forEach(k => { if (cols[k]) map[COLOR_PICKERS[k]] = cols[k]; });
const code = 'setTimeout(function () { if (window.__jhAlive) return; Object.keys(m).forEach(function (sel) { var p = document.querySelector(sel); if (!p) return; p.setAttribute("color", m[sel]); p.dispatchEvent(new CustomEvent("change", { detail: { rgba: m[sel] } })); }); }, 3000);';
try { new W.Function('m', code)(W.JSON.parse(JSON.stringify(map))); }
catch (e) { Object.keys(map).forEach(sel => { const p = D.querySelector(sel); if (p) { p.setAttribute('color', map[sel]); p.dispatchEvent(new W.CustomEvent('change', { detail: { rgba: map[sel] } })); } }); }
});
cleanups.push(() => {
D.getElementById(BOX_ID)?.remove(); D.getElementById('jhfix-dn-wrap')?.remove();
H.classList.remove('jh-glass', 'jh-pic', 'jh-none', 'jh-xuan', 'jh-bg', 'jh-m-paper', 'jh-m-xuan', 'jh-chat-clear', 'jh-pic-full', 'jh-unify-bg', 'jh-unify-chat', 'jh-seam', 'jh-day', 'jh-lens', 'jh-ppic', 'jh-ov-pimg', 'jh-ov-mblock');
[...H.classList].filter(c => c.startsWith('jh-p-')).forEach(c => H.classList.remove(c));
H.classList.remove('jh-alpha-ov');
['--jh-ov-chat', '--jh-ov-panel', '--jh-ov-mes', '--jh-ov-umes', '--jh-cover-a', '--jh-chat-pic', '--jh-panel-pic', '--jh-cv-img', '--jh-cv-size', '--jh-cv-repeat', '--jh-cv-pos', '--jh-cv-color', '--jh-cv-filter'].forEach(k => H.style.removeProperty(k));
});
} catch (err) {
console.error('[美化助手] 昼夜 / 透明度 / 配图加载出错', err);
try { W.toastr.error(String(err && err.message || err), `美化助手 v${VERSION}：昼夜 / 透明度这部分没加载上`); } catch (e) { /* 忽略 */ }
}
{
let xpOn = null;
const calcXp = () => (xpOn = !!W.getComputedStyle(H).getPropertyValue('--xp-acc').trim());
const isXp = () => (xpOn === null ? calcXp() : xpOn);
const SUIT = { 黑桃: 'spade', 红心: 'heart', 梅花: 'club', 方块: 'diamond', '♠': 'spade', '♥': 'heart', '♣': 'club', '♦': 'diamond' };
const suitOf = s => { s = String(s == null ? '' : s); for (const k in SUIT) if (s.includes(k)) return SUIT[k]; return ''; };
const suitsIn = s => { s = String(s == null ? '' : s); const hit = []; for (const k in SUIT) { const i = s.indexOf(k); if (i >= 0) hit.push([i, SUIT[k]]); } return [...new Set(hit.sort((a, b) => a[0] - b[0]).map(x => x[1]))]; };
let statCache = null;
const readStat = () => {
try {
const M = W.Mvu || (typeof Mvu !== 'undefined' ? Mvu : null); if (!M || !M.getMvuData) return statCache;
let last = -1; try { last = typeof getLastMessageId === 'function' ? Number(getLastMessageId()) : -1; } catch (e) { /* 拿不到就只看最新一楼 */ }
const ids = ['latest']; for (let i = last - 1; i >= 0 && i >= last - 12; i--) ids.push(i);
for (const id of ids) {
let d = null; try { d = M.getMvuData({ type: 'message', message_id: id }); } catch (e) { /* 这一楼没有 */ }
const st = d && d.stat_data;
if (st && typeof st === 'object' && Object.keys(st).length) { statCache = st; return st; }
}
return statCache;
} catch (e) { return statCache; }
};
const ATTRS = ['xpSuit', 'xpMut', 'xpMuts', 'xpMutn', 'xpRank', 'xpFused', 'xpOwn', 'xpHome'];
const clearXp = () => { H.classList.remove('xp-dealer', 'xp-in', 'xp-shift'); ATTRS.forEach(k => delete H.dataset[k]); ['--xp-fi1', '--xp-fi2', '--xp-fi3', '--xp-fn'].forEach(k => H.style.removeProperty(k)); };
cleanups.push(clearXp);
let lastKey = '', shiftT = 0, lastGrade = '', lastRoute = null, mySuits = [], lastHeat = -1, surgeT = 0;
const surge = () => { if (!FEAT.xpFever || !isXp()) return; H.classList.remove('xp-surge'); void H.offsetWidth; H.classList.add('xp-surge'); W.clearTimeout(surgeT); surgeT = W.setTimeout(() => H.classList.remove('xp-surge'), 1400); };
cleanups.push(() => W.clearTimeout(surgeT));
const paintHand = () => D.querySelectorAll('#top-settings-holder > .drawer > .drawer-toggle').forEach((tg, i) => { tg.dataset.xpS = mySuits.length ? mySuits[i % mySuits.length] : 'none'; });
cleanups.push(() => D.querySelectorAll('#top-settings-holder .drawer-toggle').forEach(tg => delete tg.dataset.xpS));
const ORDER = ['未觉醒', '一阶', '二阶', '三阶', '空白牌', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', '红王', '黑王'];
const rankUp = (now, was) => {
const sheld = D.getElementById('sheld'); if (!sheld) return;
D.getElementById('xp-rankup')?.remove();
const down = ORDER.indexOf(now) >= 0 && ORDER.indexOf(was) >= 0 && ORDER.indexOf(now) < ORDER.indexOf(was);
const box = D.createElement('div'); box.id = 'xp-rankup'; if (down) box.className = 'xp-down';
const card = D.createElement('div'); card.className = 'xp-rk-card';
const a = D.createElement('span'); a.className = 'xp-rk-was'; a.textContent = was;
const b = D.createElement('span'); b.className = 'xp-rk-now'; b.textContent = now;
const c = D.createElement('span'); c.className = 'xp-rk-tag'; c.textContent = down ? '降级' : '晋升';
card.append(c, a, b); box.append(card); sheld.append(box);
W.setTimeout(() => box.remove(), 2700);
};
cleanups.push(() => D.getElementById('xp-rankup')?.remove());
const applyXp = () => {
if (!isXp()) { if (lastKey) { clearXp(); lastKey = ''; } return; }
const s = readStat() || {};
const sys = s.系统 || {}, world = s.世界 || {};
const dealer = sys.路线 === '考官';
const me = (dealer ? s.考官 : s.玩家); const who = me && typeof me === 'object' ? me : {};
const dgRaw = dealer ? s.考官副本 : s.玩家副本; const dg = dgRaw && typeof dgRaw === 'object' ? dgRaw : {};
const inDg = world.当前阶段 === '副本中';
const suit = inDg ? suitOf(dg.花色 || dg.编号) : '';
const own = suitOf(dealer ? who.花色 : who.主序花色);
const home = inDg && !!own && own === suit;
const tail = String(dg.编号 || '').replace(/^[^\[]*/, '');
const muts = inDg ? suitsIn(String(dg.异变状态 || '') + ' ' + tail).filter(x => x !== suit).slice(0, 3) : [];
const mut = muts[0] || (inDg && dg.异变状态 && dg.异变状态 !== '无' ? 'any' : '');
const pt = String(who.点数 || ''), lv = String(who.阶级 || '');
const rank = !dealer ? (lv === '空白牌' ? 'blank' : '') : pt === '红王' ? 'king-red' : pt === '黑王' ? 'king-black' : /^[JQK]$/.test(pt) ? 'face' : '';
const fusedObj = (dealer ? who.已掠夺花色核心 : who.已融合花色) || {};
const fused = Object.keys(fusedObj).filter(k => fusedObj[k]).map(suitOf).filter(Boolean).join(' ');
mySuits = [own, ...fused.split(' ')].filter(Boolean);
const set = () => {
paintHand();
H.classList.toggle('xp-dealer', dealer); H.classList.toggle('xp-in', inDg);
H.dataset.xpSuit = suit || 'none'; H.dataset.xpMut = mut; H.dataset.xpMuts = muts.join(' '); H.dataset.xpMutn = muts.length ? String(muts.length) : ''; H.dataset.xpRank = rank; H.dataset.xpFused = fused; H.dataset.xpOwn = own; H.dataset.xpHome = home ? '1' : inDg && own ? '0' : '';
const fl = fused ? fused.split(' ') : []; [0, 1, 2].forEach(k => { if (fl[k]) H.style.setProperty('--xp-fi' + (k + 1), `var(--xp-pi-${fl[k]})`); else H.style.removeProperty('--xp-fi' + (k + 1)); }); H.style.setProperty('--xp-fn', String(fl.length));
};
const grade = dealer ? pt : lv;
if (grade && lastGrade && grade !== lastGrade && lastRoute === dealer) { rankUp(grade, lastGrade); surge(); }
const heat = (inDg ? 1 : 0) + muts.length + (mut === 'any' ? 1 : 0);
if (lastHeat >= 0 && heat > lastHeat) surge();
lastHeat = heat;
lastGrade = grade; lastRoute = dealer;
const key = [dealer, inDg, suit, mut, muts.join(' '), rank, fused, own].join('|');
paintHand();
if (key === lastKey) return;
const first = !lastKey; lastKey = key;
W.clearTimeout(shiftT); H.classList.remove('xp-shift');
set();
if (!first) recolor();
};
const seen = new Set();
const TH = ':is(em, i:not([class*="fa"]))';
const emKey = em => { const mes = em.closest('.mes'); if (!mes) return ''; return mes.getAttribute('mesid') + ':' + String(em.textContent || '').trim().slice(0, 80); };
on(D, 'click', ev => {
const em = ev.target && ev.target.closest ? ev.target.closest('#chat .mes_text ' + TH) : null;
if (!em || em.classList.contains('xp-seen') || !isXp()) return;
em.classList.add('xp-seen'); seen.add(emKey(em));
}, true);
const still = W.matchMedia('(prefers-reduced-motion: reduce)');
const pop = tv => {
if (still.matches || !isXp() || !tv.isConnected) return;
if (!H.classList.contains('xp-dealer') && !H.classList.contains('xp-in')) return;
const now = Date.now(); if (now - (Number(tv.dataset.xpPop) || 0) < 20000) return; tv.dataset.xpPop = String(now);
for (let i = 0; i < 10; i++) {
const el = D.createElement('i'); el.className = 'xp-pop ' + (i % 4 === 3 ? 'xp-pop-gift' : 'xp-pop-heart');
const s = 12 + Math.round(Math.random() * 20);
el.style.cssText = `--s:${s}px;--dx:${Math.round(Math.random() * 60 - 40)}px;--r:${Math.round(Math.random() * 50 - 25)}deg;--d:${(2.8 + Math.random() * 1.8).toFixed(2)}s;--dl:${(Math.random() * 2.4).toFixed(2)}s;right:${6 + Math.round(Math.random() * 26)}%`;
el.addEventListener('animationend', () => el.remove()); el.addEventListener('animationcancel', () => el.remove()); W.setTimeout(() => el.remove(), 9000);
tv.appendChild(el);
}
};
const tvIo = W.IntersectionObserver ? new W.IntersectionObserver(list => list.forEach(e => { if (e.isIntersecting) pop(e.target); }), { threshold: .6 }) : null;
const watchTv = tv => { if (tvIo) tvIo.observe(tv); };
cleanups.push(() => { if (tvIo) tvIo.disconnect(); D.querySelectorAll('.xp-pop').forEach(e => e.remove()); D.querySelectorAll('#chat .xp-tv').forEach(tv => { const img = tv.querySelector('img'); if (img) tv.replaceWith(img); else tv.remove(); }); });
const WORDS = /([A-Z][A-Z0-9_]{2,}(?:[ _][A-Z0-9_]{2,})*)|(红小丑)|(黑小丑)|(黑桃|[♠♤]\uFE0F?)|(红心|[♥♡]\uFE0F?)|(梅花|[♣♧]\uFE0F?)|(方块|方片|[♦♢]\uFE0F?)|(\d[\d,，.]*\s*万?\s*筹码)|(\d{1,3}:\d{2}(?::\d{2})?)|([\[【]\s*此条消息涉嫌剧透[，,]?\s*已被系统隐藏\s*[\]】])/g;
const WCLS = [null, 'xp-caps', 'xp-rj', 'xp-bj', 'xp-w xp-w-spade', 'xp-w xp-w-heart', 'xp-w xp-w-club', 'xp-w xp-w-diamond', 'xp-chip', 'xp-clock', 'xp-censor'];
let doneMap = new WeakMap();
const dress = (mes, force) => {
const box = mes && mes.querySelector ? mes.querySelector('.mes_text') : null; if (!box) return;
const ts = mes.querySelector('.timestamp');
if (ts && !ts.dataset.xpT) {
const raw = String(ts.textContent || '').trim(), cn = raw.match(/(\d{4})\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日\s*(上午|下午)?\s*(\d{1,2})[:：](\d{2})/);
const d = cn ? new Date(+cn[1], +cn[2] - 1, +cn[3], (+cn[5] % 12) + (cn[4] === '下午' ? 12 : cn[4] === '上午' ? 0 : (+cn[5] >= 12 ? 12 : 0)), +cn[6]) : new Date(raw.replace(/(\d)(am|pm)/i, '$1 $2'));
if (!isNaN(d)) { const z = n => String(n).padStart(2, '0'); ts.dataset.xpT = `${d.getFullYear()}.${z(d.getMonth() + 1)}.${z(d.getDate())} · ${z(d.getHours())}:${z(d.getMinutes())}`; } }
if (seen.size) box.querySelectorAll(TH).forEach(em => { if (seen.has(emKey(em))) em.classList.add('xp-seen'); });
{ const len = t => String(t || '').replace(/\s+/g, '').length; const all = len(box.textContent); let it = 0;
box.querySelectorAll(TH).forEach(e => { if (!e.parentElement.closest(TH)) it += len(e.textContent); });
mes.classList.toggle('xp-noth', all > 0 && it >= 60 && it / all >= .6); }
const sig = doneMap.get(box);
if (!force && sig && sig[0] === box.firstChild && sig[1] === box.lastChild && sig[2] === box.childNodes.length) return;
if (growing(mes)) return;
box.querySelectorAll('img').forEach(img => {
if (img.dataset.xpTvSeen || img.dataset.xpTvWait || img.closest('.xp-tv, a, pre, code, button, .menu_button, summary, label')) return;
const wrap = () => {
delete img.dataset.xpTvWait;
if (!img.isConnected || img.closest('.xp-tv') || !isXp()) return;
if (img.naturalWidth < 160 || img.naturalHeight < 120) { img.dataset.xpTvSeen = '1'; return; }
if (img.getBoundingClientRect().width < 120) return;
img.dataset.xpTvSeen = '1';
const tv = D.createElement('span'); tv.className = 'xp-tv'; img.replaceWith(tv); tv.appendChild(img); watchTv(tv);
};
if (img.complete && img.naturalWidth) wrap(); else { img.dataset.xpTvWait = '1'; img.addEventListener('load', wrap, { once: true }); }
});
mes.querySelectorAll('.mes_img_container').forEach(c => { if (!c.dataset.xpTv) { c.dataset.xpTv = '1'; watchTv(c); } });
const tw = D.createTreeWalker(box, 4, { acceptNode: n => (n.parentElement && n.parentElement.closest('pre, code, a, button, .menu_button, select, option, label, textarea, script, style, .xp-caps, .xp-rj, .xp-bj, .xp-w, .xp-chip, .xp-clock, .xp-censor, [class*="xp-var"], [class*="xp-时刻"]')) ? 2 : 1 });
const nodes = []; for (let n = tw.nextNode(); n; n = tw.nextNode()) { WORDS.lastIndex = 0; if (WORDS.test(n.nodeValue)) nodes.push(n); }
nodes.forEach(n => {
const frag = D.createDocumentFragment(); let i = 0; const text = n.nodeValue; WORDS.lastIndex = 0;
for (let m = WORDS.exec(text); m; m = WORDS.exec(text)) {
if (m.index > i) frag.appendChild(D.createTextNode(text.slice(i, m.index)));
const sp = D.createElement('span'); sp.className = WCLS[m.findIndex((x, k) => k > 0 && x != null)] || 'xp-caps'; sp.textContent = m[0]; if (/^[♠♤♥♡♣♧♦♢]/.test(m[0])) sp.classList.add('xp-sym'); frag.appendChild(sp);
if (m[9] && /^0+:00:0[01]$/.test(m[9])) sp.classList.add('xp-clock-last');
i = m.index + m[0].length;
}
if (i < text.length) frag.appendChild(D.createTextNode(text.slice(i)));
n.parentNode.replaceChild(frag, n);
});
box.querySelectorAll('.xp-w.xp-sym').forEach(sp => {
const suit = [...sp.classList].find(c => /^xp-w-/.test(c));
const nb = [sp.previousSibling, sp.nextSibling].some(n => n && n.nodeType === 1 && n.classList.contains(suit) && !n.classList.contains('xp-sym'));
sp.classList.toggle('xp-dup', nb);
});
tint(box);
doneMap.set(box, [box.firstChild, box.lastChild, box.childNodes.length]);
};
const HUE = { 红: 'red', 赤: 'red', 绿: 'green', 青: 'cyan', 蓝: 'blue', 紫: 'purple', 黄: 'yellow', 金: 'gold', 橙: 'orange', 粉: 'pink', 灰: 'grey', 银: 'silver', 白: 'white', 黑: 'black' };
const HUE_RE = /[猩血殷鲜赤通绯暗深浅淡亮幽惨碧湛冷暖墨漆煞苍雪乌焦橘嫩翠火变发泛染转透]([红赤绿青蓝紫黄橙粉灰白黑])|([红赤绿青蓝紫黄金橙粉灰银白黑])(?=[色字光得])/g;
const BLOCK = /^(P|DIV|LI|BR|H[1-6]|BLOCKQUOTE|TR|DETAILS|SUMMARY|SECTION)$/;
const tint = box => {
const clocks = [...box.querySelectorAll('.xp-clock, code')].filter(e => e.classList.contains('xp-clock') || (!e.closest('pre') && /^\s*\d{1,3}[:：]\d{2}([:：]\d{2})?\s*$/.test(e.textContent)));
if (!clocks.length) return;
let all = '', lastBlk = null; const pos = new Map();
const tw = D.createTreeWalker(box, 4);
for (let n = tw.nextNode(); n; n = tw.nextNode()) {
let b = n.parentElement; while (b && b !== box && !BLOCK.test(b.tagName)) b = b.parentElement;
if (b !== lastBlk) { all += '\n'; lastBlk = b; }
const c = clocks.find(k => !pos.has(k) && k.contains(n)); if (c) pos.set(c, all.length);
all += n.nodeValue;
}
const cuts = [0]; for (let i = 0; i < all.length; i++) if (/[。！？!?…\n]/.test(all[i])) { if (cuts[cuts.length - 1] === i) cuts[cuts.length - 1] = i + 1; else cuts.push(i + 1); }
cuts.push(all.length + 1);
const sentOf = at => { let k = 0; while (k + 1 < cuts.length && cuts[k + 1] <= at) k++; return k; };
const huesIn = k => { const t = all.slice(cuts[k] || 0, (cuts[k + 1] || all.length + 1) - 1), r = []; HUE_RE.lastIndex = 0; for (let m = HUE_RE.exec(t); m; m = HUE_RE.exec(t)) r.push([(cuts[k] || 0) + m.index, HUE[m[1] || m[2]]]); return r; };
clocks.forEach(c => {
const at = pos.get(c); let best = null;
if (at !== undefined) {
const k0 = sentOf(at), own = huesIn(k0);
if (own.length) best = own.reduce((a, b) => Math.abs(b[0] - at) < Math.abs(a[0] - at) ? b : a)[1];
for (let d = 1; !best && d <= 3; d++) {
const pv = k0 - d >= 0 ? huesIn(k0 - d) : [], nx = k0 + d < cuts.length - 1 ? huesIn(k0 + d) : [];
if (pv.length) best = pv[pv.length - 1][1]; else if (nx.length) best = nx[0][1];
}
}
if (best) { if (c.dataset.xpC !== best) c.dataset.xpC = best; } else if (c.dataset.xpC) delete c.dataset.xpC;
});
};
const undress = () => { doneMap = new WeakMap(); D.querySelectorAll('#chat .timestamp[data-xp-t]').forEach(e => delete e.dataset.xpT); D.querySelectorAll('#chat .mes_text [data-xp-c]').forEach(e => delete e.dataset.xpC); D.querySelectorAll('#chat .mes_text :is(.xp-caps, .xp-rj, .xp-bj, .xp-w, .xp-chip, .xp-clock, .xp-censor)').forEach(sp => sp.replaceWith(D.createTextNode(sp.textContent))); D.querySelectorAll('#chat .xp-tv').forEach(tv => { const img = tv.querySelector('img'); if (img) tv.replaceWith(img); else tv.remove(); }); D.querySelectorAll('#chat img[data-xp-tv-seen]').forEach(im => delete im.dataset.xpTvSeen); };
cleanups.push(undress);
let dressed = false;
const dressAll = () => { if (!isXp()) { if (dressed) { undress(); dressed = false; } return; } dressed = true; D.querySelectorAll('#chat .mes').forEach(dress); };
const xpDay = () => readVar('xp_day') === true;
let lastDayKey = null, recolorT = 0;
const recolor = () => { W.clearTimeout(recolorT); recolorT = W.setTimeout(() => { try { refixAll(); } catch (e) { /* 换色功能关着：不用管 */ } }, 800); };
cleanups.push(() => W.clearTimeout(recolorT));
const paintDay = () => {
const on = isXp(); H.classList.toggle('xp-day', on && xpDay());
const dayKey = on ? (xpDay() ? 'd' : 'n') : '';
if (dayKey !== lastDayKey) { const had = lastDayKey !== null; lastDayKey = dayKey; if (had) recolor(); }
let wrap = D.getElementById('xp-dn-wrap'); const holder = D.getElementById('top-settings-holder');
if (!on) { if (wrap) wrap.style.display = 'none'; return; }
if (!wrap && holder) {
wrap = D.createElement('div'); wrap.className = 'drawer'; wrap.id = 'xp-dn-wrap';
wrap.innerHTML = '<div class="drawer-toggle"><div id="xp-dn-btn" class="drawer-icon closedIcon interactable" title="日 / 夜"></div></div>';
wrap.querySelector('#xp-dn-btn').addEventListener('click', e => { e.stopPropagation(); writeVar({ xp_day: !xpDay() }); paintDay(); });
holder.append(wrap);
}
if (wrap) wrap.style.display = '';
};
cleanups.push(() => { H.classList.remove('xp-day'); D.getElementById('xp-dn-wrap')?.remove(); });
const barOpen = () => readVar('xp_bar') !== false;
const paintBar = () => {
const holder = D.getElementById('top-settings-holder'); if (!holder) return;
let deck = D.getElementById('xp-deck');
if (!isXp()) { H.classList.remove('xp-bar-closed'); if (deck) deck.style.display = 'none'; return; }
if (!deck) {
deck = D.createElement('div'); deck.id = 'xp-deck'; deck.title = '发牌 / 收牌'; deck.className = 'interactable';
deck.addEventListener('click', e => { e.stopPropagation(); writeVar({ xp_bar: !barOpen() }); paintBar(); });
holder.prepend(deck);
}
deck.style.display = '';
const hb = holder.getBoundingClientRect();
[...holder.querySelectorAll(':scope > .drawer > .drawer-toggle')].forEach((tg, i) => {
const r = tg.parentElement.getBoundingClientRect();
tg.style.setProperty('--xp-i', String(i)); tg.style.setProperty('--xp-dx', Math.round(r.left - hb.left - 8) + 'px');
});
H.classList.toggle('xp-bar-closed', !barOpen());
paintHand();
};
cleanups.push(() => { H.classList.remove('xp-bar-closed', 'xp-jolt-r', 'xp-jolt-b'); D.getElementById('xp-deck')?.remove(); D.querySelectorAll('#top-settings-holder .drawer-toggle').forEach(tg => { tg.style.removeProperty('--xp-i'); tg.style.removeProperty('--xp-dx'); }); });
on(W, 'resize', () => { if (isXp()) paintBar(); });
let joltT = 0;
on(D, 'click', ev => {
const j = ev.target && ev.target.closest ? ev.target.closest('#chat .mes_text :is(.xp-rj, .xp-bj)') : null; if (!j) return;
const red = j.classList.contains('xp-rj');
j.classList.remove('xp-laugh'); void j.offsetWidth; j.classList.add('xp-laugh');
H.classList.remove('xp-jolt-r', 'xp-jolt-b'); void H.offsetWidth; H.classList.add(red ? 'xp-jolt-r' : 'xp-jolt-b');
D.querySelectorAll('.xp-jpop').forEach(e => e.remove());
const r = j.getBoundingClientRect(), face = D.createElement('i');
face.className = 'xp-jpop ' + (red ? 'xp-jpop-r' : 'xp-jpop-b');
const size = Math.min(150, Math.max(96, Math.round(W.innerWidth * .22)));
face.style.cssText = `left:${Math.round(Math.max(6, Math.min(W.innerWidth - size - 6, r.left + r.width / 2 - size / 2)))}px;top:${Math.round(Math.max(6, r.top - size - 10))}px;width:${size}px;height:${size}px`;
face.addEventListener('animationend', () => face.remove());
D.body.appendChild(face);
W.clearTimeout(joltT); joltT = W.setTimeout(() => { H.classList.remove('xp-jolt-r', 'xp-jolt-b'); j.classList.remove('xp-laugh'); face.remove(); }, 1500);
}, true);
cleanups.push(() => { W.clearTimeout(joltT); D.querySelectorAll('.xp-jpop').forEach(e => e.remove()); });
const paintFever = () => H.classList.toggle('xp-fever', isXp() && !!FEAT.xpFever);
featHooks.xpFever = paintFever;
const paintLite = () => H.classList.toggle('xp-lite', isXp() && !!FEAT.xpLite);
featHooks.xpLite = paintLite;
cleanups.push(() => H.classList.remove('xp-lite'));
cleanups.push(() => H.classList.remove('xp-fever', 'xp-surge'));
const alphaOf = v => { const m = String(v || '').match(/rgba?\(([^)]+)\)/); if (!m) return ''; const p = m[1].split(/[,\/\s]+/).filter(Boolean); return p.length > 3 ? String(Math.max(0, Math.min(1, parseFloat(p[3]) || 0))) : '1'; };
const syncAlphaXp = () => {
const on = isXp() && H.classList.contains('jh-alpha-ov');
[['--xp-a-chat', '--jh-ov-chat'], ['--xp-a-panel', '--jh-ov-panel'], ['--xp-a-mes', '--jh-ov-mes']].forEach(([mine, src]) => {
const a = on ? alphaOf(H.style.getPropertyValue(src)) : '';
if (a !== H.style.getPropertyValue(mine)) { if (a) H.style.setProperty(mine, a); else H.style.removeProperty(mine); }
});
};
if (W.MutationObserver) { const amo = new W.MutationObserver(syncAlphaXp); amo.observe(H, { attributes: true, attributeFilter: ['style', 'class'] }); cleanups.push(() => amo.disconnect()); }
cleanups.push(() => ['--xp-a-chat', '--xp-a-panel', '--xp-a-mes'].forEach(k => H.style.removeProperty(k)));
const fullOf = src => {
try {
const u = new W.URL(src, W.location.href), type = u.searchParams.get('type'), file = u.searchParams.get('file');
if (u.pathname.replace(/^\//, '') === 'thumbnail' && file) return type === 'persona' ? '/User Avatars/' + encodeURIComponent(file) : type === 'avatar' ? '/characters/' + encodeURIComponent(file) : src;
} catch (e) { /* 地址怪：就用原样 */ }
return src;
};
const closeZoom = () => D.querySelectorAll('.xp-zoom').forEach(e => e.remove());
cleanups.push(closeZoom);
on(D, 'click', ev => {
const t = ev.target; if (!t || !t.closest || !isXp()) return;
if (t.closest('.xp-zoom')) { ev.stopPropagation(); closeZoom(); return; }
const av = t.closest('#chat .mes .mesAvatarWrapper'); if (!av) return;
const im = av.querySelector('img'); if (!im || !im.getAttribute('src')) return;
ev.stopPropagation(); ev.preventDefault();
closeZoom(); D.querySelectorAll('body > .zoomed_avatar').forEach(e => e.remove());
const thumb = im.currentSrc || im.src, box = D.createElement('div'); box.className = 'xp-zoom';
const card = D.createElement('div'); card.className = 'xp-zoom-card';
const big = D.createElement('img'); big.alt = ''; big.draggable = false;
big.addEventListener('error', () => { if (big.dataset.fall) return; big.dataset.fall = '1'; big.src = thumb; });
big.src = fullOf(thumb);
const x = D.createElement('i'); x.className = 'xp-zoom-x fa-solid fa-circle-xmark';
card.appendChild(big); box.append(card, x); D.body.appendChild(box);
}, true);
on(D, 'keydown', ev => { if (ev.key === 'Escape' && D.querySelector('.xp-zoom')) closeZoom(); }, true);
const KEEP = 8, opened = new WeakSet();
const foldOld = () => {
const chat = D.getElementById('chat'); if (!chat) return;
const all = [...chat.querySelectorAll(':scope > .mes:not(.smallSysMes)')];
if (!isXp() || chat.querySelector('.welcomePanel')) { all.forEach(m => { m.classList.remove('xp-fold'); delete m.dataset.xpFold; }); return; }
const gap = chat.scrollHeight - chat.scrollTop - chat.clientHeight, nearEnd = gap < 40;
let changed = false;
all.forEach((m, k) => {
const hidden = m.getAttribute('is_system') === 'true', old = k < all.length - KEEP;
const want = (hidden || old) && k !== all.length - 1 && !opened.has(m) && !m.querySelector('.edit_textarea');
if (want && !m.classList.contains('xp-fold')) { if (!nearEnd) return; m.dataset.xpFold = hidden ? '已隐藏' : '点开看'; m.classList.add('xp-fold'); changed = true; }
else if (!want && m.classList.contains('xp-fold') && nearEnd) { m.classList.remove('xp-fold'); delete m.dataset.xpFold; changed = true; }
});
if (changed) chat.scrollTop = chat.scrollHeight - chat.clientHeight - gap;
};
on(D, 'click', ev => {
const t = ev.target; if (!t || !t.closest || !isXp()) return;
const m = t.closest('#chat .mes'); if (!m) return;
if (m.classList.contains('xp-fold')) {
ev.stopPropagation(); ev.preventDefault(); opened.add(m); m.classList.remove('xp-fold'); m.classList.add('xp-unfold'); W.requestAnimationFrame(() => dress(m, true));
if (!m.querySelector(':scope > .xp-refold')) { const b = D.createElement('div'); b.className = 'xp-refold'; b.textContent = '收起'; m.insertBefore(b, m.firstChild); }
return;
}
if (m.classList.contains('xp-unfold') && t.closest('.xp-refold')) { ev.stopPropagation(); opened.delete(m); m.classList.remove('xp-unfold'); t.closest('.xp-refold').remove(); m.dataset.xpFold = m.getAttribute('is_system') === 'true' ? '已隐藏' : '点开看'; m.classList.add('xp-fold'); }
}, true);
cleanups.push(() => D.querySelectorAll('#chat .mes.xp-fold, #chat .mes.xp-unfold').forEach(m => { m.classList.remove('xp-fold', 'xp-unfold'); delete m.dataset.xpFold; m.querySelectorAll(':scope > .xp-refold').forEach(b => b.remove()); }));
const growing = m => H.classList.contains('xp-gen') && m.classList.contains('last_mes') && m.getAttribute('is_user') !== 'true';
let genT = 0;
const genOff = () => { W.clearTimeout(genT); H.classList.remove('jhfix-gen'); if (H.classList.contains('xp-gen')) { H.classList.remove('xp-gen'); soon(200); } };
const genOn = (type, opt, dry) => {
if (dry || type === 'quiet' || (opt && opt.quiet_prompt)) return;
H.classList.add('jhfix-gen');
if (!isXp()) { W.clearTimeout(genT); genT = W.setTimeout(genOff, 10 * 60 * 1000); return; }
H.classList.add('xp-gen'); W.clearTimeout(genT); genT = W.setTimeout(genOff, 10 * 60 * 1000);
};
cleanups.push(() => { W.clearTimeout(genT); H.classList.remove('xp-gen', 'jhfix-gen'); });
const redo = new Set(); let redoT = 0;
const chatBox = D.getElementById('chat');
if (chatBox && W.MutationObserver) {
const cmo = new W.MutationObserver(list => {
for (const mu of list) { const el = mu.target.nodeType === 1 ? mu.target : mu.target.parentElement; if (!el || (el.closest && el.closest('.xp-tv, .xp-pop'))) continue; const m = el.closest ? el.closest('.mes') : null; if (m) redo.add(m); else if (el === chatBox) { redo.add(chatBox); mu.addedNodes.forEach(n => { if (n.nodeType === 1 && n.classList.contains('mes')) redo.add(n); }); } }
if (!redo.size) return;
if (redoT) return;
redoT = W.setTimeout(() => { redoT = 0; const l = [...redo]; redo.clear(); if (!isXp()) return; l.forEach(m => { if (m === chatBox) foldOld(); else if (m.isConnected) dress(m); }); }, 500);
});
cmo.observe(chatBox, { childList: true, subtree: true });
cleanups.push(() => { cmo.disconnect(); W.clearTimeout(redoT); });
}
const rowWheel = ev => {
const row = ev.currentTarget;
if (!isXp() || ev.ctrlKey || Math.abs(ev.deltaX) > Math.abs(ev.deltaY) || row.scrollWidth <= row.clientWidth + 2) return;
const before = row.scrollLeft; row.scrollLeft += ev.deltaY;
if (row.scrollLeft !== before) ev.preventDefault();
};
const bindRow = () => D.querySelectorAll('.welcomeRecent .recentChatList').forEach(row => { if (row.dataset.xpWheel) return; row.dataset.xpWheel = '1'; row.addEventListener('wheel', rowWheel, { passive: false }); });
cleanups.push(() => D.querySelectorAll('.recentChatList[data-xp-wheel]').forEach(row => { row.removeEventListener('wheel', rowWheel); delete row.dataset.xpWheel; }));
const unshift = () => {
if (!isXp()) return;
if (W.scrollX) W.scrollTo(0, W.scrollY);
[H, D.body, D.getElementById('sheld'), D.getElementById('chat')].forEach(el => { if (el && el.scrollLeft) el.scrollLeft = 0; });
};
on(D, 'scroll', ev => { const t = ev.target; if (t === D || t === H || t === D.body) unshift(); else if (t && (t.id === 'sheld' || t.id === 'chat') && t.scrollLeft && isXp()) t.scrollLeft = 0; }, { capture: true, passive: true });
{ const cs = D.getElementById('custom-style'); if (cs && W.MutationObserver) { const mo = new W.MutationObserver(() => { xpOn = null; soon(300); }); mo.observe(cs, { childList: true, characterData: true, subtree: true }); cleanups.push(() => mo.disconnect()); } }
on(W, 'resize', unshift);
const refresh = () => { calcXp(); paintDay(); paintBar(); paintFever(); paintLite(); applyXp(); dressAll(); syncAlphaXp(); bindRow(); unshift(); foldOld(); };
let xpT = 0;
let xpFirst = 0;
const soon = ms => { const now = Date.now(); if (xpT && now - xpFirst > 1000) return; if (!xpT) xpFirst = now; W.clearTimeout(xpT); xpT = W.setTimeout(() => { xpT = 0; refresh(); }, ms || 250); };
cleanups.push(() => { W.clearTimeout(xpT); W.clearTimeout(shiftT); });
if (typeof eventOn === 'function' && typeof tavern_events === 'object') {
['CHARACTER_MESSAGE_RENDERED', 'USER_MESSAGE_RENDERED', 'MORE_MESSAGES_LOADED', 'MESSAGE_UPDATED', 'MESSAGE_SWIPED', 'MESSAGE_DELETED', 'CHAT_CHANGED', 'GENERATION_ENDED'].forEach(k => { if (tavern_events[k]) eventOn(tavern_events[k], () => soon(350)); });
if (tavern_events.GENERATION_STARTED) eventOn(tavern_events.GENERATION_STARTED, genOn);
['GENERATION_ENDED', 'GENERATION_STOPPED', 'CHARACTER_MESSAGE_RENDERED', 'MESSAGE_SWIPED', 'CHAT_CHANGED'].forEach(k => { if (tavern_events[k]) eventOn(tavern_events[k], genOff); });
if (tavern_events.CHAT_CHANGED) eventOn(tavern_events.CHAT_CHANGED, () => { statCache = null; soon(300); });
try { eventOn('mag_variable_initialized', () => soon(100)); } catch (e) { /* 没有这个事件就算了 */ }
try { eventOn('mag_variable_update_ended', () => soon(100)); } catch (e) { /* 没装变量框架：只是不跟变量 */ }
}
const themesEl = D.getElementById('themes'); if (themesEl) on(themesEl, 'change', () => soon(600));
soon(800);
try { if (typeof waitGlobalInitialized === 'function') waitGlobalInitialized('Mvu').then(() => soon(100)).catch(() => {}); } catch (e) { /* 没有就靠下面的补读 */ }
[2000, 5000, 10000].forEach(ms => { const t = W.setTimeout(() => soon(50), ms); cleanups.push(() => W.clearTimeout(t)); });
}
(() => {
const rel = window.__meihuaRel;
if (!rel || typeof rel.get !== 'function') return;
const MARK = /\/\*xipai-css (v\d{8}-\d+)\*\//;
const num = v => { const m = String(v || '').match(/(\d{8})-(\d+)/); return m ? [Number(m[1]), Number(m[2])] : null; };
const newer = (a, b) => { const x = num(a), y = num(b); if (!x || !y) return false; return x[0] > y[0] || (x[0] === y[0] && x[1] > y[1]); };
const st = D.getElementById('custom-style'); if (!st) return;
let live = null, asked = false, orig = null;
const swap = () => {
const txt = strip(st.textContent); const m = txt.slice(0, 300).match(MARK);
if (!m) return;
if (!live) { if (!asked) { asked = true; rel.get('xipai.css').then(css => { const k = typeof css === 'string' && css.slice(0, 300).match(MARK); if (k) { live = { ver: k[1], css }; swap(); } }).catch(() => { /* 拿不到就用主题自带的 */ }); } return; }
if (txt === live.css || !newer(live.ver, m[1])) { persistSoon(); return; }
if (orig && m[1] === orig.ver && txt !== orig.txt) return;
orig = { txt, ver: m[1] }; st.textContent = live.css; persistSoon();
};
const BOOT = /\/\*xp-boot\*\/[^\n]*?\/\*xp-boot-end\*\//;
const DAYV = 'html:not([data-xp-suit]){--xp-sp-bg:236,230,218;--xp-sp-card:253,250,245;--xp-sp-card2:244,239,229;--xp-sp-acc:164,14,34;--xp-sp-glow:120,80,60;--xp-sp-shade:80,50,40;--xp-sp-text:140,8,26;--xp-sp-msg:90,70,66;--xp-sp-logo:drop-shadow(0 0 1px rgba(0,0,0,.9)) drop-shadow(0 0 1px rgba(0,0,0,.7))}';
const strip = t => String(t || '').replace(BOOT, '');
let lastSaved = '', lastDay = null;
const persist = () => {
try {
if (!live) return;
const ctx = W.SillyTavern && W.SillyTavern.getContext ? W.SillyTavern.getContext() : null;
const pu = ctx && ctx.powerUserSettings; if (!pu || typeof pu.custom_css !== 'string') return;
const now = strip(pu.custom_css); const m = now.slice(0, 300).match(MARK); if (!m) return;
if (now !== live.css && !(orig && now === orig.txt)) return;
const want = live.css.replace(MARK, k => k + '/*xp-boot*/' + (H.classList.contains('xp-day') ? DAYV : '') + '/*xp-boot-end*/');
if (pu.custom_css === want || want === lastSaved) return;
pu.custom_css = want; lastSaved = want; lastDay = H.classList.contains('xp-day');
const ta = D.getElementById('customCSS'); if (ta) ta.value = want;
if (typeof ctx.saveSettingsDebounced === 'function') ctx.saveSettingsDebounced();
} catch (e) { /* 存不了就算了，只是下次开场还会先看到旧的 */ }
};
let persistT = 0;
const persistSoon = () => { W.clearTimeout(persistT); persistT = W.setTimeout(persist, 1500); };
cleanups.push(() => W.clearTimeout(persistT));
if (W.MutationObserver) { const hmo = new W.MutationObserver(() => { if (lastDay !== null && H.classList.contains('xp-day') !== lastDay) persistSoon(); }); hmo.observe(H, { attributes: true, attributeFilter: ['class'] }); cleanups.push(() => hmo.disconnect()); }
swap();
if (W.MutationObserver) { const mo = new W.MutationObserver(swap); mo.observe(st, { childList: true, characterData: true, subtree: true }); cleanups.push(() => mo.disconnect()); }
})();
const ST_OWN = '#sheld, #top-bar, #top-settings-holder, #bg1, #bg_custom, #movingDivs, #form_sheld, #rightNavHolder, #leftNavHolder, .drawer-content, #left-nav-panel, #right-nav-panel, dialog, .popup, #toast-container, .zoomed_avatar, #character_popup, #world_popup, #load-spinner, #preloader, #expression-wrapper, .expression-holder, #visual-novel-wrapper, #jhfix-qr-toggle, script, style, link, template, noscript, iframe, img, svg, canvas, video, audio';
const PLUG_PROPS = ['max-height', 'overflow-y', 'top'];
const plugFixed = new Set();
const unplug = el => {
const orig = JSON.parse(el.dataset.jhfixPlug || '{}');
PLUG_PROPS.forEach(k => { if (k in orig) { if (orig[k]) el.style.setProperty(k, orig[k][0], orig[k][1]); else el.style.removeProperty(k); } });
delete el.dataset.jhfixPlug; plugFixed.delete(el);
};
const plugSet = (el, k, v) => {
const orig = JSON.parse(el.dataset.jhfixPlug || '{}');
if (!(k in orig)) orig[k] = el.style.getPropertyValue(k) ? [el.style.getPropertyValue(k), el.style.getPropertyPriority(k)] : null;
el.dataset.jhfixPlug = JSON.stringify(orig);
el.style.setProperty(k, v, 'important'); plugFixed.add(el);
};
const plugScan = () => {
if (!FEAT.plugFit || !D.body) return;
const vvp = W.visualViewport, vw = layW();
if (vvp && W.innerHeight - vvp.height * vvp.scale > 120) return;
const vh = vvp ? vvp.height * vvp.scale : W.innerHeight;
const lim = Math.max(160, Math.floor(vh - 16)) + 'px';
plugFixed.forEach(el => { if (el.isConnected && el.style.getPropertyValue('max-height') && el.style.getPropertyValue('max-height') !== lim && 'max-height' in JSON.parse(el.dataset.jhfixPlug || '{}')) el.style.setProperty('max-height', lim, 'important'); });
const done = [];
const visit = (el, depth) => {
if (depth > 3 || el.nodeType !== 1 || el.matches(ST_OWN)) return;
if (!el.offsetWidth && !el.offsetHeight && !el.dataset.jhfixPlug) return;
if (done.some(d => d.contains(el))) return;
const cs = W.getComputedStyle(el);
if (cs.display === 'none' || cs.visibility === 'hidden') return;
const r = el.getBoundingClientRect();
const big = r.width >= vw * .3 && r.height >= 120 && r.bottom > 0 && r.top < vh;
if (big && (r.top < -2 || r.bottom > vh + 2) && cs.overflowY !== 'auto' && cs.overflowY !== 'scroll' || big && el.dataset.jhfixPlug && (r.top < -2 || r.bottom > vh + 2)) {
plugSet(el, 'max-height', lim); plugSet(el, 'overflow-y', 'auto');
const r2 = el.getBoundingClientRect();
if (r2.top < 4 && /fixed|absolute/.test(cs.position)) plugSet(el, 'top', ((parseFloat(cs.top) || 0) + 8 - r2.top) + 'px');
done.push(el); return;
}
[...el.children].forEach(c => visit(c, depth + 1));
};
[...D.body.children].forEach(c => visit(c, 0));
plugFixed.forEach(el => { if (!el.isConnected) plugFixed.delete(el); });
};
let plugT = [];
const plugSoon = () => { plugT.forEach(t => W.clearTimeout(t)); plugT = [500].map(ms => W.setTimeout(plugScan, ms)); };
on(D, 'click', plugSoon, true);
on(W, 'resize', plugSoon);
if (W.visualViewport) on(W.visualViewport, 'resize', plugSoon);
featHooks.plugFit = () => { if (FEAT.plugFit) plugScan(); else [...plugFixed].forEach(unplug); };
cleanups.push(() => { plugT.forEach(t => W.clearTimeout(t)); [...plugFixed].forEach(unplug); });
const vv = W.visualViewport;
const diag = () => {
const r = el => { const e = D.querySelector(el); if (!e) return '无'; const b = e.getBoundingClientRect(); const s = W.getComputedStyle(e); return `${Math.round(b.top)}/${Math.round(b.height)} 滚${Math.round(e.scrollTop)}/${e.scrollHeight} ${s.overflowY}`; };
const bar = D.getElementById('qr--bar');
const lines = [
`美化助手 v${VERSION} ${iPadOS ? 'iPad' : touch ? '触屏' : '电脑'}`,
`窗口 ${W.innerWidth}×${W.innerHeight} 可见 ${vv ? Math.round(vv.width) + '×' + Math.round(vv.height) + ' 偏' + Math.round(vv.offsetTop) : '无'} 页滚 ${Math.round(W.scrollY)}`,
(() => { const vOf = t => { const m = String(t || '').slice(0, 400).match(/xipai-css (v\d{8}-\d+)/); return m ? m[1] : '无'; }; let saved = ''; try { saved = W.SillyTavern.getContext().powerUserSettings.custom_css || ''; } catch (e) { /* 读不到 */ }
return `发布版 ${(window.__meihuaRel && window.__meihuaRel.版) || '不是加载器装的'} | 页面样式 ${vOf((D.getElementById('custom-style') || {}).textContent)} | 开场用的 ${vOf(saved)}${/xp-boot\*\/html/.test(saved) ? ' 日' : /xp-boot/.test(saved) ? ' 夜' : ' 没存'}`; })(),
`顶栏 ${r('#top-settings-holder')}`,
(() => { const ms = [...D.querySelectorAll('#chat .mes')].slice(-3); const ems = ms.flatMap(m => [...m.querySelectorAll('.mes_text :is(em, i:not([class*="fa"]))')]); const nm = e => e ? e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '') : '无';
const k = sel => ms.reduce((n, m) => n + m.querySelectorAll('.mes_text ' + sel).length, 0); const e = ems[ems.length - 1];
return `心里描写 ${ems.length} 处 点开 ${ems.filter(x => x.classList.contains('xp-seen')).length}` + (e ? ` 最后一处 ${nm(e)} 在 ${nm(e.parentElement)} 底 ${W.getComputedStyle(e).backgroundColor}` : '') + ` | i ${k('i')} mark ${k('mark')} 引用 ${k('blockquote')}`; })(),
`聊天 ${r('#sheld')} 宽${Math.round((D.getElementById('sheld') || { getBoundingClientRect: () => ({ width: 0 }) }).getBoundingClientRect().width)}`,
`世界书 ${r('#WorldInfo')}`,
`条目 ${r('#world_popup_entries_list')}`,
`按钮行 ${bar ? bar.querySelectorAll('.qr--button').length + '个 宽' + bar.scrollWidth + '/' + bar.clientWidth : '无'}`,
`主题 ${(D.getElementById('themes') || {}).value || '?'}`,
`系统深色 ${W.matchMedia('(prefers-color-scheme: dark)').matches ? '是' : '否'}`,
`页宽 ${H.scrollWidth} 缩放 ${vv ? vv.scale.toFixed(2) : '?'} 像素比 ${W.devicePixelRatio} ${W.matchMedia('(max-width: 1000px)').matches ? '手机排版' : '电脑排版'} 正文宽 ${W.getComputedStyle(H).getPropertyValue('--sheldWidth').trim()}`,
...(H.scrollWidth > W.innerWidth + 1 ? [(() => { const e = [...D.querySelectorAll('body *')].find(x => { const b = x.getBoundingClientRect(); return b.width > 0 && b.right > W.innerWidth + 1; }); return e ? `伸出窗口 ${(e.id ? '#' + e.id : '') + '.' + String(e.className || e.tagName).trim().split(/\s+/).slice(0, 2).join('.')}` : ''; })()] : []),
...(() => {
const chat = D.getElementById('chat'); if (!chat) return [];
const kids = [...chat.children]; const mesIdx = kids.map((k, i) => k.classList.contains('mes') ? i : -1).filter(i => i >= 0);
const from = mesIdx.length ? mesIdx[Math.max(0, mesIdx.length - 3)] : 0;
const SKIP = '.mes, .mes_block, .mes_text, .avatar, .avatar *, .mesAvatarWrapper, .ch_name, .ch_name *, .mes_buttons, .mes_buttons *, .mes_edit_buttons, .mes_edit_buttons *, .mes_reasoning_header, .mes_reasoning_details, .mes_reasoning_details *, .swipe_left, .swipe_right, .swipeRightBlock, .swipeRightBlock *, .mes_text pre, .mes_text pre *, .mes_text code';
const pool = kids.slice(from).flatMap(k => [k, ...k.querySelectorAll('*')]);
return pool.filter(e => {
if (e.matches(SKIP)) return false;
const b = e.getBoundingClientRect(); if (b.width < 60 || b.height < 16) return false;
const cs = W.getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none') return false;
const c = rgbOf(cs.backgroundColor); return c && (c[3] === undefined || c[3] > .3);
}).slice(0, 5).map(e => `底色 ${(e.id ? '#' + e.id + ' ' : '') + '.' + String(e.className || e.tagName).trim().split(/\s+/).slice(0, 3).join('.')} ${W.getComputedStyle(e).backgroundColor}「${(e.textContent || '').trim().slice(0, 8)}」`);
})(),
...[...plugFixed].slice(0, 4).map(e => { const b = e.getBoundingClientRect(); return `插件窗口已挪 ${(e.id ? '#' + e.id : '') + '.' + String(e.className || e.tagName).trim().split(/\s+/).slice(0, 2).join('.')} ${Math.round(b.top)}/${Math.round(b.height)} 限高${e.style.maxHeight || '无'} 顶${e.style.top || '无'}`; }),
(() => { const sh = D.getElementById('sheld'), b = sh && sh.getBoundingClientRect(); if (!b || b.left < 30) return '背景落点 两侧没有空'; const e = D.elementFromPoint(Math.round(b.left / 2), Math.round(W.innerHeight / 2)); return `背景落点 ${e ? (e.id ? '#' + e.id : e.tagName) + '.' + String(e.className || '').trim().split(/\s+/).slice(0, 2).join('.') : '无'}`; })(),
...[...D.querySelectorAll('.drawer-content.openDrawer')].map(e => { const b = e.getBoundingClientRect(); return `开着 ${e.id || e.className.split(' ')[0]} ${Math.round(b.left)},${Math.round(b.top)} ${Math.round(b.width)}×${Math.round(b.height)} 滚${e.scrollHeight}/${e.clientHeight} 横${e.scrollLeft}/${e.scrollWidth - e.clientWidth}`; }),
(() => { const vv = W.visualViewport; const t = D.createElement('div'); t.style.cssText = 'position:fixed;top:0;height:100dvh;width:1px;visibility:hidden'; D.body.appendChild(t); const dv = Math.round(t.getBoundingClientRect().height); t.remove(); const tb = D.getElementById('top-bar'), tr = tb && tb.getBoundingClientRect(); return `打开后${BOOT_S}秒起来 | 顶栏${tr ? Math.round(tr.top) : '无'} dvh${dv} 页高${W.innerHeight} 写的${H.style.getPropertyValue('--jhfix-vh') || '无'} | 页面偏移 横${Math.round(W.scrollX)} 竖${Math.round(W.scrollY)} 宽${D.documentElement.scrollWidth}/${W.innerWidth}` + (vv ? ` 缩放${vv.scale.toFixed(2)} 视口偏${Math.round(vv.offsetLeft)},${Math.round(vv.offsetTop)} 看得见${Math.round(vv.height)}` : ''); })(),
];
(() => {
const c = D.getElementById('chat'); if (!c) return;
const last = [...c.querySelectorAll(':scope > .mes')].filter(m => m.getBoundingClientRect().height > 0).pop(); if (!last) return;
const slack = Math.round(c.scrollHeight - (last.getBoundingClientRect().bottom - c.getBoundingClientRect().top + c.scrollTop));
const after = [];
for (let n = last.nextElementSibling; n; n = n.nextElementSibling) { const cs = W.getComputedStyle(n); after.push(`${n.id ? '#' + n.id : '.' + String(n.className || n.tagName).trim().split(/\s+/).slice(0, 2).join('.')} 高${Math.round(n.getBoundingClientRect().height)} 边${cs.marginTop}/${cs.marginBottom} ${cs.display}`); }
lines.push(`聊天末尾 留白${slack} 内边${W.getComputedStyle(c).paddingBottom} 末条边${W.getComputedStyle(last).marginBottom}${after.length ? ' 后面还有' + after.length + '个：' + after.slice(0, 4).join('；') : ''}`);
})();
console.info('[美化助手]\n' + lines.join('\n'));
W.toastr.info(lines.join('<br>'), '', { timeOut: 15000, escapeHtml: false });
};
if (typeof eventOn === 'function' && typeof getButtonEvent === 'function') eventOn(getButtonEvent('适配检测'), diag);
const finish = () => {
window.addEventListener('pagehide', () => cleanups.splice(0).reverse().forEach(f => { try { f(); } catch (e) { /* 卸载时尽量清 */ } }));
};
const PANE = '.drawer-content, #left-nav-panel, #right-nav-panel, .popup-content, .scrollableInner, #world_popup_entries_list';
on(D, 'scroll', ev => {
const t = ev.target;
if (t === D) { const vv = W.visualViewport; if (W.scrollX > 0 && (!vv || vv.scale < 1.01)) W.scrollTo(0, W.scrollY); return; }
if (!t || t.nodeType !== 1 || !t.scrollLeft) return;
if (!t.closest || !t.closest('.drawer-content, #left-nav-panel, #right-nav-panel, .popup, #movingDivs')) return;
const ox = W.getComputedStyle(t).overflowX; if (ox === 'hidden' || ox === 'clip' || t.matches(PANE)) t.scrollLeft = 0;
}, { capture: true, passive: true });
if (!touch) {
finish();
console.info(`[美化助手] v${VERSION} 电脑：只排快捷按钮`);
return;
}
H.classList.add('jhfix-touch');
const applyTouchCls = () => { H.classList.toggle('jhfix-wi', FEAT.wiScroll); H.classList.toggle('jhfix-drag', FEAT.dragGuard); };
applyTouchCls(); featHooks.wiScroll = applyTouchCls; featHooks.dragGuard = applyTouchCls;
cleanups.push(() => { H.classList.remove('jhfix-touch', 'jhfix-tablet', 'jhfix-wi', 'jhfix-drag', 'jhfix-kb'); H.style.removeProperty('--jhfix-vh'); });
const GRIP = 48;
const HANDLE_SEL = '.drag-handle, .handle, .drag, .grip, [class*="drag-handle"], [class*="draghandle"], .fa-grip, .fa-grip-vertical, .fa-grip-lines, .fa-grip-lines-vertical, .fa-bars, .fa-up-down-left-right, .fa-arrows-up-down';
const dragCtx = t => {
let h5 = null;
for (let el = t, n = 0; el && el !== D.body && n < 15; el = el.parentElement, n++) {
if (!h5 && el.getAttribute && (el.getAttribute('draggable') === 'true' || (el.dataset && el.dataset.jhfixDrag))) h5 = el;
if (el.classList && el.classList.contains('ui-sortable')) return { list: el, kind: 'jq', h5 };
if (Object.keys(el).some(k => k.startsWith('Sortable'))) return { list: el, kind: 'sjs', h5 };
}
return h5 ? { list: h5.parentElement, kind: 'h5', h5 } : null;
};
const inGrip = (ctx, t, x) => {
const item = ctx.kind === 'h5' ? ctx.h5 : [...ctx.list.children].find(c => c.contains(t));
if (!item) return true;
const hd = [...item.querySelectorAll(HANDLE_SEL)].map(h => h.getBoundingClientRect()).find(b => b.width > 0 && b.height > 0);
if (hd) return x >= hd.left - 8 && x <= hd.right + 8;
return x - item.getBoundingClientRect().left <= GRIP;
};
const gate = e => {
if (!FEAT.dragGuard) return;
if (e.type === 'pointerdown' && e.pointerType !== 'touch') return;
const t = e.target; if (!t || !t.closest) return;
const ctx = dragCtx(t); if (!ctx) return;
const p = e.touches ? e.touches[0] : e; if (!p) return;
if (inGrip(ctx, t, p.clientX)) {
if (ctx.kind === 'jq' && e.type === 'touchstart') {
const $ = W.jQuery; let inst = null;
try { inst = $ && $(ctx.list).sortable('instance'); } catch (err) { inst = null; }
if (inst) {
const item = [...ctx.list.children].find(c => c.contains(t));
const hasHd = item && [...item.querySelectorAll(HANDLE_SEL)].some(h => h.getBoundingClientRect().width > 0);
if (inst.options.handle && !hasHd) $(ctx.list).sortable('option', 'handle', false);
if ((inst.options.delay || 0) !== 350) $(ctx.list).sortable('option', 'delay', 350);
}
}
return;
}
e.stopPropagation();
if (ctx.h5) { ctx.h5.setAttribute('draggable', 'false'); ctx.h5.dataset.jhfixDrag = '1'; }
};
on(D, 'pointerdown', gate, { capture: true, passive: true });
on(D, 'touchstart', gate, { capture: true, passive: true });
const restoreDrag = () => W.setTimeout(() => D.querySelectorAll('[data-jhfix-drag]').forEach(el => { el.setAttribute('draggable', 'true'); delete el.dataset.jhfixDrag; }), 400);
on(D, 'touchend', restoreDrag, { capture: true, passive: true });
on(D, 'touchcancel', restoreDrag, { capture: true, passive: true });
const isTyping = () => {
const a = D.activeElement;
return !!a && (a.tagName === 'TEXTAREA' || (a.tagName === 'INPUT' && !/^(checkbox|radio|range|button|submit|color|file)$/i.test(a.type)) || a.isContentEditable);
};
let baseW = 0, baseH = 0, focusAt = 0, vhT = 0;
const DVH_OK = !!(W.CSS && W.CSS.supports && W.CSS.supports('height', '100dvh'));
let dvhEl = null;
const dvhPx = () => {
if (!DVH_OK) return 0;
if (!dvhEl || !dvhEl.isConnected) { dvhEl = D.createElement('div'); dvhEl.style.cssText = 'position:fixed;left:-9px;top:0;width:1px;height:100dvh;visibility:hidden;pointer-events:none'; D.body.appendChild(dvhEl); cleanups.push(() => dvhEl && dvhEl.remove()); }
return dvhEl.getBoundingClientRect().height;
};
const kbUp = () => {
if (!isTyping()) return false;
if (!vv || Date.now() - focusAt < 1000) return true;
return Math.max(baseH, W.innerHeight) - vv.height * vv.scale > 120;
};
const scroller = a => { for (let e = a && a.parentElement; e && e !== D.body; e = e.parentElement) { const oy = W.getComputedStyle(e).overflowY; if ((oy === 'auto' || oy === 'scroll') && e.scrollHeight > e.clientHeight + 2) return e; } return null; };
let revealed = null;
on(D, 'focusin', () => { revealed = null; }, true);
const reveal = (a, box, vh) => {
if (!a.isConnected) return;
const cr = box.getBoundingClientRect(), ar = a.getBoundingClientRect();
const top = Math.max(cr.top, 0) + 8, bottom = Math.min(cr.bottom, vh) - 8;
if (ar.height > bottom - top || ar.top < top) box.scrollTop += ar.top - top;
else if (ar.bottom > bottom) box.scrollTop += ar.bottom - bottom + 4;
};
const resetScroll = () => {
if (W.scrollY || W.scrollX || (vv && vv.scale < 1.02 && (vv.offsetTop > 1 || vv.offsetLeft > 1))) W.scrollTo(0, 0);
if (H.scrollTop) H.scrollTop = 0;
if (D.body.scrollTop) D.body.scrollTop = 0;
const sheld = D.getElementById('sheld');
if (sheld && sheld.scrollTop) sheld.scrollTop = 0;
};
const update = () => {
const h = vv ? vv.height * vv.scale : W.innerHeight;
if (vv) { if (layW() !== baseW) { baseW = layW(); baseH = 0; } baseH = Math.max(baseH, vv.height * vv.scale); }
H.classList.toggle('jhfix-tablet', FEAT.touchFit && layW() > 1000);
W.clearTimeout(vhT);
const used = H.classList.contains('jhfix-tablet') || H.classList.contains('jhfix-zen-hide') || H.classList.contains('jhfix-input-full');
const cur = parseFloat(H.style.getPropertyValue('--jhfix-vh')) || 0;
const kb = !!vv && Math.max(baseH, W.innerHeight) - h > 120;
H.classList.toggle('jhfix-kb', kb);
if (!used || (!kb && DVH_OK && Math.abs(dvhPx() - h) < 2)) { if (cur) H.style.removeProperty('--jhfix-vh'); }
else if (Math.abs(h - cur) >= 2) {
const write = () => H.style.setProperty('--jhfix-vh', Math.round(h) + 'px');
if (cur && Math.abs(h - cur) < 80 && kbUp()) vhT = W.setTimeout(write, 250); else write();
}
if (!FEAT.kbReset) return;
if (kbUp()) {
if ((W.scrollY || (vv && vv.offsetTop > 1)) && H.classList.contains('jhfix-tablet')) {
const a = D.activeElement, r = a && a.getBoundingClientRect ? a.getBoundingClientRect() : null;
const box = scroller(a);
if (box) {
W.scrollTo(0, 0);
if (revealed !== a) { revealed = a; W.requestAnimationFrame(() => reveal(a, box, h)); }
} else if (r && r.top + W.scrollY >= -2 && r.bottom + W.scrollY <= h + 2) W.scrollTo(0, 0);
}
} else resetScroll();
};
const timers = [];
cleanups.push(() => timers.forEach(t => W.clearTimeout(t)));
vhHook = update; cleanups.push(() => { vhHook = null; W.clearTimeout(vhT); });
const later = () => { update(); for (const ms of [60, 250, 600]) timers.push(W.setTimeout(update, ms)); };
if (vv) { on(vv, 'resize', update); on(vv, 'scroll', update); }
let scrollRaf = 0;
on(D, 'scroll', ev => {
const t = ev.target;
if (t !== D && t !== H && t !== D.body && t.id !== 'sheld') return;
if (!FEAT.kbReset || scrollRaf || kbUp()) return;
scrollRaf = W.requestAnimationFrame(() => { scrollRaf = 0; if (!kbUp()) resetScroll(); });
}, { capture: true, passive: true });
let checkT = 0;
const checkSoon = ms => { W.clearTimeout(checkT); checkT = W.setTimeout(update, ms); };
cleanups.push(() => W.clearTimeout(checkT));
on(D, 'touchend', () => checkSoon(350), { capture: true, passive: true });
on(D, 'touchcancel', () => checkSoon(350), { capture: true, passive: true });
on(D, 'focusin', () => { if (isTyping()) { focusAt = Date.now(); checkSoon(1100); } }, true);
const SW_IDS = ['bg1', 'bg_custom', 'expression-wrapper'];
const onBg = t => { for (let e = t; e && e !== D.body; e = e.parentElement) if (SW_IDS.includes(e.id)) return true; return false; };
let sw = null, swRaf = 0, mvRaf = 0, pend = 0, swC = null;
const swStop = () => { if (swRaf) { W.cancelAnimationFrame(swRaf); swRaf = 0; } };
const flush = () => { mvRaf = 0; if (swC && pend) { swC.scrollTop += pend; pend = 0; } };
cleanups.push(() => { swStop(); if (mvRaf) W.cancelAnimationFrame(mvRaf); });
const swStart = ev => {
sw = null; swStop();
if (!H.classList.contains('jhfix-tablet') || !ev.touches || ev.touches.length !== 1 || !onBg(ev.target)) return;
const c = D.getElementById('chat'); if (!c || [...D.querySelectorAll('.drawer-content.openDrawer:not(.pinnedOpen)')].some(el => { const b = el.getBoundingClientRect(); return b.width > 40 && b.height > 40 && b.right > 0 && b.left < W.innerWidth && b.bottom > 0 && b.top < W.innerHeight && W.getComputedStyle(el).visibility !== 'hidden'; })) return;
const p = ev.touches[0];
swC = c; pend = 0;
sw = { x: p.clientX, y: p.clientY, last: p.clientY, on: false, pts: [[ev.timeStamp, p.clientY]] };
};
const swMove = ev => {
if (!sw || !ev.touches || !ev.touches.length) return;
const p = ev.touches[0];
if (!sw.on) {
const dx = Math.abs(p.clientX - sw.x), dy = Math.abs(p.clientY - sw.y);
if (dy < 6 && dx < 6) return;
if (dx > dy) { sw = null; return; }
sw.on = true; sw.last = p.clientY;
}
pend += sw.last - p.clientY; sw.last = p.clientY;
sw.pts.push([ev.timeStamp, p.clientY]); while (sw.pts.length > 2 && ev.timeStamp - sw.pts[0][0] > 100) sw.pts.shift();
if (!mvRaf) mvRaf = W.requestAnimationFrame(flush);
};
const swEnd = ev => {
const s = sw; sw = null;
if (mvRaf) { W.cancelAnimationFrame(mvRaf); flush(); }
if (!s || !s.on) return;
const a = s.pts[0], b = s.pts[s.pts.length - 1];
if (!a || !b || ev.timeStamp - b[0] > 100 || b[0] - a[0] < 10) return;
let v = (a[1] - b[1]) / (b[0] - a[0]);
if (Math.abs(v) < .1) return;
v = Math.max(-6, Math.min(6, v));
let prev = W.performance.now();
const step = now => {
const dt = Math.min(34, now - prev); prev = now;
const before = swC.scrollTop; swC.scrollTop = before + v * dt;
v *= Math.pow(.998, dt);
swRaf = Math.abs(v) > .02 && swC.scrollTop !== before ? W.requestAnimationFrame(step) : 0;
};
swRaf = W.requestAnimationFrame(step);
};
on(D, 'touchstart', swStart, { capture: true, passive: true });
on(D, 'touchmove', swMove, { capture: true, passive: true });
on(D, 'touchend', swEnd, { capture: true, passive: true });
on(D, 'touchcancel', () => { sw = null; pend = 0; }, { capture: true, passive: true });
const FIT_PROPS = ['left', 'right', 'width', 'max-width', 'min-width', 'top', 'max-height'];
const unfit = el => { if (!el.dataset.jhfixFit) return; FIT_PROPS.forEach(p => el.style.removeProperty(p)); delete el.dataset.jhfixFit; };
const fit = el => {
unfit(el);
if (!FEAT.panelFit || !el.classList.contains('openDrawer')) return;
const r = el.getBoundingClientRect(); if (r.width < 2) return;
const vw = layW(), vh = vv ? vv.height * vv.scale : W.innerHeight;
let changed = false;
if (r.right > vw + 1 || r.left < -1) {
const w = Math.min(r.width, vw - 8), want = Math.max(4, Math.min(r.left, vw - w - 4));
const cur = parseFloat(W.getComputedStyle(el).left) || 0;
el.style.setProperty('left', (cur + want - r.left) + 'px', 'important');
el.style.setProperty('right', 'auto', 'important');
el.style.setProperty('width', w + 'px', 'important'); el.style.setProperty('max-width', w + 'px', 'important'); el.style.setProperty('min-width', '0', 'important');
changed = true;
}
const bar = D.getElementById('top-settings-holder'), b = bar && bar.getBoundingClientRect();
const r2 = el.getBoundingClientRect();
if (b && b.height && r2.top < b.bottom - 2 && r2.left < b.right && r2.right > b.left) {
const isSide = el.id === 'left-nav-panel' || el.id === 'right-nav-panel' || el.classList.contains('fillLeft') || el.classList.contains('fillRight');
if (isSide) {
const curT = parseFloat(W.getComputedStyle(el).top) || 0;
el.style.setProperty('top', (curT + b.bottom - r2.top) + 'px', 'important');
el.style.setProperty('max-height', Math.max(120, vh - b.bottom) + 'px', 'important');
changed = true;
}
}
if (changed) el.dataset.jhfixFit = '1';
};
const fitSoon = el => { fit(el); [60, 450].forEach(ms => timers.push(W.setTimeout(() => fit(el), ms))); };
const panels = [...D.querySelectorAll('.drawer-content, #left-nav-panel, #right-nav-panel')];
if (W.MutationObserver && panels.length) {
const fmo = new W.MutationObserver(list => list.forEach(m => {
const el = m.target;
if (el.classList.contains('openDrawer')) { if (!el.dataset.jhfixFit) fitSoon(el); }
else timers.push(W.setTimeout(() => { if (!el.classList.contains('openDrawer')) unfit(el); }, 800));
}));
panels.forEach(el => fmo.observe(el, { attributes: true, attributeFilter: ['class'] }));
cleanups.push(() => { fmo.disconnect(); panels.forEach(unfit); });
panels.forEach(el => { if (el.classList.contains('openDrawer')) fitSoon(el); });
const refit = () => panels.forEach(el => { if (el.classList.contains('openDrawer')) fitSoon(el); });
on(W, 'resize', refit);
const bar = D.getElementById('top-settings-holder');
if (W.ResizeObserver && bar) { const fro = new W.ResizeObserver(refit); fro.observe(bar); cleanups.push(() => fro.disconnect()); }
featHooks.touchFit = featHooks.panelFit = () => { update(); panels.forEach(el => { if (el.classList.contains('openDrawer')) fitSoon(el); else unfit(el); }); };
}
const KEEP = '.drawer-content, #top-settings-holder, #top-bar, dialog, .popup, .select2-container, .select2-dropdown, #toast-container, .ui-autocomplete, .list-group, #extensionsMenu, #options, .options-content, #options_button, #extensionsMenuButton, #character_popup, #world_popup, .zoomed_avatar, .ui-datepicker, .shadow_popup, #dialogue_popup, .ctx_menu, #ctx_menu, .ui-dialog, [popover], #send_form, #form_sheld';
let downIn = false, downX = 0, downY = 0;
on(D, 'pointerdown', ev => { const t = ev.target; downIn = !!(t && t.closest && t.closest(KEEP)); downX = ev.clientX; downY = ev.clientY; }, true);
const ST_BASE = '#sheld, #top-bar, #top-settings-holder, .drawer-content, #bg1, #bg_custom, dialog, .popup, #toast-container, #character_popup, #world_popup, .zoomed_avatar';
let hold = null;
const holdStart = ev => {
hold = null;
const t = ev.target;
if (!t || !t.closest || t === D.body || t === H || t.closest(ST_BASE)) return;
const drawers = [...D.querySelectorAll('.openDrawer:not(.pinnedOpen)')];
if (!drawers.length) return;
const p = ev.touches ? ev.touches[0] : ev; if (!p) return;
hold = { drawers, icons: [...D.querySelectorAll('.openIcon:not(.drawerPinnedOpen)')], x: p.clientX, y: p.clientY, moved: false, kept: false, touch: !!ev.touches };
};
const holdKeep = () => {
if (!hold) return;
hold.drawers.forEach(el => { if (el.isConnected && !el.classList.contains('openDrawer')) { el.classList.add('openDrawer'); el.classList.remove('closedDrawer'); hold.kept = true; } });
if (hold.kept) hold.icons.forEach(el => { el.classList.add('openIcon'); el.classList.remove('closedIcon'); });
};
const holdMove = ev => {
if (!hold || hold.moved) return;
const p = ev.touches ? ev.touches[0] : ev; if (!p) return;
if (Math.hypot(p.clientX - hold.x, p.clientY - hold.y) > 8) hold.moved = true;
};
const holdEnd = ev => {
if (!hold || (ev.type === 'mouseup') === hold.touch) return;
const h = hold; hold = null;
if (h.moved || !h.kept) return;
h.drawers.forEach(el => { if (el.classList.contains('openDrawer')) { el.classList.remove('openDrawer'); el.classList.add('closedDrawer'); } });
h.icons.forEach(el => { if (el.classList.contains('openIcon')) { el.classList.remove('openIcon'); el.classList.add('closedIcon'); } });
};
on(D, 'touchstart', holdStart, { capture: true, passive: true }); on(D, 'mousedown', holdStart, true);
on(W, 'touchstart', holdKeep, { passive: true }); on(W, 'mousedown', holdKeep);
on(D, 'touchmove', holdMove, { capture: true, passive: true }); on(D, 'mousemove', holdMove, true);
on(D, 'touchend', holdEnd, true); on(D, 'touchcancel', holdEnd, true); on(D, 'mouseup', holdEnd, true);
const closeOpen = ev => {
if (!FEAT.tapClose) return;
const t = ev.target;
if (!t || !t.closest || t.closest(KEEP)) return;
if (Math.hypot(ev.clientX - downX, ev.clientY - downY) > 8) return;
const wasIn = downIn; downIn = false;
if (wasIn) return;
const path = ev.composedPath ? ev.composedPath() : [];
if (path.some(n => n && n.matches && n.matches(KEEP))) return;
if (!t.isConnected) return;
const x = ev.clientX, y = ev.clientY;
const open = [...D.querySelectorAll('.drawer-content.openDrawer')].filter(el => { if (el.classList.contains('pinnedOpen')) return false; const b = el.getBoundingClientRect(); return b.width > 40 && b.height > 40 && b.right > 0 && b.left < W.innerWidth && b.bottom > 0 && b.top < W.innerHeight; });
if (!open.length) return;
if (open.some(el => { const b = el.getBoundingClientRect(); return x >= b.left && x <= b.right && y >= b.top && y <= b.bottom; })) return;
ev.preventDefault(); ev.stopPropagation();
open.forEach(el => {
const tog = el.closest('.drawer') && el.closest('.drawer').querySelector(':scope > .drawer-toggle');
if (tog) tog.click();
});
};
on(D, 'click', closeOpen, true);
let avSrc = '';
on(D, 'click', ev => { const a = ev.target && ev.target.closest && ev.target.closest('#chat .mes .avatar'); const i = a && a.querySelector('img'); if (i) avSrc = i.currentSrc || i.src || ''; }, true);
const watchZoom = z => {
const img = z.querySelector('img'); if (!img) return;
const fall = () => {
if (img.dataset.jhfixFall || !avSrc || img.src === avSrc) return;
console.warn('[美化助手] 大图没加载出来，换用小图', img.getAttribute('src'));
img.dataset.jhfixFall = '1'; img.removeAttribute('data-izoomify-url'); img.src = avSrc;
};
img.addEventListener('error', fall);
if (!img.getAttribute('src') || (img.complete && !img.naturalWidth)) fall();
};
const zmo = new W.MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1 && n.classList.contains('zoomed_avatar')) watchZoom(n); })));
zmo.observe(D.body, { childList: true }); cleanups.push(() => zmo.disconnect());
on(W, 'resize', later);
on(W, 'orientationchange', later);
on(D, 'focusout', () => W.setTimeout(() => { if (!kbUp()) later(); }, 30), true);
update();
finish();
console.info(`[美化助手] v${VERSION} 已启用`);
})();