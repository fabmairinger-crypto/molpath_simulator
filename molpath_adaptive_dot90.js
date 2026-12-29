/* DOT90: isolated, evidence-driven consequence sessions. No canonical record writes. */
(function(root){
'use strict';
const map=new WeakMap();
const copy=x=>JSON.parse(JSON.stringify(x));
const freeze=x=>{if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;};
const shuffle=(ids,rng=Math.random)=>{const a=[...ids];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function start(state,def,snapshot,rng){
 if(map.has(state))return map.get(state);
 if(!def||!def.id||!Array.isArray(def.gates)||!def.gates.length)throw Error('Adaptive case definition missing');
 const s={id:def.id,stage:-1,snapshot:freeze(copy(snapshot)),selections:{},committed:{},order:{}};
 for(const q of def.gates){s.selections[q.id]=[];s.order[q.id]=shuffle(q.options.map(o=>o.id),rng);}
 map.set(state,s);return s;
}
const current=state=>map.get(state)||null;
const qNow=(s,def)=>s&&def.gates[s.stage];
function select(state,def,qid,oid,on){
 const s=current(state),q=qNow(s,def);if(!q||q.id!==qid||s.committed[qid]||!q.options.some(o=>o.id===oid))return false;
 let a=s.selections[qid].filter(x=>x!==oid);
 if(on)a=q.multi?[...a,oid]:[oid];s.selections[qid]=a;return true;
}
function submit(state,def,qid){
 const s=current(state),q=qNow(s,def);if(!q||q.id!==qid||s.committed[qid]||!s.selections[qid].length)return false;
 const a=[...s.selections[qid]],fraction=root.MolPathScore72.choice(q.options,a,!!q.multi);
 s.committed[qid]={answer:a,fraction};return true;
}
function next(state,def){
 const s=current(state);if(!s||s.stage>=def.gates.length)return false;
 if(s.stage>=0&&!s.committed[def.gates[s.stage].id])return false;
 s.stage++;return true;
}
const done=(state,def)=>{const s=current(state);return !!s&&s.stage===def.gates.length&&def.gates.every(q=>!!s.committed[q.id]);};
function rows(state,def){
 const s=current(state);if(!s)return [];
 return def.gates.map(q=>({id:def.id+':'+q.id,category:q.category,weight:q.weight,fraction:s.committed[q.id]?.fraction??0,committed:!!s.committed[q.id],round:1,label:q.label}));
}
function audit(state,def){const s=current(state);return s?copy({definition:def.id,stage:s.stage,snapshot:s.snapshot,questions:def.gates.map(q=>({id:q.id,option_order:s.order[q.id],answers:s.committed[q.id]?.answer??[],score:s.committed[q.id]?.fraction??null,committed:!!s.committed[q.id]})),completed:done(state,def)}):null;}
root.MolPathAdaptive90=Object.freeze({start,current,select,submit,next,done,rows,audit});
})(window);
