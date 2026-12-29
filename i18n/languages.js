/* MolPath Simulator v2.6.0-rc1 — central language + locale registry */
(function(){
'use strict';
const SOURCE='de';
const DEFINITIONS=[
  {code:'de',label:'Deutsch',flag:'🇩🇪',dir:'ltr',file:'de.js'},
  {code:'en',label:'English',flag:'🇬🇧',dir:'ltr',file:'en.js'},
  {code:'ro',label:'Română',flag:'🇷🇴',dir:'ltr',file:'ro.js'},
  {code:'el',label:'Ελληνικά',flag:'🇬🇷',dir:'ltr',file:'el.js'},
  {code:'es',label:'Español',flag:'🇪🇸',dir:'ltr',file:'es.js'},
  {code:'fr',label:'Français',flag:'🇫🇷',dir:'ltr',file:'fr.js'},
  {code:'ru',label:'Русский',flag:'🇷🇺',dir:'ltr',file:'ru.js'},
  {code:'tr',label:'Türkçe',flag:'🇹🇷',dir:'ltr',file:'tr.js'},
  {code:'ar',label:'العربية',flag:'🇸🇦',dir:'rtl',file:'ar.js'},
  {code:'fa',label:'فارسی',flag:'🇮🇷',dir:'rtl',file:'fa.js',aliases:['fa-IR']},
  {code:'uk',label:'Українська',flag:'🇺🇦',dir:'ltr',file:'uk.js',aliases:['uk-UA']},
  {code:'ja',label:'日本語',flag:'🇯🇵',dir:'ltr',file:'ja.js',aliases:['ja-JP']},
  {code:'ko',label:'한국어',flag:'🇰🇷',dir:'ltr',file:'ko.js',aliases:['ko-KR']},
  {code:'zh',label:'简体中文',flag:'🇨🇳',dir:'ltr',file:'zh.js',aliases:['zh-CN','zh-Hans','zh-SG']}
];
const defs=new Map();
const aliases=new Map();
function canonicalKey(code){return String(code||'').trim().replace('_','-').toLowerCase();}
function addDefinition(def){
  if(!def||!def.code)throw new Error('MolPath language definition requires code');
  const normalized={code:String(def.code),label:String(def.label||def.code),flag:String(def.flag||''),dir:def.dir==='rtl'?'rtl':'ltr',file:String(def.file||def.code+'.js'),aliases:Array.isArray(def.aliases)?def.aliases.map(String):[]};
  defs.set(normalized.code,normalized);
  aliases.set(canonicalKey(normalized.code),normalized.code);
  normalized.aliases.forEach(a=>aliases.set(canonicalKey(a),normalized.code));
  return normalized;
}
DEFINITIONS.forEach(addDefinition);
function resolveRegistered(code){return aliases.get(canonicalKey(code))||null;}
function isRegistered(code){return !!resolveRegistered(code);}
function normalize(code){return resolveRegistered(code)||SOURCE;}
function get(code){return defs.get(normalize(code))||defs.get(SOURCE);}
function list(){return Array.from(defs.values()).map(x=>({...x,aliases:[...(x.aliases||[])]}));}
function codes(){return list().map(x=>x.code);}
function targetCodes(){return codes().filter(code=>code!==SOURCE);}
function labelsObject(){return Object.fromEntries(list().map(x=>[x.code,x.label]));}
function applyDocumentLanguage(code){
  const lang=normalize(code); const def=get(lang);
  document.documentElement.lang=def.code;
  document.documentElement.dir=def.dir;
  if(document.body)document.body.setAttribute('data-molpath-lang',def.code);
  return def.code;
}
window.MolPathLanguageRegistry=Object.freeze({source:SOURCE,normalize,resolveRegistered,isRegistered,get,list,codes,targetCodes,labelsObject,applyDocumentLanguage});

const locales=new Map();
function register(code,payload){
  const lang=resolveRegistered(code);
  if(!lang)throw new Error('MolPath locale '+String(code)+' is not registered in languages.js');
  const data=payload&&typeof payload==='object'?payload:{};
  const messages=data.messages&&typeof data.messages==='object'?data.messages:{};
  const namespaces=data.namespaces&&typeof data.namespaces==='object'?data.namespaces:{};
  locales.set(lang,{code:lang,messages,namespaces,meta:{...(data.meta||{})}});
  return locales.get(lang);
}
function hasLocale(code){const lang=resolveRegistered(code);return !!lang&&locales.has(lang);}
function locale(code){return locales.get(normalize(code))||locales.get(SOURCE)||{code:SOURCE,messages:{},namespaces:{},meta:{}};}
function namespace(name,code){
  const source=(locale(SOURCE).namespaces||{})[name]||{};
  const target=(locale(code).namespaces||{})[name]||{};
  return {...source,...target};
}
function buildDictionary(){
  const out={};
  list().forEach(def=>{out[def.code]=locale(def.code).messages;});
  return out;
}
window.MolPathLocaleRegistry=Object.freeze({register,has:hasLocale,get:locale,namespace,buildDictionary,source:SOURCE});

// Parser-time bootstrap: index.html only loads languages.js. Locale files are
// derived from the central registry, so adding a language never requires an
// index.html edit.
function bootstrapRegisteredLocales(){
  const current=document.currentScript;
  const base=(current&&current.src)?current.src.replace(/languages\.js(?:\?.*)?$/,''): 'i18n/';
  const scripts=[base+'catalog_dot73.js',...list().map(def=>base+def.file),base+'en_dot74.js',base+'en_dot74b.js',base+'en_dot74c.js',base+'en_dot74d.js',base+'en_dot74e.js',base+'en_dot74f.js',base+'en_dot74g.js',base+'en_dot74h.js',base+'en_dot74i.js',base+'en_dot74j.js',base+'en_dot74k.js',base+'en_dot74l.js',base+'en_dot74m.js',base+'en_dot74n.js',base+'ro_dot75a.js',base+'core.js',base+'qa.js'];
  const rtlHref=base+'rtl.css';
  const needsRtl=list().some(def=>def.dir==='rtl');
  if(document.readyState==='loading'){
    const rtlLink=needsRtl?'<link rel="stylesheet" href="'+rtlHref+'">':'';
    document.write(rtlLink+scripts.map(src=>'<script src="'+src+'"></script>').join(''));
    return;
  }
  // Defensive fallback for non-parser-time loading.
  if(needsRtl&&!document.querySelector('link[data-molpath-rtl]')){const link=document.createElement('link');link.rel='stylesheet';link.href=rtlHref;link.setAttribute('data-molpath-rtl','1');document.head.appendChild(link);}
  let chain=Promise.resolve();
  scripts.forEach(src=>{chain=chain.then(()=>new Promise((resolve,reject)=>{const el=document.createElement('script');el.src=src;el.onload=resolve;el.onerror=reject;document.head.appendChild(el);}));});
  window.MolPathI18nBootstrapReady=chain;
}
bootstrapRegisteredLocales();
})();
