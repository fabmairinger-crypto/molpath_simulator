/* MolPath Simulator v2.6.0-rc1 — Home / Help / FOM screen
   Scope: standalone fixed home layer + help/tutorial panels + access buttons.
   Does NOT replace/wrap render(), alter case state/scoring, responsive shell,
   asset modal, i18n core behavior, or startup patch execution. Home copy is read from the central locale namespace. */
(function(){
'use strict';
const VERSION=(window.MolPathVersion&&window.MolPathVersion.app)||'v2.6.0-rc2';
const FOM=Object.freeze({
  version:(window.MolPathVersion&&window.MolPathVersion.fom)||'0.6',
  pdf:(window.MolPathVersion&&window.MolPathVersion.fomPdf)||'docs/fom/MolPath_Flight_Operations_Manual_v0.6.pdf',
  pageBase:(window.MolPathVersion&&window.MolPathVersion.fomPageBase)||'docs/fom/pages',
  pages:Number((window.MolPathVersion&&window.MolPathVersion.fomPages)||50)
});
const ROOT_ID='mpHomeScreen';
const STYLE_ID='mpHomeScreenStyle';
let root=null;
let dialog=null;
let entered=false;
let lastFocus=null;
let manualPage=1;
let manualZoom=1;
let tutorialLayer=null;
let tutorialFrame=null;
let tutorialFocus=null;
let tutorialEmergency=null;

function homeNamespace(code){
  try{
    if(window.MolPathLocaleRegistry){
      const ns=window.MolPathLocaleRegistry.namespace('home',code||lang());
      if(ns&&ns.title)return ns;
    }
  }catch(_){ }
  throw new Error('MolPath Home i18n namespace is unavailable');
}

function lang(){
  try{return window.MolPathLanguageRegistry?window.MolPathLanguageRegistry.normalize(localStorage.getItem('molpath_lang')||document.documentElement.lang||'de'):'de';}catch(_){return 'de';}
}
function baseCopy(){return homeNamespace('de');}
function tx(){return homeNamespace(lang());}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function appStats(){
  let caseCount='96', langCount='11';
  try{if(Array.isArray(window.cases))caseCount=String(window.cases.length);else if(typeof cases!=='undefined'&&Array.isArray(cases))caseCount=String(cases.length);}catch(_){}
  try{if(window.MolPathLanguageRegistry)langCount=String(window.MolPathLanguageRegistry.codes().length);}catch(_){}
  return {caseCount,langCount};
}
function logo(){return 'assets/logos/logo_patho.png';}
function easyLogo(){return 'assets/logos/logo_easygene.png';}

function addStyles(){
 if(document.getElementById(STYLE_ID))return;
 const s=document.createElement('style');s.id=STYLE_ID;s.textContent=`
#${ROOT_ID}{all:initial;position:fixed!important;inset:0!important;z-index:2147482500!important;display:block!important;width:100vw!important;height:100vh!important;height:100dvh!important;overflow:auto!important;background:radial-gradient(circle at 8% 2%,rgba(181,226,244,.85),transparent 31%),radial-gradient(circle at 94% 94%,rgba(199,235,231,.7),transparent 34%),#eef6fb!important;color:#0b1b34!important;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif!important;-webkit-font-smoothing:antialiased!important;overscroll-behavior:contain!important}
#${ROOT_ID},#${ROOT_ID} *{box-sizing:border-box!important}
#${ROOT_ID}[hidden]{display:none!important}
#${ROOT_ID} .mph-shell{width:min(1180px,calc(100% - 32px));min-height:100%;margin:0 auto;padding:clamp(18px,3vw,38px) 0 28px;display:flex;flex-direction:column;gap:20px}
#${ROOT_ID} .mph-top{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:46px}
#${ROOT_ID} .mph-mini-brand{display:flex;align-items:center;gap:10px;font-size:.84rem;font-weight:850;color:#0f4c75;letter-spacing:.01em}.mph-mini-brand img{width:42px;height:42px;object-fit:contain;border-radius:50%;filter:drop-shadow(0 6px 12px rgba(15,76,117,.12))}
#${ROOT_ID} .mph-lang{display:flex;align-items:center;gap:8px;color:#475467;font-size:.78rem;font-weight:800}#${ROOT_ID} .mph-lang select{max-width:150px;border:1px solid #c9d9e7;border-radius:11px;background:#fff;padding:8px 28px 8px 10px;color:#0b1b34;font-weight:800}
#${ROOT_ID} .mph-hero{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(260px,.7fr);gap:clamp(20px,4vw,54px);align-items:center;background:rgba(255,255,255,.82);border:1px solid rgba(195,216,231,.92);border-radius:28px;padding:clamp(24px,5vw,58px);box-shadow:0 24px 70px rgba(15,35,55,.1);backdrop-filter:blur(14px)}
#${ROOT_ID} .mph-eyebrow{display:inline-flex;align-items:center;gap:8px;margin-bottom:12px;color:#0f766e;font-size:.78rem;font-weight:900;text-transform:uppercase;letter-spacing:.07em}#${ROOT_ID} .mph-eyebrow:before{content:'';width:26px;height:3px;border-radius:999px;background:linear-gradient(90deg,#0f4c75,#0f766e)}
#${ROOT_ID} h1{all:unset;display:block;color:#0f4c75;font:900 clamp(2.45rem,7vw,5.2rem)/.93 Inter,ui-sans-serif,system-ui,sans-serif;letter-spacing:-.055em;margin:0 0 18px!important}#${ROOT_ID} .mph-sub{margin:0 0 24px;color:#526276;font-size:clamp(1rem,2.1vw,1.22rem);line-height:1.55;max-width:700px}
#${ROOT_ID} .mph-actions{display:flex;gap:10px;flex-wrap:wrap}#${ROOT_ID} button{font:inherit}#${ROOT_ID} .mph-btn{border:1px solid #cad9e5;border-radius:14px;padding:12px 17px;background:#fff;color:#0f4c75;font-weight:900;cursor:pointer;min-height:48px;box-shadow:0 7px 18px rgba(15,35,55,.06)}#${ROOT_ID} .mph-btn.primary{border:0;color:#fff;background:linear-gradient(135deg,#0f4c75,#1b7aa2);box-shadow:0 12px 26px rgba(15,76,117,.22)}#${ROOT_ID} .mph-btn:hover{transform:translateY(-1px)}#${ROOT_ID} .mph-btn:active{transform:translateY(0)}
#${ROOT_ID} .mph-logo-zone{display:grid;place-items:center;min-height:240px;position:relative}#${ROOT_ID} .mph-logo-zone:before,#${ROOT_ID} .mph-logo-zone:after{content:'';position:absolute;border-radius:50%;border:1px solid rgba(27,122,162,.12)}#${ROOT_ID} .mph-logo-zone:before{width:92%;aspect-ratio:1/1}#${ROOT_ID} .mph-logo-zone:after{width:72%;aspect-ratio:1/1;border-color:rgba(15,118,110,.13)}#${ROOT_ID} .mph-logo{position:relative;z-index:1;width:min(72%,245px);height:auto;object-fit:contain;border-radius:50%;filter:drop-shadow(0 22px 38px rgba(15,76,117,.19))}
#${ROOT_ID} .mph-stats{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}#${ROOT_ID} .mph-stat{display:inline-flex;align-items:center;gap:7px;border:1px solid #d6e3ed;background:#f8fbfd;border-radius:999px;padding:7px 11px;color:#475467;font-size:.76rem;font-weight:850}#${ROOT_ID} .mph-stat b{color:#0f4c75}
#${ROOT_ID} .mph-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}#${ROOT_ID} .mph-card{appearance:none;text-align:left;border:1px solid #d5e2ec;border-radius:20px;background:rgba(255,255,255,.88);padding:20px;min-height:164px;color:#0b1b34;cursor:pointer;box-shadow:0 10px 28px rgba(15,35,55,.055);transition:.16s ease}#${ROOT_ID} .mph-card:hover{border-color:#97c5d9;transform:translateY(-2px);box-shadow:0 15px 34px rgba(15,35,55,.09)}#${ROOT_ID} .mph-card-icon{display:grid;place-items:center;width:44px;height:44px;border-radius:13px;background:#eef7fb;color:#0f4c75;font-size:1.25rem;margin-bottom:14px}#${ROOT_ID} .mph-card strong{display:block;color:#0f4c75;font-size:1rem;margin-bottom:6px}#${ROOT_ID} .mph-card span{display:block;color:#667085;font-size:.84rem;line-height:1.45}
#${ROOT_ID} .mph-interactive-tutorial{position:fixed;inset:0;z-index:12;background:#eef6fb;overflow:hidden}#${ROOT_ID} .mph-interactive-tutorial iframe{display:block;width:100%;height:100%;border:0;background:#eef6fb}#${ROOT_ID} .mph-card[data-action="tutorial"]{background:linear-gradient(145deg,#d9edf9,#c4e1f0);border-color:#86b8d2;box-shadow:0 10px 24px rgba(15,76,117,.13)}#${ROOT_ID} .mph-card[data-action="tutorial"] strong{color:#0f4c75}#${ROOT_ID} .mph-card[data-action="tutorial"] span:not(.mph-card-icon){color:#36576d}#${ROOT_ID} .mph-card[data-action="tutorial"] .mph-card-icon{background:#17658a;color:#fff}#${ROOT_ID} .mph-card[data-action="tutorial"]:hover{background:linear-gradient(145deg,#d2eafb,#b6dbea);border-color:#468caf}#${ROOT_ID} .mph-tutorial-emergency{position:absolute;right:12px;top:12px;z-index:2;border:1px solid #93b3cd;border-radius:12px;background:#fff;color:#0f4c75;font-weight:850;padding:10px 14px;cursor:pointer}#${ROOT_ID} .mph-tutorial-emergency[hidden]{display:none!important}#${ROOT_ID} .mph-foot{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;color:#667085;font-size:.74rem;padding:0 4px}#${ROOT_ID} .mph-version{font-weight:850;color:#526276}
#${ROOT_ID} .mph-dialog-layer{position:fixed;inset:0;z-index:2;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(5,15,28,.58);backdrop-filter:blur(7px)}#${ROOT_ID} .mph-dialog-layer.open{display:flex}#${ROOT_ID} .mph-dialog{width:min(900px,100%);max-height:min(86dvh,850px);overflow:auto;background:#fff;border:1px solid #d5e2ec;border-radius:22px;box-shadow:0 30px 90px rgba(5,15,28,.28)}#${ROOT_ID} .mph-dialog-head{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 18px;background:rgba(255,255,255,.96);border-bottom:1px solid #e0e9f0;backdrop-filter:blur(10px)}#${ROOT_ID} .mph-dialog-head h2{all:unset;color:#0f4c75;font-size:1.14rem;font-weight:900}#${ROOT_ID} .mph-x{display:grid;place-items:center;width:40px;height:40px;border:1px solid #d4e1eb;border-radius:11px;background:#fff;color:#0b1b34;font-size:1.35rem;font-weight:900;cursor:pointer}#${ROOT_ID} .mph-dialog-body{padding:20px}#${ROOT_ID} .mph-dialog-body>p:first-child{margin-top:0;color:#667085}
#${ROOT_ID} .mph-guide{display:grid;gap:10px}#${ROOT_ID} .mph-guide-row{display:grid;grid-template-columns:42px minmax(0,1fr);gap:12px;align-items:start;border:1px solid #e0e9f0;border-radius:15px;padding:13px;background:#fbfdfe}#${ROOT_ID} .mph-num{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#0f4c75;color:#fff;font-weight:900}#${ROOT_ID} .mph-guide-row b{display:block;color:#0f4c75;margin-bottom:3px}#${ROOT_ID} .mph-guide-row div div{color:#667085;font-size:.86rem;line-height:1.45}
#${ROOT_ID} .mph-mode-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}#${ROOT_ID} .mph-mode{border:1px solid #dce7ef;border-radius:17px;padding:17px;background:#fbfdff}#${ROOT_ID} .mph-mode-tag{display:inline-flex;border-radius:999px;padding:5px 9px;background:#e8f3ff;color:#0f4c75;font-size:.75rem;font-weight:900;margin-bottom:10px}#${ROOT_ID} .mph-mode:nth-child(2) .mph-mode-tag{background:#ecfdf3;color:#067647}#${ROOT_ID} .mph-mode:nth-child(3) .mph-mode-tag{background:#fff4e6;color:#b54708}#${ROOT_ID} .mph-mode b{display:block;margin-bottom:6px;color:#0b1b34}#${ROOT_ID} .mph-mode p{margin:0;color:#667085;font-size:.84rem;line-height:1.5}
#${ROOT_ID} .mph-news{display:grid;gap:9px}#${ROOT_ID} .mph-news-item{display:flex;gap:10px;align-items:flex-start;padding:11px 12px;border:1px solid #e1e9f0;border-radius:13px;background:#fbfdfe;color:#475467;font-size:.88rem}#${ROOT_ID} .mph-news-item:before{content:'✓';display:grid;place-items:center;flex:0 0 24px;height:24px;border-radius:50%;background:#ecfdf3;color:#087443;font-weight:900}
#${ROOT_ID} .mph-tutorial{display:grid;grid-template-columns:minmax(0,1fr) minmax(240px,.72fr);gap:18px;align-items:stretch}#${ROOT_ID} .mph-tut-copy{display:flex;flex-direction:column}#${ROOT_ID} .mph-tut-kicker{color:#0f766e;font-size:.75rem;font-weight:900;text-transform:uppercase;letter-spacing:.06em;margin-bottom:6px}#${ROOT_ID} .mph-tut-copy h3{margin:0 0 8px;color:#0f4c75;font-size:1.35rem}#${ROOT_ID} .mph-tut-copy p{color:#667085;line-height:1.55;margin:0 0 18px}#${ROOT_ID} .mph-tut-nav{display:flex;gap:8px;margin-top:auto;flex-wrap:wrap}
#${ROOT_ID} .mph-mock{min-height:290px;border:1px solid #dce7ef;border-radius:18px;padding:14px;background:linear-gradient(145deg,#f7fbfe,#edf6fb);display:grid;grid-template-columns:78px 1fr;gap:10px;overflow:hidden}#${ROOT_ID} .mph-mock-side{border-radius:12px;background:#fff;border:1px solid #dbe6ee;padding:8px;display:grid;align-content:start;gap:7px}#${ROOT_ID} .mph-mock-side i,#${ROOT_ID} .mph-mock-main i{display:block;border-radius:7px;background:#dfeaf2;height:10px}#${ROOT_ID} .mph-mock-side i:first-child{height:46px;border-radius:50%;width:46px;margin:2px auto 8px;background:#b9d7e5}#${ROOT_ID} .mph-mock-main{display:grid;grid-template-rows:56px 34px 1fr;gap:9px}#${ROOT_ID} .mph-mock-hero,#${ROOT_ID} .mph-mock-steps,#${ROOT_ID} .mph-mock-content{border:1px solid #dbe6ee;border-radius:12px;background:#fff;padding:9px}#${ROOT_ID} .mph-mock-steps{display:flex;gap:5px}#${ROOT_ID} .mph-mock-steps i{flex:1;height:auto;background:#e8f1f6}#${ROOT_ID} .mph-mock-content{display:grid;align-content:start;gap:8px}#${ROOT_ID} .mph-mock-content i:nth-child(1){width:48%;height:13px;background:#8bbcd1}#${ROOT_ID} .mph-mock-content i:nth-child(2){width:88%}#${ROOT_ID} .mph-mock-content i:nth-child(3){width:70%}#${ROOT_ID} .mph-mock-content i:nth-child(4){height:56px;background:#edf4f8}
#${ROOT_ID} .mph-mock[data-focus="library"] .mph-mock-side{box-shadow:0 0 0 3px rgba(27,122,162,.25);border-color:#1b7aa2}#${ROOT_ID} .mph-mock[data-focus="context"] .mph-mock-hero,#${ROOT_ID} .mph-mock[data-focus="asset"] .mph-mock-content,#${ROOT_ID} .mph-mock[data-focus="order"] .mph-mock-steps,#${ROOT_ID} .mph-mock[data-focus="result"] .mph-mock-content,#${ROOT_ID} .mph-mock[data-focus="decision"] .mph-mock-content,#${ROOT_ID} .mph-mock[data-focus="debrief"] .mph-mock-hero{box-shadow:0 0 0 3px rgba(15,118,110,.23);border-color:#0f766e}
#mpHomeSidebarBtn{width:100%;margin:0 0 14px;padding:10px 12px;border:1px solid var(--line);border-radius:12px;background:#fff;color:var(--primary);font-weight:900;cursor:pointer;text-align:left}#mpHomeSidebarBtn:hover{background:#f7fbfe}
#mp21HomeBtn{flex:0 0 auto}body.mp-home-open{overflow:hidden!important}
#${ROOT_ID} .mph-manual-card{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:18px;align-items:center;border:1px solid rgba(15,118,110,.24);border-radius:20px;background:linear-gradient(135deg,rgba(232,248,246,.96),rgba(255,255,255,.92));padding:18px 20px;box-shadow:0 10px 28px rgba(15,35,55,.055)}#${ROOT_ID} .mph-manual-icon{display:grid;place-items:center;width:58px;height:58px;border-radius:16px;background:#0f766e;color:#fff;font-size:.85rem;font-weight:950;letter-spacing:.08em;box-shadow:0 10px 22px rgba(15,118,110,.2)}#${ROOT_ID} .mph-manual-copy{min-width:0}#${ROOT_ID} .mph-manual-kicker{color:#0f766e;font-size:.72rem;font-weight:900;text-transform:uppercase;letter-spacing:.06em;margin-bottom:3px}#${ROOT_ID} .mph-manual-copy strong{display:block;color:#0f4c75;font-size:1.08rem;margin-bottom:3px}#${ROOT_ID} .mph-manual-copy span{display:block;color:#667085;font-size:.84rem;line-height:1.45}#${ROOT_ID} .mph-manual-actions{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}#${ROOT_ID} .mph-manual-actions .mph-btn{white-space:nowrap}
#${ROOT_ID} .mph-manual-layer{position:fixed;inset:0;z-index:8;display:none;background:#eaf3f8;color:#0b1b34}#${ROOT_ID} .mph-manual-layer.open{display:flex;flex-direction:column}#${ROOT_ID} .mph-manual-head{flex:0 0 auto;display:flex;align-items:center;gap:10px;min-height:64px;padding:9px 14px;background:rgba(255,255,255,.97);border-bottom:1px solid #d5e2ec;box-shadow:0 5px 18px rgba(15,35,55,.07);backdrop-filter:blur(10px)}#${ROOT_ID} .mph-manual-head-title{min-width:0;flex:1}#${ROOT_ID} .mph-manual-head-title b{display:block;color:#0f4c75;font-size:.98rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#${ROOT_ID} .mph-manual-head-title span{display:block;color:#667085;font-size:.72rem;margin-top:1px}#${ROOT_ID} .mph-manual-tools{display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end}#${ROOT_ID} .mph-manual-tool{display:grid;place-items:center;min-width:38px;height:38px;padding:0 10px;border:1px solid #d2e0ea;border-radius:11px;background:#fff;color:#0f4c75;font-weight:900;cursor:pointer}#${ROOT_ID} .mph-manual-tool:disabled{opacity:.4;cursor:not-allowed}#${ROOT_ID} .mph-manual-page-label{min-width:92px;text-align:center;color:#526276;font-size:.78rem;font-weight:850}#${ROOT_ID} .mph-manual-body{flex:1;min-height:0;overflow:auto;padding:20px;display:flex;justify-content:center;align-items:flex-start}#${ROOT_ID} .mph-manual-page{display:block;width:min(100%,980px);height:auto;background:#fff;box-shadow:0 18px 55px rgba(15,35,55,.17);border:1px solid #d5e2ec}#${ROOT_ID} .mph-manual-download{display:inline-flex;align-items:center;justify-content:center;text-decoration:none}
@media(max-width:900px){#${ROOT_ID} .mph-manual-card{grid-template-columns:auto 1fr}#${ROOT_ID} .mph-manual-actions{grid-column:1/-1;justify-content:flex-start;padding-left:76px}#${ROOT_ID} .mph-hero{grid-template-columns:1fr;padding:26px}#${ROOT_ID} .mph-logo-zone{order:-1;min-height:180px}#${ROOT_ID} .mph-logo{width:min(48%,190px)}#${ROOT_ID} .mph-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#${ROOT_ID} .mph-tutorial{grid-template-columns:1fr}#${ROOT_ID} .mph-mock{min-height:240px}#${ROOT_ID} .mph-mode-grid{grid-template-columns:1fr}}
@media(max-width:560px){#${ROOT_ID} .mph-manual-card{grid-template-columns:46px 1fr;gap:11px;padding:14px}#${ROOT_ID} .mph-manual-icon{width:46px;height:46px;border-radius:13px;font-size:.72rem}#${ROOT_ID} .mph-manual-actions{grid-column:1/-1;padding-left:0;display:grid;grid-template-columns:1fr 1fr;width:100%}#${ROOT_ID} .mph-manual-actions .mph-btn{width:100%;padding-left:10px;padding-right:10px}#${ROOT_ID} .mph-manual-head{align-items:flex-start;flex-wrap:wrap;padding:8px}#${ROOT_ID} .mph-manual-head-title{flex:1 1 calc(100% - 50px)}#${ROOT_ID} .mph-manual-tools{width:100%;justify-content:space-between}#${ROOT_ID} .mph-manual-page-label{min-width:auto;flex:1}#${ROOT_ID} .mph-manual-body{padding:8px}#mp21HomeBtn{min-width:36px!important;width:36px!important;padding:0!important}#${ROOT_ID} .mph-shell{width:min(100% - 18px,1180px);padding:10px 0 18px;gap:10px}#${ROOT_ID} .mph-top{padding:0 3px}#${ROOT_ID} .mph-mini-brand span{display:none}#${ROOT_ID} .mph-lang label{display:none}#${ROOT_ID} .mph-lang select{max-width:132px}#${ROOT_ID} .mph-hero{border-radius:19px;padding:19px 17px;gap:12px}#${ROOT_ID} .mph-logo-zone{min-height:132px}#${ROOT_ID} .mph-logo{width:min(42%,142px)}#${ROOT_ID} h1{font-size:clamp(2.2rem,14vw,3.5rem)!important;margin-bottom:12px!important}#${ROOT_ID} .mph-sub{font-size:.94rem;margin-bottom:17px}#${ROOT_ID} .mph-actions{display:grid;grid-template-columns:1fr}#${ROOT_ID} .mph-btn{width:100%}#${ROOT_ID} .mph-stats{margin-top:15px}#${ROOT_ID} .mph-grid{grid-template-columns:1fr;gap:9px}#${ROOT_ID} .mph-card{min-height:0;padding:14px;display:grid;grid-template-columns:42px 1fr;column-gap:11px}#${ROOT_ID} .mph-card-icon{grid-row:1/3;margin:0;width:40px;height:40px}#${ROOT_ID} .mph-card strong{margin:1px 0 3px}#${ROOT_ID} .mph-card span{grid-column:2}#${ROOT_ID} .mph-dialog-layer{padding:0;align-items:stretch}#${ROOT_ID} .mph-dialog{max-height:100dvh;border-radius:0;border:0;width:100%}#${ROOT_ID} .mph-dialog-body{padding:15px}#${ROOT_ID} .mph-mock{grid-template-columns:62px 1fr;min-height:220px;padding:9px}#${ROOT_ID} .mph-foot{padding:5px 4px 0}}
@media(prefers-reduced-motion:reduce){#${ROOT_ID} .mph-card,#${ROOT_ID} .mph-btn{transition:none!important}}
`;
 document.head.appendChild(s);
}

function langOptions(){
  try{return window.MolPathLanguageRegistry.list().map(d=>`<option value="${esc(d.code)}" ${d.code===lang()?'selected':''}>${esc(d.label)}</option>`).join('');}catch(_){return '<option value="de">Deutsch</option><option value="en">English</option>';}
}
function homeMarkup(){const t=tx(),st=appStats();return `
<div class="mph-shell">
  <div class="mph-top">
    <div class="mph-mini-brand"><img src="${logo()}" alt=""><span>MolPath Simulator</span></div>
    <div class="mph-lang"><label for="mpHomeLang">${esc(t.language)}</label><select id="mpHomeLang" aria-label="${esc(t.language)}">${langOptions()}</select></div>
  </div>
  <section class="mph-hero">
    <div>
      <div class="mph-eyebrow">${esc(t.eyebrow)}</div>
      <h1>${esc(t.title)}</h1>
      <p class="mph-sub">${esc(t.subtitle)}</p>
      <div class="mph-actions"><button class="mph-btn primary" type="button" data-action="start">${esc(entered?t.continue:t.start)}</button><button class="mph-btn" type="button" data-action="library">${esc(t.caseLibrary)}</button></div>
      <div class="mph-stats"><span class="mph-stat"><b>${esc(st.caseCount)}</b> ${esc(t.casesLabel)}</span><span class="mph-stat"><b>3</b> ${esc(t.areasLabel)}</span><span class="mph-stat"><b>${esc(st.langCount)}</b> ${esc(t.languagesLabel)}</span></div>
    </div>
    <div class="mph-logo-zone"><img class="mph-logo" src="${logo()}" alt="Institut für Pathologie Bochum"></div>
  </section>
  <section class="mph-grid" aria-label="${esc(t.help)}">
    <button class="mph-card" type="button" data-action="how"><span class="mph-card-icon">◎</span><strong>${esc(t.howTitle)}</strong><span>${esc(t.howText)}</span></button>
    <button class="mph-card" type="button" data-action="tutorial"><span class="mph-card-icon">➜</span><strong>${esc(t.tutorialTitle)}</strong><span>${esc(Object.prototype.hasOwnProperty.call(TUTORIAL_COPY86,lang())?tutorialCopy86()[3]:t.tutorialText)}</span></button>
    <button class="mph-card" type="button" data-action="modes"><span class="mph-card-icon">⌬</span><strong>${esc(t.modesTitle)}</strong><span>${esc(t.modesText)}</span></button>
    <button class="mph-card" type="button" data-action="news"><span class="mph-card-icon">✦</span><strong>${esc(t.newsTitle)}</strong><span>${esc(t.newsText)}</span></button>
  </section>
  <section class="mph-manual-card" aria-label="${esc(t.manualTitle||baseCopy().manualTitle||'Flight Operations Manual')}">
    <div class="mph-manual-icon">FOM</div>
    <div class="mph-manual-copy"><div class="mph-manual-kicker">${esc(t.manualKicker||baseCopy().manualKicker||'Complete operational reference')} · v${esc(FOM.version)}</div><strong>${esc(t.manualTitle||baseCopy().manualTitle||'Flight Operations Manual')}</strong><span>${esc(t.manualText||baseCopy().manualText||'Complete cockpit handbook and operational reference.')}</span></div>
    <div class="mph-manual-actions"><button class="mph-btn primary" type="button" data-action="manual-open">${esc(t.manualOpen||baseCopy().manualOpen||'Open manual')}</button><button class="mph-btn" type="button" data-action="manual-download">${esc(t.manualDownload||baseCopy().manualDownload||'Download PDF')}</button></div>
  </section>
  <footer class="mph-foot"><span>${esc(t.footer)}</span><span class="mph-version">${VERSION}</span></footer>
</div>
<div class="mph-dialog-layer" aria-hidden="true"><div class="mph-dialog" role="dialog" aria-modal="true"><div class="mph-dialog-head"><h2 id="mphDialogTitle"></h2><button type="button" class="mph-x" data-action="close-dialog" aria-label="${esc(t.close)}">×</button></div><div class="mph-dialog-body" id="mphDialogBody"></div></div></div>
<div class="mph-manual-layer" aria-hidden="true" role="dialog" aria-modal="true" aria-label="${esc(t.manualTitle||baseCopy().manualTitle||'Flight Operations Manual')}"><header class="mph-manual-head"><div class="mph-manual-head-title"><b>${esc(t.manualTitle||baseCopy().manualTitle||'Flight Operations Manual')}</b><span>v${esc(FOM.version)} · ${esc(VERSION)}</span></div><div class="mph-manual-tools"><button class="mph-manual-tool" type="button" data-action="manual-prev" title="${esc(t.manualPrevious||baseCopy().manualPrevious||'Previous')}">‹</button><span class="mph-manual-page-label" id="mphManualPageLabel"></span><button class="mph-manual-tool" type="button" data-action="manual-next" title="${esc(t.manualNext||baseCopy().manualNext||'Next')}">›</button><button class="mph-manual-tool" type="button" data-action="manual-zoom-out" title="${esc(t.manualZoomOut||baseCopy().manualZoomOut||'Zoom out')}">−</button><button class="mph-manual-tool" type="button" data-action="manual-zoom-in" title="${esc(t.manualZoomIn||baseCopy().manualZoomIn||'Zoom in')}">+</button><a class="mph-manual-tool mph-manual-download" href="${esc(FOM.pdf)}" download="MolPath_Flight_Operations_Manual_v${esc(FOM.version)}.pdf" title="${esc(t.manualDownload||baseCopy().manualDownload||'Download PDF')}">⇩</a><button class="mph-manual-tool" type="button" data-action="manual-close" title="${esc(t.manualClose||baseCopy().manualClose||'Close manual')}">×</button></div></header><div class="mph-manual-body" id="mphManualBody"><img class="mph-manual-page" id="mphManualPage" alt="${esc(t.manualTitle||baseCopy().manualTitle||'Flight Operations Manual')}"></div></div>`;}

function create(){
  if(root)return root;addStyles();root=document.createElement('section');root.id=ROOT_ID;root.setAttribute('data-i18n-skip','1');root.setAttribute('aria-label','MolPath Simulator Home');root.innerHTML=homeMarkup();document.body.appendChild(root);bind();syncAccessButtons();return root;
}
function bind(){
  if(!root)return;
  if(!root.dataset.mphBound){root.dataset.mphBound='1';
  root.addEventListener('click',e=>{const a=e.target.closest('[data-action]');if(!a)return;const action=a.dataset.action;if(action==='start')hide();else if(action==='library'){hide();setTimeout(openLibrary,0);}else if(action==='how')openHow();else if(action==='tutorial')openTutorial(0);else if(action==='modes')openModes();else if(action==='news')openNews();else if(action==='manual-open')openManual();else if(action==='manual-download')downloadManual();else if(action==='manual-close')closeManual();else if(action==='manual-prev')setManualPage(manualPage-1);else if(action==='manual-next')setManualPage(manualPage+1);else if(action==='manual-zoom-in')setManualZoom(manualZoom+.25);else if(action==='manual-zoom-out')setManualZoom(manualZoom-.25);else if(action==='close-dialog')closeDialog();else if(action==='tut-next')openTutorial(Number(a.dataset.step||0)+1);else if(action==='tut-back')openTutorial(Number(a.dataset.step||0)-1);else if(action==='tut-done')closeDialog();});}
  const sel=root.querySelector('#mpHomeLang');if(sel){sel.addEventListener('change',e=>{try{if(window.MolPathI18n)window.MolPathI18n.setLang(e.target.value);else localStorage.setItem('molpath_lang',e.target.value);}catch(_){}setTimeout(refresh,20);});try{if(window.MolPathEnhanceLanguageSelect)window.MolPathEnhanceLanguageSelect(sel);}catch(_){}}
  root.querySelector('.mph-dialog-layer').addEventListener('click',e=>{if(e.target.classList.contains('mph-dialog-layer'))closeDialog();});
}
function show(){const existed=!!root;create();if(existed&&root.hidden)refresh();closeDialog();lastFocus=document.activeElement;root.hidden=false;document.body.classList.add('mp-home-open');try{if(window.MolPathResponsiveShell)window.MolPathResponsiveShell.closeAll();}catch(_){}const b=root.querySelector('[data-action="start"]');try{b&&b.focus({preventScroll:true});}catch(_){} }
function hide(){if(!root)return;closeTutorial();closeManual();entered=true;root.hidden=true;document.body.classList.remove('mp-home-open');try{if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true});}catch(_){} }
function refresh(){if(!root)return;closeTutorial();const wasHidden=root.hidden;const hadDialog=dialog&&dialog.classList.contains('open');root.innerHTML=homeMarkup();bind();root.hidden=wasHidden;dialog=root.querySelector('.mph-dialog-layer');syncAccessButtons();if(hadDialog)closeDialog();}
function openDialog(title,html){create();dialog=root.querySelector('.mph-dialog-layer');root.querySelector('#mphDialogTitle').textContent=title;root.querySelector('#mphDialogBody').innerHTML=html;dialog.classList.add('open');dialog.setAttribute('aria-hidden','false');const x=dialog.querySelector('.mph-x');try{x.focus({preventScroll:true});}catch(_){} }
function closeDialog(){if(!root)return;dialog=root.querySelector('.mph-dialog-layer');if(dialog){dialog.classList.remove('open');dialog.setAttribute('aria-hidden','true');}}
function manualPad(n){return String(n).padStart(2,'0');}
function manualLayer(){return root&&root.querySelector('.mph-manual-layer');}
function updateManualControls(){if(!root)return;const t=tx();const layer=manualLayer();if(!layer)return;const label=root.querySelector('#mphManualPageLabel');if(label)label.textContent=(t.manualPage||baseCopy().manualPage||'Page')+' '+manualPage+' '+(t.manualOf||baseCopy().manualOf||'of')+' '+FOM.pages;const prev=layer.querySelector('[data-action="manual-prev"]'),next=layer.querySelector('[data-action="manual-next"]');if(prev)prev.disabled=manualPage<=1;if(next)next.disabled=manualPage>=FOM.pages;const img=root.querySelector('#mphManualPage');if(img){img.style.width=manualZoom===1?'min(100%,980px)':Math.round(980*manualZoom)+'px';img.style.maxWidth=manualZoom===1?'100%':'none';}}
function renderManualPage(){if(!root)return;const img=root.querySelector('#mphManualPage');if(!img)return;img.src=FOM.pageBase+'/page-'+manualPad(manualPage)+'.webp';img.alt=(tx().manualTitle||baseCopy().manualTitle||'Flight Operations Manual')+' - '+manualPage+'/'+FOM.pages;updateManualControls();const body=root.querySelector('#mphManualBody');if(body)body.scrollTo({top:0,left:0,behavior:'auto'});[manualPage-1,manualPage+1].filter(n=>n>=1&&n<=FOM.pages).forEach(n=>{const pre=new Image();pre.src=FOM.pageBase+'/page-'+manualPad(n)+'.webp';});}
function setManualPage(n){manualPage=Math.max(1,Math.min(FOM.pages,Number(n)||1));renderManualPage();}
function setManualZoom(z){manualZoom=Math.max(.75,Math.min(2,Math.round(Number(z)*4)/4));updateManualControls();}
function openManual(){create();closeDialog();const layer=manualLayer();if(!layer)return;lastFocus=document.activeElement;layer.classList.add('open');layer.setAttribute('aria-hidden','false');document.body.classList.add('mp-home-manual-open');renderManualPage();const close=layer.querySelector('[data-action="manual-close"]');try{close&&close.focus({preventScroll:true});}catch(_){}}
function closeManual(){const layer=manualLayer();if(!layer)return;layer.classList.remove('open');layer.setAttribute('aria-hidden','true');document.body.classList.remove('mp-home-manual-open');try{lastFocus&&lastFocus.focus&&lastFocus.focus({preventScroll:true});}catch(_){}}
function downloadManual(){const a=document.createElement('a');a.href=FOM.pdf;a.download='MolPath_Flight_Operations_Manual_v'+FOM.version+'.pdf';a.style.display='none';document.body.appendChild(a);a.click();setTimeout(()=>{try{a.remove();}catch(_){}},0);}
function openHow(){const t=tx();const items=(t.howItems||baseCopy().howItems).map(x=>`<div class="mph-guide-row"><span class="mph-num">${esc(x[0])}</span><div><b>${esc(x[1])}</b><div>${esc(x[2])}</div></div></div>`).join('');openDialog(t.howHead||baseCopy().howHead,`<p>${esc(t.howIntro||baseCopy().howIntro)}</p><div class="mph-guide">${items}</div>`);}
function openModes(){const t=tx();const modes=t.modes||baseCopy().modes;openDialog(t.modesHead||baseCopy().modesHead,`<div class="mph-mode-grid">${modes.map(m=>`<article class="mph-mode"><span class="mph-mode-tag">${esc(m[0])}</span><b>${esc(m[1])}</b><p>${esc(m[2])}</p></article>`).join('')}</div>`);}
const RELEASE_NOTES={
de:['96 vollständig ausgearbeitete Fälle · 35 Signature Cases · 6 Kurse','Neuer interaktiver klinischer Auftragsschein: kombinierte Panels, IHC-Schnellauswahl und Befundbearbeitung','Antwortoptionen werden pro Sitzung neu gemischt; Weiter wird erst nach abgeschlossenen Gates aktiviert','Expert Level: fünf realitätsnahe mehrstufige Planspiele mit MTB-, LAB- und RES-Bezug','Neues geführtes Tutorial mit sicherer Übungsumgebung (alle elf integrierten Sprachen); neu geordnete Startseite'],
en:['96 fully developed cases · 35 Signature Cases · 6 courses','New interactive clinical requisition: combined panels, IHC shortcuts and report review','Answer options are shuffled per session; Next unlocks after gate completion','Expert Level: five realistic multi-stage scenarios spanning MTB, LAB and RES','New guided tutorial in a safe practice environment (all eleven integrated languages); reordered home screen'],
ro:['96 de cazuri dezvoltate · 35 Signature Cases · 6 cursuri','Formular clinic interactiv: paneluri combinate, selecție rapidă IHC și evaluarea rezultatelor','Ordinea răspunsurilor este amestecată la fiecare sesiune; trecerea la pasul următor după finalizarea deciziei','Expert Level: cinci scenarii realiste în mai multe etape, MTB, LAB și RES','Tutorial interactiv în mediu de exercițiu (toate cele unsprezece limbi integrate); pagină de start reorganizată'],
el:['96 ολοκληρωμένα περιστατικά · 35 Signature Cases · 6 μαθήματα','Νέο διαδραστικό κλινικό παραπεμπτικό: συνδυαστικά πάνελ, επιλογές IHC και αξιολόγηση ευρημάτων','Τυχαία σειρά απαντήσεων ανά συνεδρία· συνέχεια μετά την ολοκλήρωση της απόφασης','Expert Level: πέντε ρεαλιστικά πολυσταδιακά σενάρια MTB, LAB και RES','Νέο διαδραστικό tutorial σε ασφαλές περιβάλλον εξάσκησης (και τις έντεκα ενσωματωμένες γλώσσες)'],
es:['96 casos completos · 35 Signature Cases · 6 cursos','Nueva solicitud clínica interactiva: paneles combinados, selección rápida de IHQ y revisión de informes','Orden aleatorio de las respuestas por sesión; avance tras completar cada decisión','Expert Level: cinco escenarios realistas de varias etapas de MTB, LAB y RES','Nuevo tutorial interactivo en un entorno seguro de práctica (los once idiomas integrados); inicio reorganizado'],
fr:['96 cas complets · 35 Signature Cases · 6 parcours','Nouvelle demande clinique interactive : panels combinés, raccourcis IHC et revue des résultats','Ordre aléatoire des réponses par session ; progression après validation de chaque décision','Expert Level : cinq scénarios réalistes à plusieurs étapes MTB, LAB et RES','Nouveau tutoriel interactif dans un environnement sécurisé (les onze langues intégrées) ; accueil réorganisé'],
ru:['96 полноценных случаев · 35 Signature Cases · 6 курсов','Новая интерактивная форма направления: комбинированные панели, быстрый выбор ИГХ и оценка заключения','Случайный порядок ответов в каждой сессии; переход после подтверждения решения','Expert Level: пять реалистичных многоэтапных сценариев MTB, LAB и RES','Новое интерактивное руководство в безопасной учебной среде (все одиннадцать интегрированных языков)'],
tr:['96 tamamlanmış vaka · 35 Signature Cases · 6 kurs','Yeni etkileşimli klinik istem formu: birleşik paneller, hızlı İHK seçimi ve rapor değerlendirmesi','Her oturumda yanıt sırası karıştırılır; karar tamamlandıktan sonra ilerleme','Expert Level: MTB, LAB ve RES alanlarında beş gerçekçi çok aşamalı senaryo','Güvenli alıştırma ortamında yeni etkileşimli eğitim (entegre on bir dilin tümü); ana ekran düzeni yenilendi'],
ar:['96 حالة مكتملة · 35 Signature Cases · 6 دورات','نموذج طلب سريري تفاعلي: لوحات مجمعة واختيار سريع لـ IHC ومراجعة النتائج','ترتيب عشوائي للإجابات في كل جلسة؛ الانتقال بعد إكمال القرار','Expert Level: خمسة سيناريوهات واقعية متعددة المراحل في MTB وLAB وRES','دليل تفاعلي جديد في بيئة تدريب آمنة (جميع اللغات الإحدى عشرة المدمجة)'],
fa:['۹۶ مورد کامل · ۳۵ Signature Cases · ۶ دوره','فرم درخواست بالینی تعاملی با پنل‌های ترکیبی، انتخاب سریع IHC و بررسی گزارش','ترتیب تصادفی پاسخ‌ها در هر جلسه؛ ادامه پس از تکمیل تصمیم','Expert Level: پنج سناریوی واقع‌گرایانه چندمرحله‌ای MTB، LAB و RES','راهنمای تعاملی جدید در محیط تمرینی امن (همه یازده زبان یکپارچه)'],
uk:['96 повноцінних випадків · 35 Signature Cases · 6 курсів','Нова інтерактивна форма направлення: комбіновані панелі, швидкий вибір ІГХ та оцінка результатів','Випадковий порядок відповідей у кожній сесії; перехід після завершення рішення','Expert Level: п’ять реалістичних багатоетапних сценаріїв MTB, LAB і RES','Новий інтерактивний посібник у безпечному навчальному середовищі (усі одинадцять інтегрованих мов)'],
  ja:["96件の完成した症例 · 35件のSignature症例 · 6コース","新しい対話型臨床検査依頼書：統合パネル、IHCクイック選択、報告書のレビュー","回答の順序はセッションごとにランダム化され、ゲート完了後に次へ進む","Expert Level：MTB・LAB・RESを含む5件の現実的な多段階シナリオ","安全な練習環境での新しいガイド付きチュートリアル：全対応言語で利用可能","日本語を追加：症例、コース、検査カタログ、報告書、チュートリアルに対応"],
  ko:["완전히 구성된 증례 96개 · Signature 증례 35개 · 과정 6개","새 대화형 임상 검사 의뢰서: 통합 패널, IHC 빠른 선택, 결과 보고서 검토","세션별 답안 순서 무작위화, 게이트 완료 후 다음 단계 활성화","Expert Level: MTB, LAB 및 RES의 실제적인 다단계 증례 5개","안전한 연습 환경의 가이드 튜토리얼: 모든 지원 언어에서 이용 가능","한국어 추가: 증례, 과정, 검사 카탈로그, 보고서 및 튜토리얼 지원"],
  zh:["96 个完整病例 · 35 个 Signature 病例 · 6 门课程","新的交互式临床检验申请单：整合检测组合、IHC 快速选择、检测报告复核","每次学习随机排列答案，完成关卡后才能进入下一步","Expert Level：MTB、LAB 和 RES 的 5 个贴近临床实际的复杂多阶段病例","安全练习环境中的引导式教程：支持所有已提供语言","新增简体中文：支持病例、课程、检测项目目录、报告及教程"]
};
function openNews(){const t=tx(), items=RELEASE_NOTES[lang()]||RELEASE_NOTES.en;openDialog(t.newsHead||baseCopy().newsHead,'<p class="mph-tut-kicker">'+esc(VERSION)+' · 23.12.2026</p><div class="mph-news">'+items.map(x=>'<div class="mph-news-item">'+esc(x)+'</div>').join('')+'</div><p style="margin:14px 2px 0;color:#667085;font-size:.82rem">'+esc(lang()==='de'?'Release Candidate: Scoring und Spracherweiterung folgen.':lang()==='en'?'Release candidate: scoring and additional languages follow.':t.newsNote||baseCopy().newsNote)+'</p>');}
function mock(focus){return `<div class="mph-mock" data-focus="${esc(focus)}" aria-hidden="true"><div class="mph-mock-side"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="mph-mock-main"><div class="mph-mock-hero"><i></i><i></i></div><div class="mph-mock-steps"><i></i><i></i><i></i><i></i><i></i></div><div class="mph-mock-content"><i></i><i></i><i></i><i></i></div></div></div>`;}
function openLegacyTutorial(index){const t=tx(), steps=t.tut||baseCopy().tut;index=Math.max(0,Math.min(steps.length-1,index));const s=steps[index];const nav=`<div class="mph-tut-nav">${index>0?`<button class="mph-btn" type="button" data-action="tut-back" data-step="${index}">${esc(t.back)}</button>`:''}${index<steps.length-1?`<button class="mph-btn primary" type="button" data-action="tut-next" data-step="${index}">${esc(t.next)}</button>`:`<button class="mph-btn primary" type="button" data-action="tut-done">${esc(t.done)}</button>`}</div>`;openDialog(t.tutHead||baseCopy().tutHead,`<div class="mph-tutorial"><div class="mph-tut-copy"><div class="mph-tut-kicker">${esc((t.tutLead||baseCopy().tutLead)+' · '+(index+1)+' / '+steps.length)}</div><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p>${nav}</div>${mock(s[2])}</div>`);}
function closeTutorial(){
 if(tutorialLayer){tutorialLayer.remove();tutorialLayer=null;tutorialFrame=null;tutorialEmergency=null;}
 try{if(tutorialFocus&&tutorialFocus.focus)tutorialFocus.focus({preventScroll:true});}catch(_){} tutorialFocus=null;
}
/* DOT86: every currently supported locale uses the isolated interactive tutorial. */
const TUTORIAL_COPY86={"de":["Geführtes Tutorial","Interaktives Tutorial","Tutorial beenden","Interaktiv: Fälle finden, bearbeiten und Kurse absolvieren."],"en":["Guided tutorial","Interactive tutorial","Exit tutorial","Interactive: find cases, work through a case and start a course."],"ro":["Tutorial ghidat","Tutorial interactiv","Încheie tutorialul","Interactiv: găsește cazuri, parcurge un caz și urmează cursuri."],"el":["Καθοδηγούμενο tutorial","Διαδραστικό tutorial","Τερματισμός tutorial","Διαδραστικά: βρείτε περιστατικά, επεξεργαστείτε τα και παρακολουθήστε μαθήματα."],"es":["Tutorial guiado","Tutorial interactivo","Salir del tutorial","Interactivo: busca casos, resuélvelos y completa cursos."],"fr":["Tutoriel guidé","Tutoriel interactif","Quitter le tutoriel","Interactif : trouvez des cas, traitez-les et suivez des cours."],"ru":["Пошаговое обучение","Интерактивное обучение","Завершить обучение","Интерактивно: находите случаи, решайте их и проходите курсы."],"tr":["Rehberli eğitim","Etkileşimli eğitim","Eğitimi sonlandır","Etkileşimli: olguları bulun, çözün ve kursları tamamlayın."],"ar":["برنامج تعليمي موجّه","برنامج تعليمي تفاعلي","إنهاء البرنامج التعليمي","تفاعلي: ابحث عن الحالات واعمل عليها وأكمل الدورات."],"fa":["آموزش هدایت‌شده","آموزش تعاملی","پایان آموزش","تعاملی: موارد را پیدا کنید، بررسی کنید و دوره‌ها را تکمیل کنید."],"uk":["Покроковий навчальний посібник","Інтерактивний навчальний посібник","Завершити навчальний посібник","Інтерактивно: знаходьте випадки, опрацьовуйте їх і проходьте курси."],"ja":["ガイド付きチュートリアル","インタラクティブチュートリアル","チュートリアルを終了","インタラクティブ：症例を探し、取り組み、コースを修了する。"],"ko":["가이드 튜토리얼","대화형 튜토리얼","튜토리얼 종료","대화형: 증례 검색, 증례 학습, 과정 완료."],"zh":["引导式教程","交互式教程","退出教程","交互练习：查找病例、处理病例并完成课程。"]};
function tutorialCopy86(){return TUTORIAL_COPY86[lang()]||TUTORIAL_COPY86.en;}
function openTutorial(index){
 if(!Object.prototype.hasOwnProperty.call(TUTORIAL_COPY86,lang()))return openLegacyTutorial(index||0);
 const tutorialCopy=tutorialCopy86();
 create();closeDialog();closeManual();closeTutorial();tutorialFocus=document.activeElement;
 tutorialLayer=document.createElement('div');tutorialLayer.className='mph-interactive-tutorial';tutorialLayer.setAttribute('role','dialog');tutorialLayer.setAttribute('aria-modal','true');tutorialLayer.setAttribute('aria-label',tutorialCopy[1]);
 tutorialFrame=document.createElement('iframe');tutorialFrame.title=tutorialCopy[0];
 tutorialFrame.setAttribute('sandbox','allow-scripts');tutorialFrame.setAttribute('src','molpath_tutorial_dot71.html?lang='+encodeURIComponent(lang()));
 tutorialLayer.appendChild(tutorialFrame);tutorialEmergency=document.createElement('button');tutorialEmergency.type='button';tutorialEmergency.className='mph-tutorial-emergency';tutorialEmergency.textContent=tutorialCopy[2]+' ×';tutorialEmergency.addEventListener('click',closeTutorial);tutorialLayer.appendChild(tutorialEmergency);root.appendChild(tutorialLayer);
 try{tutorialFrame.focus();}catch(_){}
}
window.addEventListener('message',e=>{
 if(!tutorialFrame||e.source!==tutorialFrame.contentWindow||!e.data)return;
 if(e.data.type==='molpath-tutorial-dot71-ready'){if(tutorialEmergency)tutorialEmergency.hidden=true;return;}
 if(e.data.type!=='molpath-tutorial-dot71-close')return;
 const action=e.data.action;closeTutorial();
 if(action==='simulator'){hide();setTimeout(openLibrary,0);}
});
function openLibrary(){
  try{const sb=document.querySelector('.sidebar');if(matchMedia('(max-width:1400px)').matches&&window.MolPathResponsiveShell){window.MolPathResponsiveShell.closeAll();document.body.classList.add('mp21-nav-open');const search=document.getElementById('caseSearch');setTimeout(()=>{try{search&&search.focus({preventScroll:true});}catch(_){}},40);return;}const search=document.getElementById('caseSearch');if(search){search.scrollIntoView({behavior:'smooth',block:'center'});search.focus();}}catch(_){}
}
function syncAccessButtons(){
  const bar=document.getElementById('mp21CompactBar');
  if(bar&&!document.getElementById('mp21HomeBtn')){const b=document.createElement('button');b.type='button';b.className='mp21-tool';b.id='mp21HomeBtn';b.innerHTML='<span class="mp21-tool-icon">⌂</span>';b.addEventListener('click',show);const menu=document.getElementById('mp21MenuBtn');bar.insertBefore(b,menu||bar.firstChild);}
  const b=document.getElementById('mp21HomeBtn');if(b){const t=tx();b.title=t.home+' / '+t.help;b.setAttribute('aria-label',t.home+' / '+t.help);}
  const side=document.querySelector('.sidebar');if(side&&!document.getElementById('mpHomeSidebarBtn')){const x=document.createElement('button');x.id='mpHomeSidebarBtn';x.type='button';x.addEventListener('click',show);const panel=document.getElementById('molpathI18nPanel');if(panel&&panel.parentNode===side)panel.insertAdjacentElement('afterend',x);else{const brand=side.querySelector('.brand');if(brand)brand.insertAdjacentElement('afterend',x);else side.prepend(x);}}
  const x=document.getElementById('mpHomeSidebarBtn');if(x){const t=tx();x.textContent='⌂  '+t.home+' / '+t.help;}
}

