/* DOT73: additive, source-exact translation registry. No case payload writes.
 * catalog_source_dot73.json is the offline translation worklist; it is not
 * loaded by the application, so normal startup has no large catalog overhead.
 */
(function(root){
'use strict';
const registry=root.MolPathLanguageRegistry;
if(!registry)throw new Error('DOT73 language registry required');
const VERSION='dot73.1';
const approved=new Map(),revisions=new Map();
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o||{},k);
const current=()=>root.MolPathI18n?.currentLang?.()||registry.normalize(root.document?.documentElement?.lang||registry.source);
function nonempty(s){return typeof s==='string'&&s.trim().length>0;}
function placeholders(s){return [...s.matchAll(/\{([A-Za-z_][\w.-]*)\}/g)].map(m=>m[1]).sort().join('|');}
function registerLocale(code,entries){
 const lang=registry.resolveRegistered(code);
 if(!lang||lang===registry.source)throw new Error('DOT73: target locale must be registered and not the source');
 const pairs=Array.isArray(entries)?entries:Object.entries(entries||{});
 const next=new Map(approved.get(lang)||[]);
 // Validate the entire batch before making any change. An exact unchanged
 // source string is required; changed scientific wording will never pick up
 // a translation keyed to older wording.
 for(const pair of pairs){
  if(!Array.isArray(pair)||pair.length!==2)throw new Error('DOT73: expected [source, translation]');
  const [source,target]=pair;
  if(!nonempty(source)||!nonempty(target))throw new Error('DOT73: empty source or target');
  if(placeholders(source)!==placeholders(target))throw new Error('DOT73: placeholder mismatch: '+source.slice(0,80));
  if(/<\s*\/?(?:script|iframe|object|embed)\b/i.test(target))throw new Error('DOT73: executable markup is not a translation');
  if(next.has(source)&&next.get(source)!==target)throw new Error('DOT73: conflicting approved entries for '+lang+': '+source.slice(0,80));
  next.set(source,target);
 }
 if(next.size!==(approved.get(lang)?.size||0))revisions.set(lang,(revisions.get(lang)||0)+1);
 approved.set(lang,next);
 return next.size;
}
function resolveSource(source,code=current()){
 if(!nonempty(source))return undefined;
 const lang=registry.normalize(code);
 if(lang===registry.source)return undefined;
 return approved.get(lang)?.get(source);
}
function text(source,code=current()){
 const lang=registry.normalize(code);
 if(lang===registry.source||!nonempty(source))return source;
 const approvedValue=resolveSource(source,lang);
 if(approvedValue!==undefined)return approvedValue;
 return root.MolPathI18n?.translate?.(source,lang)??source;
}
function pair(source,english,code=current()){
 const lang=registry.normalize(code);
 if(lang===registry.source)return source;
 const localized=text(source,lang);
 return localized!==source?localized:(nonempty(english)?english:source);
}
function audit(manifest,code=current()){
 const lang=registry.normalize(code),dict=root.MolPathI18n?.dict?.[lang]||{},counts={source:0,approved:0,existing:0,sameSource:0,candidate:0,missing:0},unresolved=[];
 for(const row of manifest?.entries||[]){
  const [id,source,groups,refs,contexts,candidates]=row;
  let status;
  if(lang===registry.source)status='source';
  else if(resolveSource(source,lang)!==undefined)status='approved';
  else if(own(dict,source)&&nonempty(dict[source]))status=dict[source]===source?'sameSource':'existing';
  else if(candidates?.[lang]?.length)status='candidate';
  else status='missing';
  counts[status]++;
  if(status==='sameSource'||status==='candidate'||status==='missing')unresolved.push({id,source,groups,refs,contexts,status,candidates:candidates?.[lang]||[]});
 }
 return {version:VERSION,lang,counts,total:Object.values(counts).reduce((a,b)=>a+b,0),unresolved};
}
root.MolPathTextCatalog73=Object.freeze({
 version:VERSION,source:registry.source,currentLang:current,registerLocale,resolveSource,text,pair,audit,
 revision:code=>revisions.get(registry.normalize(code))||0,
 approvedCount:code=>approved.get(registry.normalize(code))?.size||0
});
})(window);
