/* DOT72: central, decision-normalized scoring. Canonical case records immutable. */
(function(root){
'use strict';
const VERSION='decision-scoring-72a';
const tr=(a,b)=>(root.MolPathI18n?.getLang?.()||'de')==='de'?a:b;
const clamp=n=>Math.min(1,Math.max(0,Number(n)||0));
const round=n=>Math.round((Number(n)||0)*100)/100;
const uniq=a=>[...new Set(a||[])];
const array=x=>Array.isArray(x)?x:x instanceof Set?[...x]:[];
const labels=()=>({clinical:tr('Klinisches Reasoning','Clinical reasoning'),method:tr('Methodenauswahl','Method selection'),material:tr('Materialschonung','Material stewardship'),tat:tr('TAT / Bearbeitungszeit','TAT / turnaround time'),biology:tr('Befundinterpretation','Result interpretation'),communication:tr('Kommunikation','Communication'),safety:tr('Patientensicherheit','Patient safety'),process:tr('Prozessentscheidung','Process decision'),documentation:tr('Dokumentation','Documentation'),capa:'CAPA',question:tr('Forschungsfrage','Research question'),hypothesis:tr('Hypothese / PICO','Hypothesis / PICO'),design:tr('Studiendesign','Study design'),analysis:tr('Analyse','Analysis'),translation:tr('Translation / Validierung','Translation / validation')});
const sharedErrors=err=>{let m=new Map();for(const e of err||[]){if(!e||!e.label)continue;const severity=e.severity||'critical';if(severity!=='critical'&&severity!=='fatal')continue;m.set(String(e.label),{label:String(e.label),cap:severity==='fatal'?0:55,severity});}return [...m.values()]};
const pct=(got,max)=>max<=0?0:got>=max-1e-8?100:Math.min(99,Math.max(0,Math.round(got/max*100)));
function choice(options,answers,multi=true,allRequired=false){
 const opts=options||[],selected=uniq(array(answers)), known=new Set(opts.map(o=>String(o.id)));
 const correct=opts.filter(o=>o.correct===true||o.kind==='optimal'||allRequired&&o.correct!==false).map(o=>String(o.id));
 if(!selected.length||!correct.length)return 0;
 if(!multi){if(selected.length!==1)return 0;let o=opts.find(o=>String(o.id)===String(selected[0]));return correct.includes(String(selected[0]))?1:(o?.kind==='partial'?0.5:0);}
 let passed=correct.filter(id=>selected.map(String).includes(id)).length,wrong=selected.filter(id=>!correct.includes(String(id))).length;
 return clamp(passed/correct.length-wrong/Math.max(1,opts.length-correct.length));
}
function makeRow(id,category,weight,fraction,committed,roundNo=0,label=''){
 return {id:String(id),category,weight:Math.max(1,Number(weight)||10),fraction:clamp(fraction),committed:!!committed,round:roundNo,label};
}
function fromRows(rows,errors=[],finalized=false){
 const unique=new Map();for(const row of rows||[]){if(!row?.id||unique.has(row.id))continue;unique.set(row.id,{...row,weight:Math.max(1,Number(row.weight)||10),fraction:clamp(row.fraction)});}
 const all=[...unique.values()],considered=all.filter(r=>r.committed||finalized),committed=all.filter(r=>r.committed);
 const max=considered.reduce((n,r)=>n+r.weight,0),possible=all.reduce((n,r)=>n+r.weight,0);
 const raw=considered.reduce((n,r)=>n+r.weight*(r.committed?r.fraction:0),0),pre=pct(raw,max);
 const errs=sharedErrors(errors),strict=errs.length?Math.min(...errs.map(e=>e.cap)):100;
 const got=Math.min(raw,max*strict/100),finalPct=Math.min(strict,pct(got,max));
 const s={},domainMax={},L=labels(),presentLabels={},roundMap=new Map();
 for(const row of all){const included=row.committed||finalized;if(included){const k=row.category||'clinical';s[k]=(s[k]||0)+(row.committed?row.weight*row.fraction:0);domainMax[k]=(domainMax[k]||0)+row.weight;presentLabels[k]=L[k]||k;}
  const rr=roundMap.get(row.round)||{round:row.round,got:0,max:0,possible:0,completed:0,count:0};rr.possible+=row.weight;rr.count++;if(included){rr.max+=row.weight;rr.got+=row.committed?row.weight*row.fraction:0;}if(row.committed)rr.completed++;roundMap.set(row.round,rr);
 }
 for(const k of Object.keys(s))s[k]=round(s[k]);
 const rounds=[...roundMap.values()].sort((a,b)=>a.round-b.round).map(r=>({...r,got:round(r.got),pct:pct(r.got,r.max)}));
 const status=!finalized?'incomplete':errs.length?'critical_fail':finalPct>=70?'passed':finalPct>=55?'borderline':'critical_fail';
 return {version:VERSION,s,labels:presentLabels,domainMax,got:round(got),rawGot:round(raw),max,possible,pct:finalPct,preCapPct:pre,committedCount:committed.length,decisionCount:all.length,rounds,details:all.map(r=>({...r,got:r.committed?round(r.fraction*r.weight):0})),capInfo:{active:errs.length>0,preCapPct:pre,strictestCap:strict,additionalPenalty:0,finalPct,errors:errs,status}};
}
function orderFraction(p,items,attempts){const a=uniq(items),bad=a.filter(id=>!p.good.includes(id)&&!p.optional.includes(id)).length;const redundant=(a.includes('pancombo')&&(a.includes('lungcombo')||a.includes('mammadna')))?1:0;return clamp(1-.15*(bad+redundant+(attempts>0?1:0)));}
const criticalWeight={
 MTB_COMPLEX_LUNG_001:['g1','g2'],MTB_COMPLEX_MAMMA_001:['g4'],MTB_COMPLEX_CRC_001:['g3','g5'],MTB_COMPLEX_OVAR_001:['g3','g9'],MTB_COMPLEX_CHOL_001:['g1','g2','g3','g6'],
 LAB_CAPA_001:[2,3,8,9,11,12],LAB_DATA_002:[1,2,3,4,5,6,7,8,9,10,11,12],LAB_LIMS_001:[2,3,4,5,6,7,8,9,10,11,12],RES_MOD_003:[1,2,5,6,8,10,12],RES_GRANT_001:[2,3,4,6,9,12]
};
function weightFor(base,id,type){const c=criticalWeight[base]||[];return c.includes(id)||c.includes(Number(String(id).match(/_q(\d+)$/)?.[1]))?20:type==='order'?10:10;}
// Resource scores are deliberately small relative to diagnostic decisions.
const RESOURCE_WEIGHT=5;
const resourceFraction=(used,limit)=>clamp(1-Math.max(0,used-limit)/Math.max(1,limit));
function resourceRow(id,category,used,limit,committed,roundNo,unit){
 const label=(category==='material'?tr('Materialschonung','Material stewardship'):tr('TAT / Bearbeitungszeit','TAT / turnaround time'))+(committed?' · '+used+'/'+limit+' '+unit:'');
 return makeRow(id,category,RESOURCE_WEIGHT,resourceFraction(used,limit),committed,roundNo,label);
}
// Specific existing decisions directly evaluate appropriate use of finite material.
// Reclassify, do not duplicate or change the authored answer/weight.
const materialGates={MTB_COMPLEX_OVAR_001:['g1','g2'],MTB_COMPLEX_CHOL_001:['g1','g6'],RES_MOD_003:['pdo31_q1'],LAB_PRE_004:['first'],LAB_PRE_005:['priority'],RES_ETH_001:['eth_material_guard']};
function staged(base,rows,errors,finalized){
 const scored=rows.map(r=>makeRow(r.id,(materialGates[base]||[]).includes(r.id)?'material':r.category||'clinical',weightFor(base,r.id,r.type),r.fraction,r.committed,r.round,r.label));
 // Individual specimen/order phases have separate time windows, not a single
 // clock spanning months of clinical follow-up. Score actual released tests,
 // relative to the legitimate scope already defined in that phase.
 for(const r of rows){
   if(!r.resources)continue;
   const {actual,allowed,materialRelevant,tatRelevant}=r.resources;
   if(materialRelevant)scored.push(resourceRow(r.id+':material','material',actual.sections,allowed.sections,r.committed,r.round,tr('Schnitte','sections')));
   if(tatRelevant)scored.push(resourceRow(r.id+':tat','tat',actual.tat,allowed.tat,r.committed,r.round,'d'));
 }
 return fromRows(scored,errors,finalized);
}
function stagedResources(p,items){
 const calc=root.MolPathOrder64?.project;if(!calc)return null;
 let ok=items.filter(id=>p.good.includes(id)||p.optional.includes(id));
 if(ok.includes('pancombo')&&(ok.includes('lungcombo')||ok.includes('mammadna')))ok=ok.filter(id=>id!=='pancombo');
 const actual=calc(items,[]).resource;
 // Fall alternatives are respected; reference only the valid assays actually
 // chosen for this phase, or the authored good route for pending rows.
 const allowed=calc(ok.length?ok:p.good,[]).resource,expected=calc(p.good,[]).resource;
 return {actual,allowed,materialRelevant:expected.sections>0&&!['L1','L2'].includes(p.specimen),tatRelevant:expected.tat>0};
}
const BASE_MISSING={"MTB_NSCLC_001":["dna_lung_panel","rna_fusion_panel","pdl1"],"MTB_CRC_001":["mmr_ihc","mlh1_methylation","ras_panel_crc","braf_v600e_crc","msi_pcr_ngs"],"MTB_OVAR_001":["tumor_brca_hrr","hrd_score"],"MTB_IO_001":["mmr_ihc","msi_pcr_ngs","tmb_ngs"],"MTB_CNS_001":["idh1_ihc_seq","mgmt_methylation","cns_methylation_classifier"],"MET_NGS_003":["erbb2_variant_ngs","her2_ihc","her2_fish","vus_literature_review"],"MTB_NSCLC_002":["rebiopsy_tissue","resistance_panel"],"MTB_NSCLC_003":["fusion_rna_ngs"],"MTB_NSCLC_004":["kras_stk11_keap1","pdl1"],"MTB_MEL_001":["braf_melanoma"],"MTB_GIST_001":["kit_pdgfra"],"MTB_CHOL_001":["chol_panel","fgfr2_fusion"],"MTB_CRC_002":["mmr_ihc","msi_pcr_ngs","mlh1_methylation","braf_v600e_crc|colon_ngs_panel|broad_pan_panel"],"MTB_CRC_003":["ras_panel_crc","mmr_ihc","msi_pcr_ngs"],"MTB_CRC_004":["he_review","rebiopsy_tissue"],"MTB_CRC_005":["colon_ngs_panel","her2_crc_ihc_ish"],"MTB_OVAR_002":["vusic","hrd_score","germline_referral"],"MTB_MAMMA_001":["her2_fish","pik3ca","tumor_brca_hrr"],"MTB_PROST_001":["prostate_hrr","mmr_ihc","msi_pcr_ngs","germline_referral"],"MTB_TAML_001":["epigenetic_heme_panel"],"MTB_IO_002":["msi_pcr_ngs","tmb_ngs","immune_context_ihc"],"MTB_IO_003":["mmr_ihc","msi_pcr_ngs"],"MTB_IO_004":["mmr_ihc","msi_pcr_ngs","mlh1_methylation"],"MTB_IO_005":[],"MTB_CNS_002":["idh1_ihc_seq"],"MTB_CNS_003":["cns_methylation_classifier"],"MTB_HEM_001":["he_review","epigenetic_heme_panel"],"MTB_METH_001":["mlh1_methylation"],"MTB_ANGIO_001":[],"MTB_RCC_001":[],"MTB_GBM_ANGIO_001":[],"MTB_TME_001":["tme_stroma_ihc"],"MTB_INV_001":["he_review"],"MET_NGS_001":["coverage_review","orthogonal_confirmation"],"MET_NGS_002":["ffpe_artifact_review","orthogonal_confirmation"],"MET_NGS_004":["tumor_brca_hrr","tumor_normal_germline"],"MET_RNA_001":["fusion_rna_ngs"],"MET_LB_001":["liquid_biopsy","rebiopsy_tissue"],"MET_PCR_001":["mrd_dpcr"],"MET_METH_001":["mgmt_methylation"],"MET_FISH_001":["fusion_fish","fusion_rna_ngs"],"MET_MULTI_001":["multiomics_summary"]};
// These are follow-up components already justified by the case, never automatic remedial penalties.
const planned={MTB_NSCLC_002:['rebiopsy_tissue','resistance_panel'],MET_LB_001:['rebiopsy_tissue','broad_pan_panel','dot64_metfish'],MTB_CRC_004:['rebiopsy_tissue'],MTB_CRC_002:['mlh1_methylation','methylation_mlh1'],MTB_CRC_001:['mlh1_methylation','methylation_mlh1'],MTB_IO_004:['mlh1_methylation','methylation_mlh1'],MTB_OVAR_002:['germline_referral','hrd_score'],MET_NGS_004:['tumor_normal_germline','germline_referral'],MET_NGS_003:['vus_literature_review','her2_fish','orthogonal_confirmation'],MET_NGS_001:['orthogonal_confirmation','repeat_ngs'],MET_NGS_002:['orthogonal_confirmation','repeat_ngs'],MTB_CNS_002:['cns_methylation_classifier'],MTB_CRC_005:['her2_crc_ihc_ish','her2_fish'],MTB_CHOL_001:['fgfr2_fusion'],MTB_MAMMA_001:['her2_fish']};
const extraTeaching={MTB_CNS_002:['cns_methylation_classifier'],MET_LB_001:['broad_pan_panel']};
const extraAppropriate={MET_LB_001:['broad_pan_panel','dot64_metfish'],MTB_HEM_001:['he_review'],MTB_CNS_002:['cns_methylation_classifier']};
const safetyFalse=new Set(['MTB_NSCLC_002','MTB_CNS_002','MTB_CNS_003','MET_NGS_001','MET_NGS_002','MET_LB_001','MET_FISH_001','MTB_IO_004']);
const cache=new WeakMap();
function C(){let c=cache.get(state);if(!c){c={lastStep:state.step,seen:Object.create(null),choices:Object.create(null),gate:Object.create(null),gateHistory:Object.create(null),choiceHistory:Object.create(null),safetyErrors:new Map(),method:null,initial:null,orderErrors:new Map(),orderLow:new Set(),orderRedundant:new Set(),followCommitted:new Set()};cache.set(state,c)}return c;}
function currentBase(){return activeCase.base_id||activeCase.id.replace(/_v\d.*$/,'')}
function baseRequirements(base){return Object.hasOwn(BASE_MISSING,base)?BASE_MISSING[base]:(activeCase.required_groups||[]).map(g=>g.suggest||g.tests?.[0]||g.id).filter(Boolean);}
function isFinal(){return !!caseIsComplete()}
function committedAt(c,page){let keys=currentSteps().map(s=>s[0]),at=keys.indexOf(page),current=keys.indexOf(state.step);return !!(isFinal()||(at>=0&&(current>at||keys.slice(at+1).some(k=>state.viewed?.[k]))));}
function questionRows(c,{ovar=false}={}){
 let qs=v15GateQuestions()||[],rows=[];
 for(const q of qs){const stage=ovar?q.stage:null,submitted=ovar?!!root.MolPathOvarReasoningA610?.submittedStage(stage):!!v15GateSubmitted();
  if(submitted){const a=state.gates?.answers?.[q.id]||[],raw=choice(q.options,a,q.multi);if(a.length&&raw<1)c.gateHistory[q.id]=true;c.gate[q.id]=c.gateHistory[q.id]?Math.min(.85,raw):raw;}
  let committed=submitted||(!isFinal()&&Object.hasOwn(c.gate,q.id));
  const f=submitted?c.gate[q.id]:committed?c.gate[q.id]:0;
  rows.push(makeRow('gate:'+q.id,(materialGates[currentBase()]||[]).includes(q.id)?'material':activeCase.mode==='research'?'question':'clinical',10,f,committed,ovar&&stage==='after_round1'?1:0,q.prompt));
 }
 return rows;
}
function addChoice(rows,c,field,page,opts,selected,category,weight,roundNo=0,multi=true,allRequired=false){
 if(!opts?.length)return;
 const key='decision:'+field, f=choice(opts,selected,multi,allRequired);
 const done=committedAt(c,page);
 // Before a page is left, selection is only a draft. If returning to an already
 // scored page, retain the last committed result until the learner moves on.
 if(done&&(state.step!==page||isFinal())){const selectedIds=array(selected);if(selectedIds.length&&f<1)c.choiceHistory[key]=true;const credited=c.choiceHistory[key]?Math.min(.85,f):f;c.choices[key]={f:credited,selected:selectedIds};}
 const prior=c.choices[key],committed=!!prior;
 rows.push(makeRow(key,category,weight,prior?.f||0,committed,roundNo,field));
}
function checkRows(rows,c,roundNo){
 let list=mtbChecks()||[];
 if(!list.length)return [];
 let opts=list.map(([id,label])=>({id,label,correct:id!=='bad'}));
 const selected=Object.entries(state.mtb?.points||{}).filter(([,v])=>v).map(([k])=>k);
 // MTB list is the explicit self-assessment checklist, not a free-text AI grade.
 rows.push(makeRow('mtb-checklist','communication',10,choice(opts,selected,true),isFinal(),roundNo,tr('MTB-Kommunikation','MTB communication')));
 if(isFinal()&&selected.includes('bad')&&safetyFalse.has(currentBase()))return [{label:tr('Klinisch falsche Befundinterpretation','Unsafe clinical interpretation'),severity:'critical'}];
 return [];
}
function methodSnapshot(c,base){
 const selected=uniq([...state.selected||[]]),physical=root.MolPathOrder64?.inspect?.();
 const missing=uniq(missingTests()||[]),extra=extraTeaching[base]||[];
 for(const id of extra)if(!selected.includes(id)&&!missing.includes(id))missing.push(id);
 const baseline=baseRequirements(base),n=Math.max(1,baseline.length+extra.filter(x=>!baseline.includes(x)).length);
 const weight=n*10,requiredIds=new Set([...(activeCase.required_groups||[]).flatMap(g=>g.tests||[]),...baseline.flatMap(x=>String(x).split('|')),...extra,...(extraAppropriate[base]||[])]);
 const rule=v15RuleRec(),allow=new Set([...(rule.recommended||[]),...(rule.reflex_or_conditional||[]),...(activeCase.optimal_tests||[]),...(activeCase.acceptable_alternatives||[])]);
 const inappropriate=[],critical=[];
 for(const id of selected){
  const k=methodStatus(id)?.kind||'optional';
  if(k==='invalid'&&!requiredIds.has(id)){critical.push(id);inappropriate.push(id);}
  else if(['low_value','invalid','misleading'].includes(k)&&!requiredIds.has(id)&&!allow.has(id))inappropriate.push(id);
 }
 // Specific duplicate scopes, not individual stains within an IHC panel.
 const orders=physical?.done||[];
 const redundant=[];
 if(orders.includes('lungcombo')&&orders.includes('pancombo'))redundant.push('lungcombo+pancombo');
 if(orders.includes('colondna')&&orders.includes('ccpdna')&&base.startsWith('MTB_CRC'))redundant.push('colondna+ccpdna');
 if(orders.includes('msipcr')&&orders.includes('ngs_msi'))redundant.push('msipcr+ngs_msi');
 if(!c.initial)c.initial={missing:[...missing]};
 // Some re-testing is clinically planned. Penalize only a corrected, initially
 // omitted required component not identified as a legitimate reflex.
 const permitted=new Set([...(planned[base]||[]),...(rule.reflex_or_conditional||[])]);
 const remedial=c.initial.missing.some(x=>!missing.includes(x)&&!String(x).split('|').some(v=>permitted.has(v)));
 for(const id of inappropriate)c.orderLow.add(id);
 for(const id of redundant)c.orderRedundant.add(id);
 for(const id of critical)c.orderErrors.set(id,{label:tr('Irreführende Methodenauswahl','Misleading test selection')+': '+labelsFor([id]).join(', '),severity:'critical'});
 const deducted=5*(c.orderLow.size+c.orderRedundant.size)+(remedial?5:0);
 let credit=Math.max(0,weight-10*missing.length-deducted);
 const resources=physical?.totals||totals();
 const plannedDelay=remedial?0:(state.followupLog||[]).reduce((sum,entry)=>{
   const justified=(entry.added||[]).some(id=>permitted.has(id));
   return sum+(justified?Math.max(0,Number(entry.tat_penalty_days)||4):0);
 },0);
 return {fraction:credit/weight,weight,missing,remedial,selected,penalty:deducted,inappropriate:[...c.orderLow],redundant:[...c.orderRedundant],errors:[...c.orderErrors.values()],resources:{...resources},plannedDelay};
}
// These are existing order routes, not changes to the case budgets. The current
// catalog requires at least this much time on these two documented paths.
const tatFloor={MTB_IO_001:9,MET_NGS_003:6};
const resourceTatGoal=(base,goal)=>Math.max(goal,tatFloor[base]||0);
const nonPhysical=new Set(['MTB_IO_005','MTB_ANGIO_001','MTB_RCC_001','MTB_GBM_ANGIO_001','MET_MULTI_001']);
function ordinaryResources(base,rows,m){
 if(nonPhysical.has(base))return;
 const b=activeCase.budget;if(!b||!(b.sections_max>0)||!(b.tat_goal>0))return;
 const t=m?.resources||{};
 // Only the artificial four-day surcharge for a clinically justified reflex
 // is neutralized. The actual assay time remains part of the score.
 const expectedDelay=m?.plannedDelay||0;
 const limitT=resourceTatGoal(base,b.tat_goal);
 const roundNo=0;
 // A liquid-only initial MET_LB order has no tissue consumption yet; the
 // material metric activates when the clinically indicated tissue phase occurs.
 const materialRelevant=base!=='MET_LB_001'||(t.sections||0)>0;
 if(materialRelevant)rows.push(resourceRow('resource:material','material',t.sections||0,b.sections_max,!!m,roundNo,tr('Schnitte','sections')));
 const tatRow=resourceRow('resource:tat','tat',Math.max(0,(t.tat||0)-expectedDelay),limitT,!!m,roundNo,'d');
 if(expectedDelay)tatRow.label+=' · '+tr('begründete Nachforderung:','justified additional testing:')+' +'+expectedDelay+' d';
 rows.push(tatRow);
}
function patient(c,rows,errors){
 const base=currentBase(),orderPage=['order','follow_order'].includes(state.step);
 if(state.report&&!orderPage)c.method=methodSnapshot(c,base);
 const m=c.method,baseline=uniq([...baseRequirements(base),...(extraTeaching[base]||[])]),n=Math.max(1,baseline.length),total=m?.weight||n*10;
 const allowedReflex=new Set([...(planned[base]||[]),...(v15RuleRec().reflex_or_conditional||[])]);
 const isReflex=x=>String(x).split('|').some(v=>allowedReflex.has(v));
 const follow=baseline.filter(isReflex),initialWeight=Math.max(0,total-follow.length*10);
 const missing=m?.missing||baseline;
 const same=(a,b)=>String(a).split('|').some(v=>String(b).split('|').includes(v));
 const followMissing=follow.filter(key=>missing.some(x=>same(key,x)));
 const initialMissing=Math.max(0,missing.length-followMissing.length);
 // Clinical follow-up components do not dilute a correct first round. A final incomplete report still counts every missing component.
 let pen=m?.penalty||0;
 if(initialWeight>0){
   const initialRaw=Math.max(0,initialWeight-10*initialMissing-pen);
   pen=Math.max(0,pen-Math.max(0,initialWeight-10*initialMissing));
   rows.push(makeRow('order:initial','method',initialWeight,initialRaw/initialWeight,!!m,0,tr('Primärauftrag / diagnostische Abdeckung','Initial order / diagnostic coverage')));
 }
 for(const id of follow){
   const satisfied=!!m&&!followMissing.includes(id);if(satisfied)c.followCommitted.add(id);
   const v=satisfied?Math.max(0,10-pen):0;if(satisfied)pen=Math.max(0,pen-10);
   rows.push(makeRow('order:reflex:'+id,'method',10,v/10,c.followCommitted.has(id),1,tr('Begründete Ergänzung','Justified additional step')+': '+id));
 }
 if(m&&initialWeight===0&&!follow.some(id=>!followMissing.includes(id))&&m.penalty){
   const rr=rows.find(x=>x.id.startsWith('order:reflex:'));if(rr)rr.committed=true;
 }
 if(m)errors.push(...m.errors);
 ordinaryResources(base,rows,m);
 errors.push(...checkRows(rows,c,follow.length?1:0));
 return {rows,errors};
}
function ovar(c,rows,errors){
 const o=state.ovarMP||{},p1=array(o.phase1Selected),p2=array(o.phase2Selected),done1=!!o.report1,done2=!!o.report2;
 const f1=choice([{id:'tumor_brca_hrr',correct:true},{id:'hrd_score',correct:true}],p1.filter(x=>['tumor_brca_hrr','hrd_score'].includes(x)),true);
 const extra1=p1.filter(x=>!['tumor_brca_hrr','hrd_score','he_review','ihc_ovar_lineage','germline_referral'].includes(x)).length;
 const f2=p2.includes('liquid_biopsy')?1:0,extra2=p2.filter(x=>!['liquid_biopsy','germline_referral'].includes(x)).length;
 rows.push(makeRow('ovar-round1-order','method',20,clamp(f1-.25*extra1),done1,0,tr('Tumor-HRR / HRD','Tumor HRR / HRD')));
 // OVAR1 intentionally requires rejecting the equivocal archived result and current confirmation.
 rows.push(makeRow('ovar-artifact-decision','biology',20,o.decision==='reject'?1:0,!!o.decision,1,tr('Artefaktverdacht einordnen','Interpret potential artifact')));
 rows.push(makeRow('ovar-round2-order','method',10,clamp(f2-.5*extra2),done2,1,tr('Begründete Bestätigung','Justified confirmation')));
 // Existing two-phase budget: 14 sections/9 d, then 2 sections/6 d.
 const t1=o.report1?.totals||{},t2=o.report2?.totals||{};
 rows.push(resourceRow('ovar:r1:material','material',t1.sections||0,14,done1,0,tr('Schnitte','sections')));
 rows.push(resourceRow('ovar:r1:tat','tat',t1.tat||0,9,done1,0,'d'));
 rows.push(resourceRow('ovar:r2:tat','tat',t2.tat||0,6,done2,1,'d'));
 // Plasma testing itself does not consume FFPE sections. Unexpected tissue
 // consumption in the second phase is scored against the original allowance.
 if((t2.sections||0)>0)rows.push(resourceRow('ovar:r2:material','material',t2.sections,2,done2,1,tr('Schnitte','sections')));
 if(o.decision==='accept')c.safetyErrors.set('ovar-accept',{label:tr('Artefaktverdächtiger Befund unzulässig verwertet','Unreliable result accepted'),severity:'critical'});errors.push(...c.safetyErrors.values());
 errors.push(...checkRows(rows,c,1));
 return {rows,errors};
}
function generic(){
 const c=C(),rows=questionRows(c,{ovar:currentBase()==='MTB_OVAR_001'}),errors=[];
 if(activeCase.mode==='patient_care'){
  if(currentBase()==='MTB_OVAR_001')ovar(c,rows,errors);else patient(c,rows,errors);
 }else if(activeCase.mode==='lab_qm'){
  const l=state.lab||{};
  addChoice(rows,c,'release','decision',activeCase.decision_options,l.decision?[l.decision]:[],'safety',20,0,false);
  addChoice(rows,c,'root-cause','root_cause',activeCase.root_cause_options,l.rootCause,'process',10);
  addChoice(rows,c,'capa','capa',activeCase.capa_components,l.capa,'capa',10,0,true,true);
  addChoice(rows,c,'audit','audit',activeCase.audit_checks,l.audit,'documentation',10);
  const dec=activeCase.decision_options?.find(o=>o.id===c.choices['decision:release']?.selected?.[0]);
  if(dec?.kind==='bad')c.safetyErrors.set('lab-release',{label:tr('Unsichere Laborentscheidung','Unsafe laboratory decision')+': '+(dec.label||dec.id),severity:'critical'});errors.push(...c.safetyErrors.values());
 }else if(activeCase.mode==='research'){
  const r=state.research||{};
  addChoice(rows,c,'hypothesis','hypothesis',activeCase.hypothesis_options,r.hypothesis?[r.hypothesis]:[],'hypothesis',10,0,false);
  addChoice(rows,c,'pico','pico',activeCase.pico_options,r.pico?[r.pico]:[],'hypothesis',10,0,false);
  addChoice(rows,c,'design','design',activeCase.design_options,r.design,'design',10);
  addChoice(rows,c,'methods','methods',activeCase.method_options,r.methods,'method',10);
  addChoice(rows,c,'analysis','analysis',activeCase.analysis_options,r.analysis,'analysis',10);
  // Most RES cases present pitfalls in the feedback card. Evaluate on completion.
  addChoice(rows,c,'pitfalls','feedback',activeCase.pitfall_options,r.pitfalls,'translation',10);
 }
 c.lastStep=state.step;
 return fromRows(rows,errors,isFinal());
}
const special=new Set(['MTB_COMPLEX_LUNG_001','MTB_COMPLEX_MAMMA_001','MTB_COMPLEX_CRC_001','MTB_COMPLEX_OVAR_001','MTB_COMPLEX_CHOL_001','LAB_CAPA_001','LAB_DATA_002','LAB_LIMS_001','RES_MOD_003','RES_GRANT_001']);
const oldScore=totalScore, oldCrit=criticalFindings,oldMax=scoreMaxFor,oldKpi=renderKpi,oldFeedback=typeof finalFeedback==='function'?finalFeedback:null, oldHero=typeof v18ScoreHero==='function'?v18ScoreHero:null;
root.MolPathScore72=Object.freeze({version:VERSION,choice,fromRows,staged,stagedResources,resourceFraction,resourceTatGoal,orderFraction,generic,inspect:()=>totalScore(),baseMissing:BASE_MISSING});
totalScore=function(){try{return special.has(currentBase())?oldScore.apply(this,arguments):generic();}catch(e){console.error('DOT72 scoring adapter error',e);return {...fromRows([],[],false),version:'unavailable',warning:tr('Bewertung konnte nicht berechnet werden. Der Fall bleibt nutzbar.','Score unavailable. The case remains usable.')};}};
scoreMaxFor=function(k){const s=totalScore();return s.domainMax?.[k]||oldMax.apply(this,arguments)};
criticalFindings=function(){const sc=totalScore(),details=sc.capInfo.errors.map(e=>e.label);if(sc.pct===100&&!sc.capInfo.active&&sc.committedCount===sc.decisionCount)return [tr('Keine kritischen Sicherheitsfehler in bewerteten Entscheidungen.','No critical safety errors in scored decisions.')];let old=[];try{old=oldCrit.apply(this,arguments)||[]}catch(_){};old=old.filter(x=>!/Nachforderung genutzt: fachlich rettend, aber mit TAT.?.Score.Penalty|Keine kritischen Fehler|No critical errors/.test(x));const losses=sc.details.filter(r=>r.committed&&r.fraction<1).map(r=>tr('Lernpunkt','Learning point')+': '+(r.label||r.id)+' ('+Math.round(r.fraction*100)+'%)');return uniq([...details,...old,...losses]).length?uniq([...details,...old,...losses]):[tr('Keine kritischen Sicherheitsfehler in bewerteten Entscheidungen.','No critical safety errors in scored decisions.')];};
function countLine(sc){if(sc.warning)return sc.warning;return tr('Bewertete Entscheidungen','Scored decisions')+': '+sc.committedCount+'/'+sc.decisionCount+' · '+tr('Rohpunkte','Raw points')+': '+sc.rawGot+'/'+sc.max;}
function categoryRows(sc){return Object.entries(sc.labels).map(([k,l])=>{let m=sc.domainMax[k]||0,v=sc.s[k]||0;const resourceDetails=sc.details.filter(r=>r.category===k&&r.committed&&(/:tat$|:material$/.test(r.id))).map(r=>'<div class="small muted">'+esc((sc.rounds.length>1?tr('Runde','Round')+' '+(r.round+1)+': ':'')+r.label)+'</div>').join('');return '<div class="score-row"><div class="r"><span>'+esc(l)+'</span><b>'+v+'/'+m+'</b></div><div class="meter"><div style="width:'+pct(v,m)+'%"></div></div>'+resourceDetails+'</div>'}).join('')}
function roundRows(sc){if(sc.rounds.length<=1)return '';return '<div class="small muted" style="margin-top:12px"><b>'+esc(tr('Runden','Rounds'))+'</b>'+sc.rounds.map(r=>'<div class="r" style="display:flex;justify-content:space-between"><span>'+esc(tr('Runde','Round'))+' '+(r.round+1)+'</span><b>'+(r.max?r.pct+'% · '+r.got+'/'+r.max:'—')+'</b></div>').join('')+'</div>'}
function capHtml(sc){if(!sc.capInfo.active)return '';return '<div class="warnbox small"><b>'+esc(tr('Kritischer Fehler – Sicherheitsbegrenzung','Critical error – safety cap'))+' '+sc.capInfo.strictestCap+'%</b><p>'+esc(tr('Rohscore','Raw score'))+' '+sc.preCapPct+'% · '+esc(tr('Endscore','Final score'))+' '+sc.pct+'% ('+sc.got+'/'+sc.max+')</p><ul>'+sc.capInfo.errors.map(e=>'<li>'+esc(e.label)+'</li>').join('')+'</ul></div>'}
renderScoreCard=function(){const sc=totalScore(),box=$('scorecard');if(!box)return;
 if(sc.warning){box.innerHTML='<div class="warnbox">'+esc(sc.warning)+'</div>';return;}
 if(!showScoreNow()){box.innerHTML='<div class="section-title"><h3>Score</h3></div><div class="hidden-score">'+esc(tr('Score nach Fallabschluss sichtbar.','Score visible after completion.'))+'</div>';return;}
 box.innerHTML='<div class="section-title"><h3>'+esc(tr('Didaktischer Score','Learning score'))+'</h3></div><div class="score-ring" style="background:conic-gradient(var(--accent) '+sc.pct*3.6+'deg,#e9eef5 0deg)"><span>'+(sc.max?sc.pct+'%':'—')+'</span></div><p class="small muted">'+esc(countLine(sc))+'</p>'+categoryRows(sc)+roundRows(sc)+capHtml(sc)+(sc.capInfo.status==='incomplete'?'<p class="small muted">'+esc(tr('Nur bestätigte Entscheidungen zählen.','Only confirmed decisions count.'))+'</p>':'');
};
renderKpi=function(){oldKpi.apply(this,arguments);let sc=totalScore(),el=$('kScore');if(el&&showScoreNow())el.textContent=sc.max?sc.pct+'%':'—';};
scoreHtml=function(){const sc=totalScore();return '<h2>Score</h2><div class="scorebig">'+sc.pct+'% <span>'+esc(countLine(sc))+'</span></div>'+categoryRows(sc)+roundRows(sc)+capHtml(sc);};
if(oldFeedback)finalFeedback=function(){let h=oldFeedback.apply(this,arguments),sc=totalScore();if(!sc.capInfo.active)return h;return capHtml(sc)+String(h).replace('Tragfähig, aber wichtige Lücken.','Kritischer Sicherheitsfehler; kein sicherer Abschluss.');};
if(oldHero)v18ScoreHero=function(){let html=oldHero.apply(this,arguments),sc=totalScore();if(sc.capInfo.active)html=html.replace(/v18-hero-report (?:excellent|good|borderline)/,'v18-hero-report critical');return html;};
if(typeof v18bGenericDomain==='function'){const oldDomain=v18bGenericDomain;v18bGenericDomain=function(label,key){return key==='tat'?tr('TAT / Bearbeitungszeit','TAT / turnaround time'):oldDomain.apply(this,arguments);};}
if(typeof v18bCourseReportHtml==='function'){const oldCourseReport=v18bCourseReportHtml;v18bCourseReportHtml=function(course=v16Course()){let h=oldCourseReport.apply(this,arguments);let p=Object.values(v16CourseProgress(course.id)),current=p.filter(x=>x.scoring_version===VERSION).length,legacy=p.length-current;let note='<p class="muted small">'+esc(tr('Score-Versionen: Entscheidungsscore','Scoring versions: decision score'))+' '+current+' · '+esc(tr('frühere Bewertung','legacy scoring'))+' '+legacy+'. '+esc(tr('Bestehende Ergebnisse bleiben unverändert. Kursmittel ist der Mittelwert der abgeschlossenen Fälle.','Existing results are unchanged. Course average is the mean of completed cases.'))+'</p>';return h.replace('</main>',note+'</main>');};}
})(window);
