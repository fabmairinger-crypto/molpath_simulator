/* DOT90 NSCLC_001: shared consequence branch, only after an unresolved ALK status is released.
   The original optimal route, canonical content and all other cases remain untouched. */
(function(root){
'use strict';
const ID='MTB_NSCLC_001_v0_6',A=root.MolPathAdaptive90,LOC=root.MolPathNSCLC90Text;
if(!A||!LOC)throw Error('DOT90 dependencies missing');
const source=LOC.source,tx=k=>LOC.text(k),t=s=>LOC.translate(s),E=s=>esc(s);
const own=()=>typeof activeCase!=='undefined'&&activeCase?.id===ID&&typeof state!=='undefined'&&!!state;
const get=()=>own()?A.current(state):null;
const def=Object.freeze({id:'nsclc90_late_alk',gates:[
 {id:'discrepancy',label:source.g1,category:'biology',weight:10,multi:false,options:[{id:'open',label:'g1a',correct:true},{id:'acquired',label:'g1b'},{id:'vaf',label:'g1c'},{id:'dismiss',label:'g1d'}]},
 {id:'response',label:source.g2,category:'communication',weight:10,multi:true,options:[{id:'notify',label:'g2a',correct:true},{id:'reserve',label:'g2b',correct:true},{id:'record',label:'g2c',correct:true},{id:'delay',label:'g2d'},{id:'overwrite',label:'g2e'}]},
 {id:'quality',label:source.g3,category:'capa',weight:10,multi:true,options:[{id:'scope',label:'g3a',correct:true},{id:'impact',label:'g3b',correct:true},{id:'conditional',label:'g3c',correct:true},{id:'automatic',label:'g3d'},{id:'blame',label:'g3e'}]}
]});
const evidenceRules=[
 {id:'RNA-Fusionen',aliases:['rna_fusion_panel','dna_rna_lung_combo','broad_pan_panel'],kind:'broad',basis:'EML4::ALK-Fusion'},
 {id:source.rnaLabel,aliases:['dot64_rna_alk'],kind:'targeted',value:source.rnaResult},
 {id:source.pcrLabel,aliases:['dot64_alkp'],kind:'targeted',value:source.pcrResult},
 {id:source.fishLabel,aliases:['alk_fish'],kind:'rearrangement',value:source.fishResult},
 {id:source.ihcLabel,aliases:['alk_ihc'],kind:'protein',value:source.ihcResult}
];
const knownReport=(r,s)=>evidenceRules.filter(rule=>
 rule.aliases.some(a=>s.has(a)) && Array.isArray(r?.findings)&&r.findings.some(f=>Array.isArray(f)&&
  (f[0]===rule.id||LOC.equalSource(f[0],rule.id)) && (rule.kind==='broad'?LOC.equalSource(f[1],rule.basis):LOC.equalSource(f[1],rule.value))));
const canonical=root.MolPathCanonicalDataA4b?.cases?.find(r=>r.id===ID)?.case;
const canonicalFindings=canonical?.result_truth||{dna:'',pdl1:'',driver:'EML4::ALK-Fusion',qc:''};
const rawSelected=()=>{let m=root.MolPathOrder64?.inspect?.();return m?new Set(root.MolPathOrder64.project(m.done,m.tasks||[]).ids):new Set(state.selected||[]);};
const hasAny=(s,keys)=>keys.some(k=>s.has(k));
const DNA=['dna_lung_panel','dna_rna_lung_combo','broad_pan_panel'];
const RNA=['rna_fusion_panel','dna_rna_lung_combo','broad_pan_panel'];
const isBroad=s=>hasAny(s,RNA);
const untouchedOptimal=s=>isBroad(s)&&hasAny(s,DNA)&&s.has('pdl1')&&!hasAny(s,['dot64_rna_alk','dot64_alkp','alk_fish','alk_ihc','msi_pcr_ngs','mmr_ihc','liquid_biopsy']);
const physicalLabel=id=>{const n=root.MolPathOrderCatalog64?.names?.[id]||id;if(id==='alkihc')return 'ALK IHC';if(id==='alkfish')return 'ALK FISH/ISH';if(id==='alkp')return 'ALK-Fusion PCR';if(id==='rna_alk')return 'ALK RNA';if(id==='pdl1')return 'PD-L1 IHC';if(id.endsWith('fish'))return n+' FISH/ISH';if(id.startsWith('rna_'))return n+' RNA';if(id.startsWith('ngs_'))return n+' NGS';return n;};
function actualSnapshot(){
 const m=root.MolPathOrder64?.inspect?.(),s=rawSelected(),r=state.report;
 const physical=m?m.done.map(id=>({id,label:physicalLabel(id)})):[...s].map(id=>({id,label:labelsFor([id])[0]||id}));
 const action=m?(m.tasks||[]).map(id=>({id,label:root.MolPathOrderCatalog64?.actions?.[id]?.[0]||id})):[];
 return {physical,selected:[...s],primary:[...state.primarySelected||[]],actions:action,findings:(r?.findings||[]).map(([k,v])=>[LOC.toSource(k),LOC.toSource(v)]),interpretation:(r?.interpretation||[]).map(LOC.toSource),kind:r?.kind||'partial',resources:{...r?.totals},followup:JSON.parse(JSON.stringify(state.followupLog||[])),mtb:{text:state.mtb?.text||'',points:{...state.mtb?.points}},alkEvidence:knownReport(r,s).map(x=>x.kind)};
}
function add(r,label,value){if(!r.findings.some(f=>LOC.equalSource(f[0],label)))r.findings.push([label,value]);}
function adaptReport(r){
 if(!r||!Array.isArray(r.findings))return r;
 const s=rawSelected(),full=isBroad(s)&&hasAny(s,DNA)&&s.has('pdl1');
 // Original correct path is byte-for-byte unchanged, including report content.
 if(untouchedOptimal(s))return r;
 const next={...r,findings:r.findings.map(x=>[...x]),interpretation:[...r.interpretation||[]]};
 // Remove unearned DNA/RNA QC assertions; preanalytic prognosis only.
 next.findings=next.findings.filter(f=>!LOC.equalSource(f[0],'QC'));
 if(hasAny(s,DNA))add(next,source.dnaQCLabel,source.dnaQC);
 if(isBroad(s)||hasAny(s,['dot64_rna_alk','dot64_alkp']))add(next,source.rnaQCLabel,source.rnaQC);
 for(const rule of evidenceRules.slice(1))if(hasAny(s,rule.aliases))add(next,rule.id,rule.value);
 if(s.has('msi_pcr_ngs'))add(next,source.msiLabel,source.msiResult);
 if(s.has('mmr_ihc'))add(next,source.mmrLabel,source.notModeled);
 if(s.has('liquid_biopsy'))add(next,source.initialLBLabel,source.notModeled);
 const target=knownReport(next,s);
 if(!full&&target.length)next.interpretation=[source.knownNarrow];
 if(!target.length)next.interpretation=[source.openStatus];
 return next;
}
function archiveHtml(s){
 const snap=s.snapshot;
 const header=(a,b)=>'<tr><th>'+E(a)+'</th><th>'+E(b)+'</th></tr>';
 const pair=(a,b)=>'<tr><td>'+E(a)+'</td><td>'+E(b)+'</td></tr>';
 return '<details class="dot90-archive" open><summary>'+E(tx('archive'))+'</summary><h4>'+E(tx('released'))+'</h4>'+
 (snap.physical.length?'<ul>'+snap.physical.map(x=>'<li>'+E(t(x.label))+'</li>').join('')+'</ul>':'<p>'+E(tx('noOrders'))+'</p>')+
 (snap.actions.length?'<h4>'+E(tx('actions'))+'</h4><ul>'+snap.actions.map(x=>'<li>'+E(t(x.label))+'</li>').join('')+'</ul>':'')+
 '<h4>'+E(tx('findings'))+'</h4><table class="dot90-table">'+header(tx('test'),tx('result'))+snap.findings.map(([a,b])=>pair(t(a),t(b))).join('')+'</table>'+
 '<h4>'+E(tx('interpretation'))+'</h4>'+snap.interpretation.map(x=>'<p>'+E(t(x))+'</p>').join('')+
 '<h4>'+E(tx('mtbStatement'))+'</h4><p class="dot90-preserve">'+E(snap.mtb.text||tx('noStatement'))+'</p>'+
 '<h4>'+E(tx('originalResources'))+'</h4><p>'+E(tx('sections'))+': '+E(snap.resources.sections??'—')+' · TAT: '+E(snap.resources.tat??'—')+' d · '+E(tx('points'))+': '+E(snap.resources.points??'—')+'</p>'+
 '<p class="small muted">'+E(tx('archiveNote'))+'</p></details>';
}
function asset(k,path){return '<figure class="dot90-figure"><figcaption>'+E(tx(k))+'</figcaption><a href="'+path+'" data-asset-title="'+E(tx(k))+'" aria-label="'+E(tx(k))+'"><img src="'+path+'" lang="de" alt="'+E(tx(k))+'" decoding="async"></a></figure>';}
const folder='assets/mtb_nsclc_001/';
function outer(title,body){return '<section class="panel section dot90"><div class="section-title"><div><span class="badge">'+E(tx('followup'))+'</span><h3>'+E(title)+'</h3></div></div>'+body+'</section>';}
function gateHtml(s,q){
 const committed=s.committed[q.id],sel=s.selections[q.id],reveal=!!committed&&(!isAssessment()||state.finalized);
 const opts=s.order[q.id].map(id=>q.options.find(x=>x.id===id)).map(o=>{
 const checked=sel.includes(o.id),right=reveal&&o.correct===true,wrong=reveal&&checked&&!o.correct;
 return '<label class="dot90-option'+(right?' dot90-right':'')+(wrong?' dot90-wrong':'')+'"><input type="'+(q.multi?'checkbox':'radio')+'" name="dot90_'+q.id+'" value="'+o.id+'" '+(checked?'checked ':'')+(committed?'disabled ':'')+'onchange="MolPathNSCLC90.select(\''+q.id+'\',\''+o.id+'\',this.checked)"><span>'+E(tx(o.label))+'</span></label>';}).join('');
 return '<div class="dot90-gate"><div class="small muted">'+E(tx('gate'))+' '+(s.stage+1)+' / '+def.gates.length+'</div><h4>'+E(t(q.label))+'</h4><p class="small muted">'+E(tx(q.multi?'multi':'single'))+'</p>'+opts+
 (!committed?'<button class="btn primary" onclick="MolPathNSCLC90.submit(\''+q.id+'\')" '+(sel.length?'':'disabled')+'>'+E(tx('submit'))+'</button>':
 (reveal?'<div class="'+(committed.fraction===1?'okbox':'warnbox')+'">'+E(tx('feedback'+(s.stage+1)))+'</div>':'')+'<button class="btn" disabled>'+E(tx('committed'))+'</button>')+
 ' <button class="btn primary" onclick="MolPathNSCLC90.next()" '+(committed?'':'disabled')+'>'+E(tx(s.stage===def.gates.length-1?'finish':'next'))+'</button></div>';
}
function summary(s,includeAnswers=true){
 let html='<div class="dot90-summary"><h3>'+E(tx('followupSummary'))+'</h3><p>'+E(tx('resultSummary'))+'</p><p>'+E(tx('finalLimit'))+'</p>';
 if(includeAnswers)for(let i=0;i<def.gates.length;i++){const q=def.gates[i],r=s.committed[q.id];html+='<h4>'+E(t(q.label))+'</h4><p>'+E(tx('yourAnswer'))+': '+E(r?r.answer.map(id=>tx(q.options.find(o=>o.id===id).label)).join(' · '):tx('notAnswered'))+'</p><p>'+E(tx('feedback'+(i+1)))+'</p>';}
 return html+'</div>';
}
function branchHtml(s){
 if(s.stage<0)return outer(tx('external'),'<p>'+E(tx('sixMonths'))+'</p><div class="dot90-evidence">'+asset('external',folder+'NSCLC_001_Externer_Liquid_Biopsy_Befund.webp')+asset('inquiry',folder+'NSCLC_001_Onkologische_Rueckfrage.webp')+'</div><p>'+E(tx('externalText'))+'</p><button class="btn primary" onclick="MolPathNSCLC90.next()">'+E(tx('reviewOriginal'))+'</button>');
 if(s.stage<def.gates.length)return outer(tx('gate')+' '+(s.stage+1)+' / '+def.gates.length,
 '<p><b>'+E(tx('externalText'))+'</b></p><details class="dot90-archive"><summary>'+E(tx('external'))+' / '+E(tx('inquiry'))+'</summary>'+asset('external',folder+'NSCLC_001_Externer_Liquid_Biopsy_Befund.webp')+asset('inquiry',folder+'NSCLC_001_Onkologische_Rueckfrage.webp')+'</details>'+archiveHtml(s)+gateHtml(s,def.gates[s.stage]));
 return outer(tx('finish'),summary(s)+archiveHtml(s)+finalFeedback());
}
function step(s){return s.stage<0?'dot90_external':s.stage<def.gates.length?'dot90_gate_'+(s.stage+1):'dot90_final';}
function advance(){
 const s=get();if(!s||!A.next(state,def))return;
 state.step=step(s);markViewed(state.step);
 if(A.done(state,def))state.finalized=true;
 render();
}
function commit(){
 if(!own()||get()||state.finalized||state.step!=='mtb')return false;
 if(!state.report){toast(tx('noReport'));return false;}
 if(!isInstructor()&&typeof v15GateSubmitted==='function'&&!v15GateSubmitted()){gotoStep('reasoning');return false;}
 const snap=actualSnapshot();
 if(snap.alkEvidence.length){state.finalized=true;render();return true;}
 A.start(state,def,snap);state.step='dot90_external';markViewed(state.step);render();return true;
}
function install(){
 const oldBuild=buildReport,oldMtb=renderMtb,oldChecks=mtbChecks,oldContent=renderContent,oldGoto=gotoStep,oldSteps=currentSteps,oldRenderSteps=renderSteps,oldScore=totalScore,oldDoc=reportDocumentHtml,oldExport=exportRun;
 buildReport=function(){const r=oldBuild.apply(this,arguments);return own()?adaptReport(r):r;};
 // Targeted results must be shown from the performed assay; they do not
 // substitute for a complete broad fusion/driver panel.
 mtbChecks=function(){
  if(!own()||!state.report)return oldChecks.apply(this,arguments);
  const s=rawSelected(),ev=knownReport(state.report,s);
  if(isBroad(s)&&hasAny(s,DNA)&&s.has('pdl1'))return oldChecks.apply(this,arguments);
  const c=[];
  if(ev.length)c.push(['driver',source.driverKnown]);else c.push(['limit',source.limitCheck]);
  if(s.has('pdl1'))c.push(['pdl1','PD-L1 TPS 5 % korrekt einordnen, nicht überpriorisieren']);
  c.push(['qc',source.qcCheck],['next',ev.length?source.nextKnown:source.nextOpen],['bad',source.badCheck]);
  return c;
 };
 // The original result-card generator is private to the legacy renderer.
 // Replace its first QC card in the returned HTML rather than trying to
 // overwrite that private function. This also covers the real DOM renderer.
 function fixResultCards(h){
  const s=rawSelected(),ev=knownReport(state.report,s);
  if(!isBroad(s)||!hasAny(s,DNA)){
   const card='<div class="mp24-result-card"><h4>'+E(t('Material / QC'))+'</h4><p>'+E(t(source.preQC))+'</p>'+
    (hasAny(s,DNA)?'<p>'+E(t(source.dnaQCLabel))+': '+E(t(source.dnaQC))+'</p>':'')+
    (isBroad(s)||hasAny(s,['dot64_rna_alk','dot64_alkp'])?'<p>'+E(t(source.rnaQCLabel))+': '+E(t(source.rnaQC))+'</p>':'')+'</div>';
   h=h.replace(/(<div class="mp24-grid mp24-grid-results">)\s*<div class="mp24-result-card">[\s\S]*?<\/div>(?=\s*(?:<div class="mp24-result-card|<\/div><\/div>))/,(_,prefix)=>prefix+card);
  }
  if(ev.length&&!isBroad(s))h=h.replace(/<div class="mp24-result-card incomplete"><h4>[\s\S]*?<\/div><\/div>/,'');
  return h;
 }
 renderMtb=function(){let h=oldMtb.apply(this,arguments);if(!own()||get()||state.finalized)return h;return h.replace(/onclick="state\.finalized\s*=\s*true;\s*render\(\)"/g,'onclick="MolPathNSCLC90.commit()"');};
 renderContent=function(){const s=get();if(s)return branchHtml(s);let h=oldContent.apply(this,arguments);if(own()&&!untouchedOptimal(rawSelected())&&typeof h==='string'&&state.report){h=fixResultCards(h);if(root.MolPathI18n?.currentLang?.()!=='de')h=root.MolPathEnglish74?.html(h,v=>LOC.translate(v))??h;}return h;};
 currentSteps=function(){const x=oldSteps.apply(this,arguments),s=get();return s?[...x,['dot90_external',source.external],...def.gates.map((q,i)=>['dot90_gate_'+(i+1),q.label]),['dot90_final',source.finish]]:x;};
 gotoStep=function(target){if(get()){if(target===state.step)render();return;}return oldGoto.apply(this,arguments);};
 renderSteps=function(){const s=get();if(!s)return oldRenderSteps.apply(this,arguments);const el=$('steps');if(!el)return;
  const labels=[tx('initialComplete'),tx('external'),tx('g1'),tx('g2'),tx('g3'),tx('finish')],at=s.stage+2;
  el.className='mp24c-top-timeline';
  el.innerHTML=labels.map((v,i)=>'<button type="button" class="mp24c-top-step '+(i<at?'done':i===at?'active':'locked')+'" disabled><span class="mp24c-top-marker">'+(i<at?'✓':(i+1))+'</span><span class="mp24c-top-label">'+E(v)+'</span></button>').join('');
 };
 totalScore=function(){
  const base=oldScore.apply(this,arguments),s=get();if(!s||base.version==='unavailable')return base;
  const errs=[...(base.capInfo?.errors||[])];
  if(s.snapshot.mtb.points?.bad)errs.push({label:tx('unsafeFinal'),severity:'critical'});
  if(s.committed.response){const a=s.committed.response.answer;if(a.includes('delay')||a.includes('overwrite'))errs.push({label:tx('unsafeFollow'),severity:'critical'});}
  if(s.committed.discrepancy?.answer?.includes('dismiss'))errs.push({label:tx('unsafeFollow'),severity:'critical'});
  // All original decision rows stay; append committed consequence gates. The original
  // method gap is never repaired retroactively by a positive external plasma result.
  const original=(base.details||[]).map(r=>r.id==='mtb-checklist'?{...r,committed:true}:r);const additional=A.rows(state,def).map(r=>({...r,label:t(r.label)}));
  return root.MolPathScore72.fromRows([...original,...additional],errs,A.done(state,def));
 };
 reportDocumentHtml=function(kind){let h=oldDoc.apply(this,arguments),s=get();if(own()&&!untouchedOptimal(rawSelected())&&root.MolPathI18n?.currentLang?.()!=='de'&&state.report)h=root.MolPathEnglish74?.html(h,v=>LOC.translate(v))??h;if(!s||!A.done(state,def))return h;const content=summary(s)+archiveHtml(s);return h.includes('</main>')?h.replace('</main>',content+'</main>'):h.replace('</body>',content+'</body>');};
 exportRun=function(){const s=get();if(!s)return oldExport.apply(this,arguments);const m=root.MolPathOrder64?.inspect?.();const payload={case_id:activeCase.id,case_mode:activeCase.mode,ui_mode:uiMode,ui_mode_label:modeMeta().label,exported_at:new Date().toISOString(),viewed:state.viewed,selected_tests:[...state.selected],primary_selected_tests:state.primarySelected||[...state.selected],followup_log:state.followupLog,report:state.report,mtb:state.mtb,lab:serializeLabState(),research:serializeResearchState(),score:totalScore(),physical_orders:m,adaptive_path:A.audit(state,def)};
  const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=activeCase.id+'_dot90_session_export.json';document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);toast(tx('exported'));};
}
root.MolPathNSCLC90=Object.freeze({commit,next:advance,select(q,o,on){if(get()&&A.select(state,def,q,o,on))render();},submit(q){if(get()&&A.submit(state,def,q))render();},inspect:()=>own()?{evidence:knownReport(state.report,rawSelected()).map(x=>x.kind),branch:A.audit(state,def)}:null});
const css=document.createElement('style');css.id='dot90-styles';css.textContent='.dot90 h3,.dot90 h4{color:var(--primary);margin-block:12px 8px}.dot90-evidence{display:grid;grid-template-columns:1fr;gap:14px}.dot90-figure{margin:0;border:1px solid #d5e0e8;background:#fff;padding:12px;border-radius:12px}.dot90-figure img{display:block;width:100%;height:auto}.dot90-figure figcaption{font-weight:700;margin-bottom:8px}.dot90-archive{border:1px solid #c8d6e0;border-radius:12px;padding:12px;margin:12px 0;background:#f8fbfd;color:#172129}.dot90-archive summary{cursor:pointer;font-weight:700;color:#244b62}.dot90-table{border-collapse:collapse;width:100%;table-layout:fixed}.dot90-table th,.dot90-table td{border-block-end:1px solid #d3dee6;padding:8px;text-align:start;overflow-wrap:anywhere;vertical-align:top}.dot90-table th:first-child{width:37%}.dot90-option{display:flex;align-items:flex-start;gap:12px;padding:11px 12px;border:1px solid #c9d6df;border-radius:10px;margin-block:8px;background:#fff;color:#172129;cursor:pointer}.dot90-option input{flex:none;margin-top:3px}.dot90-option:has(input:checked){border-color:#266e91;background:#eef7ff}.dot90-option.dot90-right{border-color:#499f74;background:#e8f6ee}.dot90-option.dot90-wrong{border-color:#bc594e;background:#fff0ee}.dot90-preserve{white-space:pre-wrap;overflow-wrap:anywhere}.dot90-summary{border:1px solid #b9d1df;padding:14px;border-radius:12px;background:#f6fafc;color:#172129}.dot90-gate .btn:disabled{opacity:.45;cursor:not-allowed}';
document.head.appendChild(css);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})(window);
