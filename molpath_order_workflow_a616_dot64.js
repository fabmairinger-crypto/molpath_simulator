/* RC2 A6.16 dot64: physical requisition and report work; legacy case payloads immutable. */
(function(){
'use strict';
const D=window.MolPathOrderCatalog64;if(!D)return;
const names=D.names,actions=D.actions,legacy=new Map(catalog.map(t=>[t.id,t]));
const sessions=new WeakMap(),patient=()=>typeof activeCase!=='undefined'&&activeCase?.mode==='patient_care';
const lang=()=>window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de';
const tr=(a,b)=>lang()==='de'?a:b;
const base=()=>activeCase?.base_id||activeCase?.id?.replace(/_v\d.*$/,'')||'';
const own=()=>patient()&&state?sessions.get(state):null;
const inOrder=()=>['order','follow_order'].includes(state.step);
function fresh(){const m={pending:new Set(),done:new Set(),previous:new Set(),tasks:new Set(),pendingActions:new Set(),stale:new Set(),previousTasks:new Set(),phase:state.step==='follow_order'?2:1,open:false,aliasMap:new Map(),primary:null,runs:0};sessions.set(state,m);return m;}
function session(){return own()||fresh();}
function currentPhase(m){if(state.step==='follow_order'&&m.phase===1){m.previous=new Set([...m.done,...m.pending]);m.previousTasks=new Set(m.tasks);m.done.clear();m.pending.clear();m.tasks.clear();m.pendingActions.clear();m.phase=2;m.runs=0;}return m;}
const validId=id=>Object.prototype.hasOwnProperty.call(names,id);
const setUnion=(...args)=>new Set(args.flatMap(x=>[...x]));
const mGroup=['mlh1ihc','pms2ihc','msh2ihc','msh6ihc'];
const markerGroups=[['ihc_lung_lineage',['ttf1','napsin','ck7','p40','ck56']],['ihc_crc_lineage',['ck20','cdx2','satb2','ck7']],['ihc_ovar_lineage',['pax8','wt1','p53','p16','er','pr']],['mmr_ihc',mGroup]];
const direct={he:'he_review',ki67:'ki67',pdl1:'pdl1',alkihc:'alk_ihc',her2:'her2_ihc',alkfish:'alk_fish',rosfish:'ros1_fish',her2fish:'her2_fish',cd8:'immune_context_ihc',tme:'tme_stroma_ihc',emt:'emt_invasion_panel',egfr:'egfr_pcr',kras2:'kras_exon2_only',braf:'braf_pcr',kit:'kit_pdgfra',pik3ca:'pik3ca',mrd:'mrd_dpcr',msipcr:'msi_pcr_ngs',ngs_msi:'msi_pcr_ngs',mgmt:'mgmt_methylation',mlh1meth:'mlh1_methylation',hrd:'hrd_score',neurodna:'glioma_ngs_panel',classifier:'cns_methylation_classifier',hemecombo:'epigenetic_heme_panel',colondna:'colon_ngs_panel',ctdna:'liquid_biopsy',ngs_erbb2:'erbb2_variant_ngs',ngs_tp53:'tp53_single',ngs_pik3ca:'pik3ca',ngs_vhl:'vhl_hif_panel'};
function relevant(id){
 const c=activeCase; return (c.allowed_tests||[]).includes(id)||(c.required_groups||[]).some(g=>(g.tests||[]).includes(id))||(c.result_sections||[]).some(s=>(s.test_any||[]).includes(id))||(c.optimal_tests||[]).includes(id)||(c.acceptable_alternatives||[]).includes(id)||(c.bad_tests||[]).includes(id);
}
function pick(ids, fallback){return ids.find(relevant)||fallback||ids[0];}
const virtual=id=>'dot64_'+id;
function project(physical,tasks){
 const p=new Set(physical),taskSet=new Set(tasks),out=new Set(),map=new Map(),claimed=new Set(),b=base();
 const add=(id,alias)=>{if(!alias)return;out.add(alias);if(!map.has(alias))map.set(alias,[]);if(!map.get(alias).includes(id))map.get(alias).push(id);};
 const addGroup=(alias,ids)=>{for(const id of ids){add(id,alias);claimed.add(id)}};
 for(const [alias,ids] of markerGroups){if(ids.every(id=>p.has(id))&&(relevant(alias)||alias==='mmr_ihc'||(b==='MTB_NSCLC_001'&&alias==='ihc_lung_lineage')))addGroup(alias,ids);}
 const ras=['kras','nras'].every(id=>p.has(id))||['ngs_kras','ngs_nras'].every(id=>p.has(id));
 if(ras){const ids=p.has('kras')&&p.has('nras')?['kras','nras']:['ngs_kras','ngs_nras'];addGroup('ras_panel_crc',ids);}
 // Preserve the combined IDH image in the original flagship only when both IHC and sequencing were ordered.
 const seq=['ngs_idh','neurodna','pancombo','ccpdna','actdna'].find(id=>p.has(id));
 if(b==='MTB_CNS_001'&&seq&&p.has('idhihc')){add('idhihc','idh1_ihc_seq');add(seq,'idh1_ihc_seq');claimed.add('idhihc');if(seq==='ngs_idh'||seq==='idh')claimed.add(seq);}
 // Combined HER2 IHC/ISH alias must not produce both without both tests.
 if(p.has('her2')&&p.has('her2fish')&&b==='MTB_CRC_005'){addGroup('her2_crc_ihc_ish',['her2','her2fish']);}
 for(const id of p){
  if(claimed.has(id))continue;
  if(own()?.stale.has(id)){add(id,virtual(id));continue;}
  let a=direct[id];
  switch(id){
   case 'braf':case 'ngs_braf':a=b==='MTB_MEL_001'?'braf_melanoma':b.startsWith('MTB_CRC')||b==='MTB_METH_001'?'braf_v600e_crc':'braf_pcr';break;
   case 'kras':case 'ngs_kras':a='kras_pcr';break;
   case 'nras':case 'ngs_nras':a=virtual(id);break;
   case 'ngs_egfr':a=b==='MTB_NSCLC_002'?'egfr_t790m_c797s':'egfr_pcr';break;
   case 'idh':a=b==='MTB_CHOL_001'?'idh1_chol':virtual(id);break;
   case 'ngs_idh':a=b==='MTB_CNS_002'?'idh1_ihc_seq':b==='MTB_CHOL_001'?'idh1_chol':virtual(id);break;
   case 'idhihc':a=virtual(id);break;
   case 'mgmt':a=b==='MET_METH_001'?'mgmt_methylation':'mgmt_methylation';break;
   case 'mlh1meth':a='mlh1_methylation';break;
   case 'hrrdna':a=b==='MTB_PROST_001'?'prostate_hrr':'tumor_brca_hrr';break;
   case 'lungcombo':
    a=b==='MET_LB_001'?(taskSet.has('newmaterial')?'broad_pan_panel':virtual(id)):b==='MTB_NSCLC_002'?'resistance_panel':b==='MTB_NSCLC_003'||b==='MET_RNA_001'?'rna_fusion_panel':b==='MTB_NSCLC_004'?'dna_lung_panel':'dna_rna_lung_combo';break;
   case 'pancombo':
    a=b==='MET_LB_001'?(taskSet.has('newmaterial')?'broad_pan_panel':virtual(id)):b==='MTB_NSCLC_002'?'resistance_panel':b==='MTB_CNS_002'?'idh1_ihc_seq':'broad_pan_panel';break;
   case 'neurodna':a=b==='MTB_CNS_002'?'idh1_ihc_seq':'glioma_ngs_panel';break;
   case 'ccpdna':
    a=b.startsWith('MTB_CRC')||b==='MTB_METH_001'?'colon_ngs_panel':b==='MTB_CNS_002'?'idh1_ihc_seq':b==='MTB_CNS_001'?'glioma_ngs_panel':b==='MTB_RCC_001'?'vhl_hif_panel':b==='MET_NGS_003'?'erbb2_variant_ngs':virtual(id);break;
   case 'mammadna':
    a=b==='MTB_MAMMA_001'?'pik3ca':b==='MET_NGS_003'?'erbb2_variant_ngs':virtual(id);break;
   case 'actdna':
    a=b==='MTB_GIST_001'?'kit_pdgfra':b==='MTB_MEL_001'?'braf_melanoma':b.startsWith('MTB_CRC')?'colon_ngs_panel':b==='MTB_CNS_002'?'idh1_ihc_seq':b==='MTB_MAMMA_001'?'pik3ca':b==='MET_NGS_003'?'erbb2_variant_ngs':b==='MTB_NSCLC_002'?'egfr_t790m_c797s':virtual(id);break;
   case 'ngs_kit':case 'ngs_pdgfra':a=p.has('ngs_kit')&&p.has('ngs_pdgfra')?'kit_pdgfra':virtual(id);break;
   case 'rna_alk':a=b==='MET_RNA_001'?'fusion_rna_ngs':virtual(id);break;
   case 'rna_ret':a=b==='MTB_NSCLC_003'?'fusion_rna_ngs':virtual(id);break;
   case 'rna_ewsr1':a=b==='MET_FISH_001'?'fusion_rna_ngs':virtual(id);break;
   case 'rna_fgfr':a=b==='MTB_CHOL_001'?'fgfr2_fusion':virtual(id);break;
   case 'ewsr1fish':a=b==='MET_FISH_001'?'fusion_fish':virtual(id);break;
   case 'alkfish':a=b==='MET_RNA_001'?'fusion_fish':'alk_fish';break;
   case 'retfish':a=b==='MTB_NSCLC_003'?'fusion_fish':virtual(id);break;
   // Break-apart FISH may establish a rearrangement but not a specific expressed fusion.
   case 'fgfrfish':a=virtual(id);break;
   // CRC005 ISH alone is sufficient for the actual documented amplification.
   case 'her2fish':a='her2_fish';break;
  }
  add(id,a||virtual(id));
 }
 for(const id of tasks){
  let a=actions[id]?.[2];
  if(id==='review')a=b==='MTB_OVAR_002'?'vusic':'vus_literature_review';
  if(id==='integration'&&b==='MTB_IO_002')a='tmb_ngs';
  if(id==='repeat'&&own()?.stale.size&&taskSet.has('newmaterial')){if(b==='MTB_NSCLC_002')a='resistance_panel';if(b==='MET_LB_001')a='broad_pan_panel';}
  if(b==='MTB_OVAR_002'&&id==='germref')a=virtual(id);
  if(b==='MTB_OVAR_002'&&id==='germtest')a='germline_referral';
  add(id,a||virtual(id));
 }
 return {ids:out,map};
}
function sync(m,includePending=inOrder()){
 const p=includePending?setUnion(m.done,m.pending):m.done;
 const q=project(p,includePending?setUnion(m.tasks,m.pendingActions):m.tasks);state.selected=new Set(q.ids);m.aliasMap=q.map;return q;
}
function physicalLabel(id){
 if(actions[id])return tr(actions[id][0],actions[id][1]);
 let n=names[id]||id;
 if(id.endsWith('fish'))return n+' FISH/ISH';
 if(id.startsWith('ngs_'))return n+(id==='ngs_msi'?'':' NGS');
 if(id.startsWith('rna_'))return n+(id==='rna_ewsr1'?'':' RNA');
 if(['ttf1','napsin','p40','ck56','ck7','ck20','cdx2','satb2','pax8','wt1','p53','p16','er','pr','her2','pdl1','alkihc','trkihc','idhihc','egfrihc','mlh1ihc','pms2ihc','msh2ihc','msh6ihc'].includes(id))return n+' IHC';
 if(['egfr','kras','nras','braf','kit','pik3ca','idh','fgfr','alkp','rosp','retp','ntrkp','met14'].includes(id))return n+' PCR';
 return n;
}
const oldLabels=labelsFor;
labelsFor=function(ids){const m=own();if(!m)return oldLabels.apply(this,arguments);let out=[];for(const id of ids){const links=m.aliasMap.get(id);if(links?.length)out.push(...(ids.length===1?[links.map(physicalLabel).join(' / ')]:links.map(physicalLabel)));else if(id.startsWith('dot64_'))out.push(physicalLabel(id.slice(6)));else out.push(...oldLabels.call(this,[id]));}return [...new Set(out)];};
const unit={
 lungcombo:[720,7,7],pancombo:[950,8,9],ccpdna:[600,5,7],colondna:[420,4,5],mammadna:[450,4,6],hrrdna:[430,4,6],hrd:[380,4,7],actdna:[350,3,5],esr1:[160,2,3],hemecombo:[420,2,5],neurodna:[420,4,6],classifier:[520,5,8],he:[20,1,1],pdl1:[90,1,1],ki67:[45,1,1],her2:[75,1,1],alkihc:[80,1,1],her2fish:[190,2,3],cd8:[120,3,2],tme:[180,3,3],emt:[160,3,3],ctdna:[550,0,6],kras2:[110,2,2],kras:[115,2,3],nras:[115,2,3],mgmt:[220,3,4],mlh1meth:[160,2,3],msipcr:[180,2,3],ngs_msi:[180,2,3],mrd:[180,1,3],kit:[220,3,4],rna_ewsr1:[380,4,6],ewsr1fish:[220,2,3]};
for(const id of mGroup)unit[id]=[37.5,1,2];
function resource(id){
 if(unit[id])return unit[id];
 if(id.endsWith('fish'))return [190,2,3];
 if(id.startsWith('ngs_'))return [160,2,3];
 if(id.startsWith('rna_'))return [220,2,4];
 if(['egfr','braf','pik3ca','idh','fgfr','alkp','rosp','retp','ntrkp','met14'].includes(id))return [120,2,2];
 return [35,1,2];
}
function resources(p,taskIds,rounds=0){
 let points=0,sections=0,tat=0;
 for(const id of p){const a=resource(id);points+=a[0];sections+=a[1];tat=Math.max(tat,a[2]);}
 // Both histology panels overlap on the CD8 stain; count it once.
 if(p.has('cd8')&&p.has('tme')){points-=40;sections-=1;}
 // Actual additional assays and sampling keep existing simulated resources; review/advice do not.
 for(const id of taskIds){if(['orthogonal','repeat','tumornormal','germtest','newmaterial'].includes(id)){const a=legacy.get(actions[id][2]);if(a){const repeatPanel=id==='repeat'&&own()?.stale.size?[...own().stale][0]:null;const r=repeatPanel?resource(repeatPanel):[a.points,a.sections,a.tat];points+=r[0];sections+=r[1];tat=Math.max(tat,r[2]);}}}
 return{points:Math.round(points),sections,tat:tat+rounds*4,followup_days:rounds*4};
}
const oldTotals=totals;
totals=function(){const m=own();if(!m)return oldTotals.apply(this,arguments);
 const p=inOrder()?setUnion(m.done,m.pending):m.done;
 const tasks=inOrder()?setUnion(m.tasks,m.pendingActions):m.tasks;const cur=project(p,tasks);
 const exact=[...state.selected].every(x=>cur.ids.has(x))&&state.selected.size===cur.ids.size;
 if(!exact&&m.primary){const pri=project(m.primary.physical,m.primary.tasks);if(state.selected.size===pri.ids.size&&[...state.selected].every(x=>pri.ids.has(x)))return resources(m.primary.physical,m.primary.tasks);}
 if(!exact)return oldTotals.apply(this,arguments);
 return resources(p,tasks,state.ovarMP?0:state.followupLog.length);
};
const budgetFor=()=>{
 const b=activeCase.budget||{points_max:1050,sections_max:16,tat_goal:10};
 // The previously standalone TMB option is now PAN only. Normalize the expected valid IO path, not the general score algorithm.
 if(base()==='MTB_IO_001')return {...b,points_max:Math.max(b.points_max,1100),sections_max:Math.max(b.sections_max,12),tat_goal:Math.max(b.tat_goal,9)};
 const goal=window.MolPathScore72?.resourceTatGoal?.(base(),b.tat_goal)||b.tat_goal;
 return goal===b.tat_goal?b:{...b,tat_goal:goal};
};
const withBudget=fn=>{if(!own())return fn();const c=activeCase,b=budgetFor();if(b===c.budget)return fn();try{activeCase={...c,budget:b};return fn();}finally{activeCase=c;}};
const oldScore=patientScore;patientScore=function(){return withBudget(()=>oldScore.apply(this,arguments));};
const oldWarn=warnings;warnings=function(){return withBudget(()=>oldWarn.apply(this,arguments));};
const oldStat=methodStatus;
methodStatus=function(id){const m=own();if(!m||!id.startsWith('dot64_'))return oldStat.apply(this,arguments);
 const k=id.slice(6),g=markerGroups.find(([alias,ids])=>ids.includes(k)&&relevant(alias));if(g||k==='idhihc'&&base().startsWith('MTB_CNS')||k==='metfish'&&['MTB_NSCLC_002','MET_LB_001'].includes(base())||k==='fgfrfish'&&base()==='MTB_CHOL_001'||['kras','nras','ngs_kras','ngs_nras'].includes(k)&&base().startsWith('MTB_CRC'))return {kind:'optional',label:tr('Einzelmarker / Teilumfang','Single marker / partial scope')};
 return{kind:'low_value',label:tr('Keine dokumentierte zusätzliche Fallrelevanz','No documented additional case relevance')};
};
const oldRun=runLab,oldContent=renderContent,oldGoto=gotoStep,oldMissing=missingButton,oldBuild=buildReport;
buildReport=function(){const r=oldBuild.apply(this,arguments),m=own();if(!m||!r)return r;
 if(base()==='MTB_CNS_001'&&!m.done.has('idhihc')&&!m.pending.has('idhihc')&&!m.previous.has('idhihc')){r.findings=(r.findings||[]).map(([k,v])=>[k,String(v).replace(/IDH1-R132H-IHC negativ;\s*/gi,'').replace(/Negative IDH1 R132H IHC;\s*/gi,'').replace(/IDH1 R132H IHC negative;\s*/gi,'')]);}
 if(base()==='MET_LB_001'){
 const tissue=state.selected.has('broad_pan_panel')&&m.tasks.has('newmaterial'),fish=m.done.has('metfish')&&m.tasks.has('newmaterial');
 if(!tissue){r.findings=(r.findings||[]).filter(([k])=>!/(Gewebeprofil|Tissue profile)/i.test(k));r.interpretation=[tr('Die Plasma-Negativität bei sehr niedriger ctDNA-Fraktion ist nicht ausreichend informativ. Aus der Geweberebiopsie allein folgt noch kein neuer molekularer Resistenzbefund. Gewebeprofilierung mit geeigneter CNV-Analyse ergänzen.','Negative plasma testing at very low ctDNA fraction is not informative. Tissue biopsy alone does not establish a new molecular resistance finding. Add tissue profiling including suitable CNV analysis.')];}
 else if(!fish){const clean=x=>String(x).replace(/;?\s*MET\/CEP7-FISH bestätigt die (?:Kopienzahlalteration|Amplifikation) orthogonal\./gi,'.').replace(/;?\s*MET\/CEP7 FISH (?:orthogonally confirms|confirms) the (?:copy-number alteration|amplification)\./gi,'.');r.findings=(r.findings||[]).map(([k,v])=>[k,clean(v)]);r.interpretation=[tr('Im Progressionsgewebe bleibt die EGFR-Exon-19-Deletion nachweisbar, mit zusätzlichem hochgradigem MET-Amplifikationssignal. Eine orthogonale Bestätigung wurde nicht durchgeführt.','Progression tissue retains the EGFR exon 19 deletion, with an additional high-level MET amplification signal. Orthogonal confirmation has not been performed.')];}
 }
 return r;};
const safeScroll=fn=>{let y=window.scrollY||0;fn();try{window.scrollTo(0,y);}catch(_){}};
function toggler(id,checked){
 if(!patient()||!validId(id))return;const m=currentPhase(session());
 if(m.done.has(id)||m.previous.has(id))return;
 if(checked)m.pending.add(id);else m.pending.delete(id);
 sync(m,true);safeScroll(()=>render());
}
function shortcut(ids,checked){const m=currentPhase(session());for(const id of ids.split(',')){if(!validId(id)||m.done.has(id)||m.previous.has(id))continue;if(checked)m.pending.add(id);else m.pending.delete(id);}sync(m,true);safeScroll(()=>render());}
function selectedTemplate(m){
 const chosen=setUnion(m.pending,m.done,m.previous);
 let t=D.template.replace(/<label class="check" data-id="([^"]+)"><input type="checkbox" value="[^"]+">/g,(all,id)=>{
  let old=m.done.has(id)||m.previous.has(id),checked=chosen.has(id);
  return '<label class="check'+(old?' m64-done':'')+'" data-id="'+id+'"><input type="checkbox" value="'+id+'" '+(checked?'checked ':'')+(old?'disabled ':'')+'onchange="MolPathOrder64.toggle(\''+id+'\',this.checked)">';
 }).replace(/<input type="checkbox" data-shortcut="([^"]+)">/g,(all,ids)=>{
  const a=ids.split(','),n=a.filter(id=>chosen.has(id)).length,locked=a.every(id=>m.done.has(id)||m.previous.has(id));
  return '<input type="checkbox" data-shortcut="'+ids+'" '+(n===a.length?'checked ':n>0?'data-partial="true" aria-checked="mixed" ':'')+(locked?'disabled ':'')+'onchange="MolPathOrder64.shortcut(\''+ids+'\',this.checked)">';
 }).replace(/<button type="button" class="i"/g,'<button type="button" class="i" onclick="this.parentElement.classList.toggle(\'m64-infopen\')"');
 if(lang()!=='de'){
  const en=[['1. Histologie, Immunhistochemie und In-situ-Hybridisierung','1. Histology, immunohistochemistry and ISH'],['2. Sequenzierungsanalysen (NGS) / genomweite Methylierung','2. Sequencing (NGS) / genome-wide methylation'],['3. Zielgerichtete molekulare Untersuchungen (PCR / dPCR / Methylierung)','3. Targeted molecular tests (PCR / dPCR / methylation)'],['Entitätsabklärung – diagnostische IHC-Panels (Schnellwahl)','Entity classification – diagnostic IHC panels (quick selection)'],['Histologie / Differenzierung','Histology / differentiation'],['Immunhistochemische Biomarker','IHC biomarkers'],['Spezielle histologische Beurteilung','Special histological assessment'],['Einzelparameter DNA / RNA (gezielte Sequenzierung)','DNA / RNA single targets (targeted sequencing)'],['RNA / weitere Auswertung','RNA / additional analysis'],['DNA-Einzelmarker / PCR','DNA single targets / PCR'],['RNA-Fusionen / Skipping / MRD','RNA fusions / skipping / MRD'],['MSI / Methylierungs-PCR','MSI / methylation PCR'],['Lungen-Panel','Lung panel'],['Mamma-Panel','Breast panel'],['Colon-Panel','Colon panel'],['Leukämie / Lymphom','Leukemia / lymphoma'],['Neuropathologie','Neuropathology'],['ZNS-Methylierungsprofil','CNS methylation classifier'],['HE / Tumorareal markieren','H&E / mark tumor area'],['HER2-Amplifikation','HER2 amplification'],['MET-Amplifikation','MET amplification'],['MLH1-Promotormethylierung (Bisulfit-PCR)','MLH1 promoter methylation (bisulfite PCR)'],['MGMT-Promotormethylierung (Bisulfit-PCR)','MGMT promoter methylation (bisulfite PCR)'],['Gezielte MRD','Targeted MRD'],['Exons','exons'],['synthetisches Lehrpanel','synthetic teaching panel'],['synthetischer Lehrassay','synthetic teaching assay'],['Jedes Panel ist eine Gesamtanforderung. DNA-Panels inkl. CNV-Calling. ⓘ öffnet den Panelumfang. Alle Auswahloptionen können sichtbar bleiben; Analysescopes und Ressourcen werden vor der Fallintegration validiert.','Each panel is one order. DNA panels include CNV calling. ⓘ shows scope.'],['Die Panelwahl setzt die passenden Einzelmarker unten. Überschneidungen werden nur einmal angefordert; MMR bleibt separat.','Quick selection marks the individual stains below. Overlaps count only once; MMR is separate.'],['Kolorektal','Colorectal'],['Lunge','Lung']];
  for(const [a,b] of en)t=t.split(a).join(b);
 }
 return t;
}
function badgeSet(ids){return [...ids].map(id=>'<span class="m64-chip">'+esc(physicalLabel(id))+'</span>').join('');}
function meter(v,max){return '<div class="m64-meter"><span style="width:'+Math.min(100,max?Math.round(v/max*100):0)+'%"></span></div>'}
function bar(m){
 const t=totals(),b=budgetFor(),count=m.pending.size+m.pendingActions.size,prior=m.done.size+m.previous.size;
 return '<div class="m64-bottom"><div><b>'+esc(tr('Material','Material'))+'</b> '+t.sections+'/'+b.sections_max+meter(t.sections,b.sections_max)+'</div><div><b>'+esc(tr('Budgetpunkte','Budget points'))+'</b> '+t.points+'/'+b.points_max+meter(t.points,b.points_max)+'</div><div><b>TAT</b> '+t.tat+'/'+b.tat_goal+' d'+meter(t.tat,b.tat_goal)+'</div><div class="m64-command"><div>'+count+' '+esc(tr('neu · ','new · '))+prior+' '+esc(tr('bereits ausgeführt','already performed'))+'</div><button class="btn secondary" onclick="MolPathOrder64.resetPending()">'+esc(tr('Neue Auswahl löschen','Clear new selection'))+'</button> <button class="btn primary" onclick="MolPathOrder64.release()" '+((m.done.size||m.runs)&&!count?'disabled':'')+'>'+esc(m.runs?tr('Nachforderung freigeben','Release additional order'):tr('Auftrag freigeben','Release order'))+'</button></div></div>';
}
function workPanel(m){
 const blocks=[['coverage','artifact','review','integration','vegf'],['germref','germtest','tumornormal','newmaterial'],['orthogonal','repeat']];
 const heads=[[tr('Befundbewertung','Report review'),tr('Vorhandene Daten prüfen und einordnen.','Review and interpret available data.')],[tr('Weitere Maßnahmen','Further actions'),tr('Empfehlungen und weitere Abklärungen veranlassen.','Arrange further evaluation and recommendations.')],[tr('Zusatzdiagnostik','Additional testing'),tr('Eine tatsächliche Untersuchung oder begründete Wiederholung anfordern.','Order actual testing or a justified repeat.')]];
 return '<section class="m64-work panel box"><h3>'+esc(tr('Befund und weiteres Vorgehen','Report and next steps'))+'</h3><div class="m64-workgrid">'+blocks.map((ids,i)=>'<div><h4>'+esc(heads[i][0])+'</h4><p class="small muted">'+esc(heads[i][1])+'</p>'+ids.map(id=>'<label class="m64-task"><input type="checkbox" '+(m.tasks.has(id)||m.previousTasks.has(id)?'checked disabled ':m.pendingActions.has(id)?'checked ':'')+'onchange="MolPathOrder64.chooseTask(\''+id+'\',this.checked)"><span>'+esc(physicalLabel(id))+'</span></label>').join('')+(i===2?'<button class="btn secondary" onclick="MolPathOrder64.openOrder()">'+esc(tr('Auftragsschein öffnen','Open requisition'))+'</button>':'')+'</div>').join('')+'</div><div class="m64-workbuttons"><button class="btn primary" onclick="MolPathOrder64.applyTasks()">'+esc(tr('Ausgewählte Maßnahmen übernehmen','Apply selected actions'))+'</button> <button class="btn secondary" onclick="MolPathOrder64.toggleWork()">'+esc(tr('Schließen','Close'))+'</button></div></section>';
}
function orderHtml(){
 const m=currentPhase(session());
 sync(m,true);
 const material=(activeCase.story||[]).find(x=>x.id==='material');
 const item=material?.items?.find(x=>/Material|Specimen/i.test(x[0]))?.[1]||tr('Siehe Fallakte','See case file');
 return '<section class="m64 panel section"><div class="m64-head"><div class="eyebrow">MOLPATH · '+esc(tr('MOLEKULARPATHOLOGIE','MOLECULAR PATHOLOGY'))+'</div><h2>'+esc(tr('Begutachtungsauftrag für die histologische und molekulare Diagnostik','Histological and molecular diagnostics requisition'))+'</h2><p>'+esc(tr('Institut für Pathologie · Lehrsimulation','Institute of pathology · teaching simulation'))+'</p></div><div class="m64-fields"><div><small>'+esc(tr('Fallkennung','Case ID'))+'</small><b>'+esc(base())+'</b></div><div><small>'+esc(tr('Material / Anamnese','Specimen / history'))+'</small><b>'+esc(item)+'</b></div></div><div class="m64-round">'+esc(m.phase===2||m.done.size?tr('Nachforderung · bereits ausgeführte Untersuchungen grau','Additional order · completed tests marked gray'):tr('Primärauftrag','Initial requisition'))+'</div><div class="m64-sheet">'+selectedTemplate(m)+'</div><div class="m64-selected"><b>'+esc(tr('Ausgewählt','Selected'))+'</b><div>'+badgeSet(m.pending)+badgeSet(m.pendingActions)+badgeSet(m.done)+'</div></div><div class="m64-op"><button class="btn secondary" onclick="MolPathOrder64.toggleWork()">'+esc(tr('Befund bearbeiten / weitere Maßnahmen','Review report / further actions'))+'</button> <button class="btn secondary" onclick="MolPathOrder64.priorOnly()">'+esc(tr('Vorbefunde auswerten (ohne neue Analytik)','Assess prior findings (no new assay)'))+'</button></div>'+(m.open?workPanel(m):'')+bar(m)+'</section>';
}
function preview(){
 return '<div class="m64-preview panel box"><button class="m64-thumbnail" aria-label="'+esc(tr('Auftragsschein öffnen','Open requisition'))+'" onclick="MolPathOrder64.openOrder()"><b>MOLPATH</b><span></span><i></i><i></i><span></span><i></i><i></i></button><div><h4>'+esc(tr('Diagnostischer Auftragsschein','Diagnostic requisition'))+'</h4><p>'+esc(tr('Untersuchungen wie auf einem Laborauftrag auswählen.','Select tests on a laboratory requisition.'))+'</p><button class="btn primary" onclick="MolPathOrder64.openOrder()">'+esc(tr('Auftragsschein öffnen','Open requisition'))+'</button> <button class="btn secondary" onclick="MolPathOrder64.openWorkFromMaterial()">'+esc(tr('Vorbefunde bearbeiten / weiteres Vorgehen','Review prior findings / next steps'))+'</button></div></div>';
}
function append(html,part){const i=html.lastIndexOf('</section>');return i>=0?html.slice(0,i)+part+html.slice(i):html+part;}
renderContent=function(){
 if(!patient())return oldContent.apply(this,arguments);
 if(inOrder()){const h=orderHtml();return window.MolPathEnglish74?.html(h)??h;}
 const m=own();if(m&&state.step!=='reasoning'&&state.step!=='reasoning_follow')sync(m,false);
 let html=withBudget(()=>oldContent.apply(this,arguments));
 if(typeof html!=='string')return html;
 if(m&&base()==='MET_LB_001'&&['report','mtb','lab'].includes(state.step)){const tissue=state.selected.has('broad_pan_panel')&&m.tasks.has('newmaterial'),fish=m.done.has('metfish')&&tissue;html=html.replace(/<figure\b[^>]*>[\s\S]*?<\/figure>/gi,fig=>(!tissue&&fig.includes('tissue_ngs_met_amplification_001.png'))||(!fish&&(fig.includes('met_cep7_fish_001.png')||fig.includes('met_lb_001/integrated_report_001.png')))?'':fig);}
 if(state.step==='material')html=append(html,preview());
 if(['report','follow_report','mtb'].includes(state.step)&&!state.finalized){
  const button='<div class="m64-reviewbar"><button class="btn primary" onclick="MolPathOrder64.toggleWork()">'+esc(tr('Befund bearbeiten / weiteres Vorgehen','Review report / next steps'))+'</button> <button class="btn secondary" onclick="MolPathOrder64.openOrder()">'+esc(tr('Zusatzdiagnostik anfordern','Order additional tests'))+'</button></div>';
  html=append(html,button+(m?.open?workPanel(m):''));
 }
 return html;
};
gotoStep=function(step){const m=own();if(m&&!['order','follow_order'].includes(step))sync(m,false);return oldGoto.apply(this,arguments);};
missingButton=function(){if(!own())return oldMissing.apply(this,arguments);if(!missingTests().length)return '';return '<div class="followup-panel"><h4>'+esc(tr('Weitere Befundbearbeitung / Nachforderung möglich','Further review / additional testing available'))+'</h4><button class="btn secondary" onclick="MolPathOrder64.openOrder()">'+esc(tr('Auftragsschein öffnen','Open requisition'))+'</button> <button class="btn secondary" onclick="MolPathOrder64.toggleWork()">'+esc(tr('Befund bearbeiten','Review report'))+'</button></div>';};
function release(){
 if(!patient()||!inOrder())return;const m=currentPhase(session());
 if(m.runs&&!m.pending.size&&!m.pendingActions.size)return;
 if(state.finalized)return;
 const prev=new Set(m.done),oldTasks=new Set(m.tasks),add=[...m.pending],addTasks=[...m.pendingActions],oldLog=state.followupLog.length,priorSnapshot=m.primary;
 m.done=setUnion(m.done,m.pending);m.pending.clear();for(const id of m.pendingActions)m.tasks.add(id);m.pendingActions.clear();
 sync(m,true);
 if(!m.primary)m.primary={physical:new Set(m.done),tasks:new Set(m.tasks)};
 if(m.runs&&!state.ovarMP&&(add.length||addTasks.length)){const q=project(add,new Set(addTasks));state.followupLog.push({added:[...q.ids],reason:tr('Manuelle Nachforderung im Auftragsschein','Manual additional order'),tat_penalty_days:4,at:new Date().toISOString()});}
 const before=state.step;
 try{withBudget(()=>oldRun());if(state.step===before){m.pending=new Set(add);m.done=prev;m.tasks=oldTasks;m.pendingActions=new Set(addTasks);m.primary=priorSnapshot;state.followupLog.length=oldLog;sync(m,true);return;}m.runs++;}
 catch(e){m.pending=new Set(add);m.done=prev;m.tasks=oldTasks;m.pendingActions=new Set(addTasks);m.primary=priorSnapshot;state.followupLog.length=oldLog;sync(m,true);throw e;}
}
function currentOrderStep(){return state.ovarMP&&['round2','phase2_lab','phase2_report','final'].includes(state.ovarMP.phase)?'follow_order':'order';}
function openOrder(){const m=session();m.open=false;gotoStep(currentOrderStep());}
function priorOnly(){
 if(!patient()||!inOrder()||state.ovarMP)return;
 const m=session();if(m.pending.size||m.pendingActions.size||m.done.size){toast(tr('Neue Untersuchungen zuerst freigeben oder Auswahl entfernen.','Release new tests or clear the selection first.'));return;}
 if(typeof v15GateSubmitted==='function'&&!v15GateSubmitted()&&!isInstructor()){toast(tr('Bitte zunächst Reasoning-Gate abschließen.','Please finish the reasoning gate first.'));return;}
 sync(m,false);state.primarySelected=state.primarySelected||[...state.selected];state.report=withBudget(()=>buildReport());m.runs++;gotoStep('report');
}
const pendingTasks=new WeakMap();
function chooseTask(id,checked){const m=session();if(!actions[id]||m.tasks.has(id))return;if(m.pendingActions.has(id)&&!checked){m.pendingActions.delete(id);sync(m,inOrder());return;}let p=pendingTasks.get(m);if(!p){p=new Set();pendingTasks.set(m,p);}if(checked)p.add(id);else p.delete(id);}
function applyTasks(){const m=session(),p=pendingTasks.get(m)||new Set();const actual=new Set(['orthogonal','repeat','germtest','tumornormal']);let needsOrder=false;
 for(const x of p){if(x==='newmaterial'&&['MTB_NSCLC_002','MET_LB_001'].includes(base())&&m.runs){for(const id of ['lungcombo','pancombo'])if(m.done.has(id))m.stale.add(id);}if(actual.has(x)){m.pendingActions.add(x);needsOrder=true;}else m.tasks.add(x);}p.clear();m.open=false;sync(m,inOrder());
 if(needsOrder&&!inOrder()){openOrder();return;}
 if(state.report&&!inOrder()&&!state.ovarMP){state.report=withBudget(()=>buildReport());}
 render();
}
function resetPending(){const m=session();m.pending.clear();m.pendingActions.clear();sync(m,true);render();}
function toggleWork(){const m=session();m.open=!m.open;safeScroll(()=>render());}
function openWorkFromMaterial(){const m=session();m.open=true;gotoStep('order');}
window.MolPathOrder64={toggle:toggler,shortcut,release,openOrder,priorOnly,chooseTask,applyTasks,resetPending,toggleWork,openWorkFromMaterial,
 // Read-only QA snapshots of actual physical and semantic selections.
 inspect:()=>{const m=own();return m?{pending:[...m.pending],pendingActions:[...m.pendingActions],done:[...m.done],previous:[...m.previous],tasks:[...m.tasks],aliases:[...state.selected],totals:totals()}:null},
 project:(physical,tasks=[])=>({ids:[...project(physical,tasks).ids],resource:resources(new Set(physical),new Set(tasks))})
};
const oldExport=exportRun;
exportRun=function(){
 const m=own();if(!m)return oldExport.apply(this,arguments);
 const payload={case_id:activeCase.id,case_mode:activeCase.mode,ui_mode:uiMode,ui_mode_label:modeMeta().label,exported_at:new Date().toISOString(),viewed:state.viewed,selected_tests:[...state.selected],primary_selected_tests:state.primarySelected||[...state.selected],followup_log:state.followupLog,report:state.report,mtb:state.mtb,lab:serializeLabState(),research:serializeResearchState(),score:totalScore(),physical_orders:{current:[...m.done].map(id=>({id,label:physicalLabel(id)})),previous_round:[...m.previous].map(id=>({id,label:physicalLabel(id)})),pending:[...m.pending].map(id=>({id,label:physicalLabel(id)})),performed_actions:[...m.tasks].map(id=>({id,label:physicalLabel(id)})),pending_actions:[...m.pendingActions].map(id=>({id,label:physicalLabel(id)}))}};
 const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=activeCase.id+'_dot64_session_export.json';document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);toast(tr('Export erzeugt.','Export created.'));
};
const css=document.createElement('style');css.id='molpath-dot64-order-css';css.textContent=`
.layout:has(.m64){display:block!important}.layout:has(.m64) #scorecard{display:none!important}body.mp21-score-open .layout:has(.m64) #scorecard{display:block!important}.m64{background:#fff!important;color:#172129!important;border:1px solid #aeb9c1!important;padding:20px!important;font:14px/1.35 Arial,Helvetica,sans-serif;max-width:1180px;margin:auto;border-radius:2px!important}.m64 h2{color:#172129}.m64-head{border-bottom:2px solid #344653;padding-bottom:8px}.m64-head h2{margin:4px 0;font-size:23px}.m64-head p{margin:4px 0}.m64 .eyebrow{font-size:11px;letter-spacing:.1em;color:#52606b;font-weight:700}.m64-fields{display:grid;grid-template-columns:1fr 3fr;border:1px solid #aeb9c1;margin-top:12px}.m64-fields>div{padding:7px 10px;border-right:1px solid #aeb9c1}.m64-fields>div:last-child{border:0}.m64-fields small,.m64-fields b{display:block}.m64-fields small{color:#53636e}.m64-round{background:#edf0f1;border-left:3px solid #56748c;padding:6px 9px;margin-top:9px;font-weight:700}.m64 .section{border-bottom:1px solid #77858c;margin:12px 0;padding:0 0 10px!important;background:white;border-radius:0!important;box-shadow:none!important;border-top:0;border-left:0;border-right:0}.m64 .section h2{font-size:16px;margin:0 0 8px;padding:4px 8px;background:#edf0f1;border-bottom:1px solid #8e9ba2}.m64 .columns{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 20px}.m64 .group{border-right:1px solid #d5dadc;padding-right:10px}.m64 .group:last-child{border:0}.m64 h3{font-size:13px;margin:0 0 6px;text-decoration:underline;color:#172129}.m64 .opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 8px}.m64 .opts.one{grid-template-columns:1fr}.m64 .check,.m64 .shortcut{display:flex;align-items:center;gap:6px;min-height:26px;padding:2px 3px;border:1px solid transparent;cursor:pointer;line-height:1.2;color:#172129}.m64 .check:has(input:checked),.m64 .shortcut:has(input:checked){background:#e8f1f5;border-color:#aabfcb}.m64 .check.m64-done,.m64 .shortcut:has(input:disabled){background:#eee;color:#777;border-color:#ddd;cursor:default}.m64 .check input,.m64 .shortcut input,.m64-task input{appearance:none;flex:none;width:15px;height:15px;margin:0;border:1.4px solid #344653;border-radius:0;background:#fff;position:relative;cursor:inherit}.m64 input:checked:after,.m64-task input:checked:after{content:"×";font:bold 20px/12px Arial;position:absolute;inset:0;text-align:center;color:#183851}.m64 input[data-partial=true]:after{content:"–";font:bold 15px/12px Arial;position:absolute;inset:0;text-align:center;color:#183851}.m64 input:disabled{background:#ddd;border-color:#999}.m64 input:focus-visible{outline:2px solid #296d96;outline-offset:3px}.m64 .ngs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border:1px solid #adb8c0}.m64 .panel{border-radius:0;box-shadow:none;background:white;color:#172129;padding:9px 10px 8px;border:0;border-right:1px solid #adb8c0;border-bottom:1px solid #adb8c0}.m64 .panel:nth-child(3n){border-right:0}.m64 .panel:nth-last-child(-n+3){border-bottom:0}.m64 .paneltitle{display:flex;gap:8px;align-items:center;justify-content:space-between}.m64 .paneltitle .check{flex:1;min-width:0}.m64 .panel small{padding-left:22px;font-size:11px;display:block;color:#52606b;margin-top:4px}.m64 .info{position:relative;display:inline-block;flex:none}.m64 .i{border:1px solid #536a7c;border-radius:50%;width:18px;height:18px;background:white;color:#385771;font-size:12px;font-weight:bold;cursor:pointer;padding:0}.m64 .tooltip{display:none;position:absolute;right:0;top:24px;width:min(330px,80vw);padding:11px 13px;background:#233d50;color:white;line-height:1.45;font-size:12px;z-index:20;box-shadow:0 3px 12px #12283b44}.m64 .info:hover .tooltip,.m64 .info:focus-within .tooltip,.m64 .info.m64-infopen .tooltip{display:block}.m64 .singles,.m64 .shortcutWrap{margin:9px 0;padding:8px 10px;border:1px solid #adb8c0}.m64 .singleGrid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px 8px}.m64 .separator{font-size:11px;color:#52606b;border-top:1px solid #c6d0d5;margin-top:8px;padding-top:5px}.m64 .note{font-size:11px;color:#5c6570;margin:6px 0}.m64 .shortcutGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.m64 .shortcut small{display:block;color:#52606b;font-size:11px}.m64 #histo .group:last-child{grid-column:1/-1;border-top:1px solid #c6d0d5;padding-top:7px}.m64 #histo .group:last-child .opts{grid-template-columns:repeat(3,minmax(0,1fr))}.m64 .m64-chip{display:inline-block;margin:3px 4px 0 0;background:#edf2f5;border:1px solid #bacad5;color:#2d4859;padding:3px 6px;font-size:12px}.m64-op{display:flex;gap:7px;flex-wrap:wrap;margin:15px 0}.m64-bottom{position:sticky;bottom:0;background:#263f50;color:white;padding:10px;display:grid;grid-template-columns:1fr 1fr 1fr 2.2fr;gap:12px;border-radius:4px;z-index:12;align-items:center;box-shadow:0 -1px 5px #0001}.m64-meter{height:6px;background:#637687;border-radius:3px;margin-top:4px}.m64-meter span{display:block;background:#d1e8dc;height:100%;border-radius:3px}.m64-command{font-size:12px}.m64-command .btn{font-size:12px;padding:6px 8px;margin-top:4px}.m64-reviewbar{display:flex;gap:8px;flex-wrap:wrap;margin:13px 0}.m64-work{margin:12px 0;border:1px solid #b6c5cf;padding:12px}.m64-workgrid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px}.m64-task{display:flex;align-items:center;gap:8px;margin:9px 0}.m64-workbuttons{margin-top:12px}.m64-preview{display:flex;align-items:center;gap:16px;margin-top:16px}.m64-thumbnail{width:85px;height:105px;background:white;border:1px solid #aeb9c1;padding:8px;color:#36566b;flex:none;box-shadow:0 2px 5px #0002;font-size:9px;cursor:pointer;text-align:left}.m64-thumbnail span{display:block;height:7px;background:#cfd9dd;margin:5px 0}.m64-thumbnail i{display:block;height:3px;background:#a6b0b5;margin:5px 2px;width:75%}@media(max-width:850px){.m64 .columns,.m64 .ngs{grid-template-columns:repeat(2,minmax(0,1fr))}.m64 .singleGrid{grid-template-columns:repeat(3,minmax(0,1fr))}.m64 .panel:nth-child(3n){border-right:1px solid #adb8c0}.m64 .panel:nth-child(2n){border-right:0}.m64 .panel:nth-last-child(-n+3){border-bottom:1px solid #adb8c0}.m64 .panel:nth-last-child(-n+2){border-bottom:0}.m64-bottom{grid-template-columns:1fr 1fr}.m64-workgrid{grid-template-columns:1fr 1fr}}@media(max-width:560px){.m64{padding:10px!important}.m64 .columns,.m64 .ngs,.m64 .shortcutGrid,.m64-workgrid{grid-template-columns:1fr}.m64 .singleGrid{grid-template-columns:repeat(2,minmax(0,1fr))}.m64 .group{border-right:0;border-bottom:1px solid #d5dadc;padding:7px 0}.m64 #histo .group:last-child .opts{grid-template-columns:1fr}.m64 .panel{border-right:0!important;border-bottom:1px solid #adb8c0!important}.m64 .check{min-height:32px}.m64-bottom{position:static}.m64 .m64-fields{grid-template-columns:1fr}.m64-head h2{font-size:19px}}
`;document.head.appendChild(css);
})();
