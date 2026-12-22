/* A6.16 dot41: MTB_NSCLC_004 only. Keep original own-NGS and PD-L1 requirements. */
(function(){
'use strict';
const CASE='MTB_NSCLC_004_v1_3', FOLDER='assets/mtb_nsclc_004/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===CASE;
const P=window.MolPathPresentationA6;
const de=()=> (window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de')==='de';
const W={de:{
 order:'Molekulare Untersuchung zur Therapieplanung (NGS). Externer DNA-NGS-Vorbefund anbei.',
 prior:'Externer DNA-NGS-Vorbefund: KRAS p.G12C sowie pathogene STK11- und KEAP1-Loss-of-function-Alterationen. Im Vorbericht keine klassische EGFR-/ALK-/ROS1-Treiberkonstellation beschrieben; vollständige Fusionsabdeckung daraus nicht ableitbar. Der eigene molekulare Befund ist gemäß Auftrag noch zu erheben.',
 qcPre:'Tumoranteil ausreichend. DNA-QC des externen Vorbefunds ausreichend; eigene DNA-QC und PD-L1-Auswertbarkeit erst nach der jeweiligen eigenen Untersuchung.',
 own:'Im eigenen NGS-Assay bestätigt: KRAS p.G12C sowie pathogene STK11- und KEAP1-Loss-of-function-Alterationen. Die Ko-Alterationen sind adverser biologischer/prognostischer Kontext, kein binärer ICI-Ausschluss.',
 pdl1:'PD-L1 TPS 70 %. Hohe Expression ist klinisch relevant, aber keine individuelle Ansprechgarantie.',
 tmb:'TMB im intermediären Bereich, aus dem dafür geeigneten kombinierten Panel. Kein numerischer Mut/Mb-Wert angegeben; kein alleiniger Therapieausschluss.',
 tmbInvalid:'Keine belastbare TMB-Aussage aus den vorhandenen Daten: Eignung von Panelumfang und Validierung für TMB nicht dokumentiert. Ein kleines KRAS/STK11/KEAP1-Panel genügt nicht.',
 cd8:'Relativ geringes CD8-positives Infiltrat. Biologischer Kontext, kein validierter alleiniger Therapieausschlussmarker.',
 complete:'KRAS p.G12C ist targetrelevant. Sotorasib/Adagrasib kommen gemäß EU-Zulassung bei Progress nach mindestens einer vorausgegangenen Systemtherapie infrage; keine automatische Erstlinie. STK11/KEAP1 sind adverse Kontextmarker, keine absoluten ICI-Ausschlussmarker. PD-L1 TPS 70 % bleibt eigenständig relevant; Erstlinienoptionen im Gesamtprofil und klinischen Kontext bewerten.',
 noOwn:'Der externe Genotyp liegt als Vorinformation vor; die beauftragte eigene NGS-Analyse fehlt. Kein eigener molekularer Bestätigungsbefund.',
 noPdl1:'PD-L1 noch nicht durch eigene IHC bestimmt; keine Aussage zu TPS oder technischer Auswertbarkeit.',
 partial:'Teilbefund: Die eigene NGS-Analyse und PD-L1 müssen zur vollständigen Einordnung beide vorliegen.',
 summary:'Eigenen KRAS/STK11/KEAP1-Befund und PD-L1 separat erheben und die Ebenen therapeutischer, prognostischer/assoziativer und explorativer Evidenz integrieren. Keine einzelne Ko-Mutation als absoluten Therapieausschluss werten.',
 gate:'Wenn die nachgeforderte PD-L1-IHC eine hohe Expression zeigt: Wie ist der Befund zu integrieren?',
 wrong:'Eine hohe PD-L1-Expression garantiert eine sehr gute ICI-Antwort.',
 material:'Die Anforderung überschreitet die neun verfügbaren Schnitte. Kein vollständiger Lauf aus diesem Material ableitbar; Auftrag korrigieren oder weiteres Material klären.',
 timing:'Das kombinierte Pan-Panel hat regulär neun Arbeitstage TAT und überschreitet damit das klinische MTB-Zeitfenster von einer Woche. Zwischenbefund und definitive Einordnung nach Ergebnis planen.',
 qc:'QC-Vorinformation',ownQc:'Eigene DNA-QC: auswertbar.',pdl1Qc:'Eigene PD-L1-IHC: technisch auswertbar.', turn:'Evidenzebenen und Befund',documents:'Klinische Unterlagen',tmbLabel:'TMB',
 tme:'TMB / CD8-IHC als optionalen Kontext einordnen, nicht als zwingende Entscheidungsmarker.'
},en:{
 order:'Molecular testing for treatment planning (NGS). External DNA-NGS report enclosed.',
 prior:'External DNA-NGS report: KRAS p.G12C and pathogenic STK11 and KEAP1 loss-of-function alterations. No classical EGFR/ALK/ROS1 driver constellation described in the prior report; comprehensive fusion coverage cannot be inferred. Own molecular report has yet to be obtained as ordered.',
 qcPre:'Tumor content adequate. External DNA QC adequate; own DNA QC and PD-L1 evaluability require their respective tests.',
 own:'Confirmed in the own NGS assay: KRAS p.G12C and pathogenic STK11 and KEAP1 loss-of-function alterations. Co-alterations are adverse biological/prognostic context, not a binary exclusion of ICI.',
 pdl1:'PD-L1 TPS 70%. High expression is clinically relevant but does not guarantee individual response.',
 tmb:'Intermediate TMB from the appropriate combined panel. No numerical mut/Mb value given; not a stand-alone therapy exclusion.',
 tmbInvalid:'No reliable TMB conclusion: suitable panel breadth and validation for TMB are not documented. A small KRAS/STK11/KEAP1 panel is not sufficient.',
 cd8:'Relatively sparse CD8-positive infiltrate. Biological context, not a validated stand-alone marker excluding therapy.',
 complete:'KRAS p.G12C is target-relevant. Under EU indications, sotorasib/adagrasib are options after progression on at least one prior systemic therapy, not automatic first-line treatment. STK11/KEAP1 are adverse context markers, not absolute ICI exclusions. PD-L1 TPS 70% remains independently relevant; assess first-line options in the full profile and clinical context.',
 noOwn:'External genotype is available as prior information; the ordered own NGS analysis is missing. No own molecular confirmation.',
 noPdl1:'PD-L1 has not been measured by own IHC; TPS and technical evaluability cannot be reported.',
 partial:'Partial report: both own NGS analysis and PD-L1 are required for integrated interpretation.',
 summary:'Obtain own KRAS/STK11/KEAP1 and PD-L1 results separately and integrate therapeutic, prognostic/associative, and exploratory evidence. Do not treat any single co-mutation as an absolute therapy exclusion.',
 gate:'If the requested PD-L1 IHC shows high expression, how should this finding be integrated?',
 wrong:'High PD-L1 expression guarantees a very good ICI response.',
 material:'The order exceeds nine available sections. A complete run cannot be inferred; revise the order or clarify additional material.',
 timing:'The combined pan-panel has a routine turnaround of nine working days, beyond the clinical one-week MTB window. Plan an interim report and definitive review once results are available.',
 qc:'Preliminary QC',ownQc:'Own DNA QC: evaluable.',pdl1Qc:'Own PD-L1 IHC: technically evaluable.',turn:'Evidence levels and findings',documents:'Clinical documents',tmbLabel:'TMB',
 tme:'Interpret TMB / CD8 IHC as optional context, not required decision markers.'
}};
const words=()=>W[de()?'de':'en'];
const NGS=['kras_stk11_keap1','dna_lung_panel','broad_pan_panel'];
const sec=(c,id)=>c.result_sections?.find(s=>s.test_any?.includes(id));
P.register(CASE,(c,d,lang)=>{
 const w=W[lang==='de'?'de':'en'];
 const intake=c.story.find(s=>s.id==='intake'),histo=c.story.find(s=>s.id==='histo');
 if(intake?.items?.[2])intake.items[2][1]=w.order;
 if(histo?.items?.[3])histo.items[3][1]=w.prior;
 for(const [id,key] of [['kras_stk11_keap1','own'],['pdl1','pdl1'],['tmb_ngs','tmbInvalid'],['immune_context_ihc','cd8']])if(sec(c,id))sec(c,id).result=w[key];
 if(c.always_findings?.[0])c.always_findings[0]=[w.qc,w.qcPre];
 c.complete_interpretation=w.complete;c.partial_interpretation=w.partial;c.optimal_summary=w.summary;
 if(d){
  const q=d.reasoning_gate_upgrade?.find(x=>x.id==='ns4_pdl1');if(q){q.prompt=w.gate;const opt=q.options?.find(x=>x.id==='absolute');if(opt)opt.label=w.wrong;}
  if(d.pre_results?.[0])d.pre_results[0].content=w.prior;
  if(d.expected_path?.[0])d.expected_path[0]=lang==='de'?'Beauftragte eigene NGS-Analyse durchführen; KRAS p.G12C als eigenen targetrelevanten Genotyp im passenden Therapiekontext benennen.':'Perform the ordered own NGS assay; identify KRAS p.G12C as a target-relevant genotype in the appropriate treatment context.';
 }
});
P.refresh(CASE);
const evidence=new WeakMap();const data=()=>state.report&&evidence.get(state.report);
const build=buildReport;
buildReport=function(){
 if(!active())return build.apply(this,arguments);
 const original=activeCase,selected=new Set(state.selected),w=words();let r;let view;
 try{activeCase=view=P.case(CASE)||original;r=build.apply(this,arguments);}finally{activeCase=original;}
 const feasible=r.totals.sections<=9;
 const own=feasible&&NGS.some(x=>selected.has(x)),pdl1=feasible&&selected.has('pdl1'),cd8=feasible&&selected.has('immune_context_ihc'),tmb=feasible&&selected.has('broad_pan_panel');
 if(!feasible){r.kind='partial';r.findings=[[w.qc,w.qcPre]];r.interpretation=[w.material,w.partial];r.warnings.push(['warn',w.material]);}
 else{
  const tmbLabel=sec(view,'tmb_ngs')?.label||w.tmbLabel;
  if(tmb){const row=r.findings.find(f=>f[0]===tmbLabel);if(row)row[1]=w.tmb;else r.findings.push([tmbLabel,w.tmb]);}
  if(own)r.findings.push([de()?'Eigene DNA-QC':'Own DNA QC',w.ownQc]);if(pdl1)r.findings.push([de()?'Eigene PD-L1-QC':'Own PD-L1 QC',w.pdl1Qc]);
  if(own&&pdl1){r.interpretation=[w.complete];}
  else{r.interpretation=[w.partial];if(!own)r.interpretation.push(w.noOwn);if(!pdl1)r.interpretation.push(w.noPdl1);}
  if(cd8||tmb)r.interpretation.push(w.tme);
  if(tmb)r.interpretation.push(w.timing);
 }
 evidence.set(r,{own,pdl1,cd8,tmb,feasible});return r;
};
// Only the actual report's results can be displayed as clinical facts.
function resultText(){const e=data(),w=words();if(!e)return '<p>'+esc(w.partial)+'</p>';if(!e.feasible)return '<p>'+esc(w.material)+'</p>';let out=[];if(e.own&&e.pdl1)out.push(w.complete);else{out.push(e.own?w.own:w.noOwn,e.pdl1?w.pdl1:w.noPdl1);}if(e.tmb)out.push(w.tmb,w.timing);if(e.cd8)out.push(w.cd8);return out.map(x=>'<p>'+esc(x)+'</p>').join('');}
const twist=v17TwistBlock;v17TwistBlock=function(){if(!active())return twist.apply(this,arguments);return state.report&&state.finalized?'<div class="v17-twist"><h4>'+esc(words().turn)+'</h4>'+resultText()+'</div>':'';};
const debrief=v17DebriefBlock;v17DebriefBlock=function(){if(!active())return debrief.apply(this,arguments);if(state.step==='report'||!state.finalized)return '';return '<div class="v17-debrief"><h3>Deep-Dive Debrief</h3>'+resultText()+'<p>'+esc(words().summary)+'</p></div>';};
const exportTwist=v18TwistHtml;v18TwistHtml=function(){if(!active())return exportTwist.apply(this,arguments);return state.report?'<h2>'+esc(words().turn)+'</h2>'+resultText():'';};
const optimal=optimalSummaryText;optimalSummaryText=function(){return active()?words().summary:optimal.apply(this,arguments);};
const captions={'01_order':['Anforderungsschein','Referral form'],'02_ct':['CT und klinischer Kontext','CT and clinical context'],'03_external_ngs':['Externer NGS-Vorbefund','External NGS report'],'04_histo':['HE / TTF-1 / p40','H&E / TTF-1 / p40'],'05_material':['Materialprüfung','Specimen assessment'],'06_own_ngs':['Eigener DNA-NGS-Befund','Own DNA-NGS result'],'07_pdl1':['PD-L1-IHC','PD-L1 IHC'],'08_tmb':['TMB-Zusatzbefund','TMB supplementary finding'],'09_cd8':['CD8-Immun-Kontext-IHC','CD8 immunohistochemistry'],'10_lis':['Integrierter MTB-Befund','Integrated MTB report']};
const prelim={intake:['01_order'],history:['02_ct','03_external_ngs'],histo:['04_histo'],material:['05_material']};
function figures(keys){if(!keys.length)return '';const lang=de()?0:1;return '<aside class="nsclc41-evidence"><h4>'+esc(words().documents)+'</h4><div class="nsclc41-grid">'+keys.map(k=>{const title=captions[k][lang],url=FOLDER+k+'.webp';return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+url+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+url+'" alt="'+esc(title)+'"></a></figure>';}).join('')+'</div></aside>';}
const content=renderContent;renderContent=function(){let html=content.apply(this,arguments);if(!active()||typeof html!=='string')return html;let keys=[...(prelim[state.step]||[])];const e=data();if(state.step==='report'&&e?.feasible){if(e.own)keys.push('06_own_ngs');if(e.pdl1)keys.push('07_pdl1');if(e.tmb)keys.push('08_tmb');if(e.cd8)keys.push('09_cd8');}if(state.step==='mtb'&&state.finalized&&state.report?.kind==='complete'&&e?.own&&e.pdl1)keys.push('10_lis');const correction=(state.step==='report'&&e&&!e.feasible)?'<div class="warnbox"><p>'+esc(words().material)+'</p><button class="btn primary" onclick="gotoStep(\'order\')">'+(de()?'Auftrag korrigieren':'Revise order')+'</button></div>':'';const more=figures(keys)+correction;if(!more)return html;const end=html.lastIndexOf('</section>');return end>=0?html.slice(0,end)+more+html.slice(end):html+more;};
const css=document.createElement('style');css.id='nsclc41-evidence-css';css.textContent='.nsclc41-evidence{margin:18px 0 4px;border-top:1px solid #d5e0e9;padding-top:10px}.nsclc41-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:14px}.nsclc41-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}.nsclc41-grid figcaption{font-weight:750;padding:9px 11px;background:white}.nsclc41-grid a{display:block}.nsclc41-grid img{display:block;width:100%;height:auto;object-fit:contain}.nsclc41-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}';document.head.appendChild(css);
})();