// IMPORTANT: no MolPathI18nAfterApply hook here.
// The historical runtime invokes i18n repeatedly during boot; subscribing to that
// callback caused TEST4 to rebuild the Home DOM continuously and steal clicks.
document.addEventListener('keydown',e=>{if(!root||root.hidden)return;const ml=manualLayer();if(ml&&ml.classList.contains('open')){if(e.key==='Escape'){e.preventDefault();closeManual();return;}if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();setManualPage(manualPage+1);return;}if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();setManualPage(manualPage-1);return;}}if(e.key==='Escape'&&tutorialLayer){e.preventDefault();closeTutorial();return;}if(e.key==='Escape'&&root.querySelector('.mph-dialog-layer.open')){e.preventDefault();closeDialog();}});

function bootHomeOnce(){
  if(bootHomeOnce.done)return;
  bootHomeOnce.done=true;
  create();
  show();
  syncAccessButtons();
  setTimeout(syncAccessButtons,120);
  setTimeout(syncAccessButtons,500);
}

function bootAfterStartupOverlay(){
  // TEST5 lifecycle: Home is not created until the polished startup overlay has
  // actually been removed. MutationObserver runs before the next paint, so the
  // user transitions directly from loader -> Home without exposing old renders.
  const start=function(){
    const overlay=document.getElementById('mpBootScreen');
    if(!overlay){bootHomeOnce();return;}
    const observer=new MutationObserver(function(){
      if(!document.getElementById('mpBootScreen')){
        observer.disconnect();
        bootHomeOnce();
      }
    });
    observer.observe(document.body,{childList:true});
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
}

bootAfterStartupOverlay();
window.MolPathHomeScreen=Object.freeze({version:VERSION,show,hide,refresh,openTutorial:()=>{show();openTutorial(0);},openManual:()=>{show();openManual();}});
})();
