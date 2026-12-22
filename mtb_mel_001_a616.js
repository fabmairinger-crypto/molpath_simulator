/* A6.16 dot42: MTB_MEL_001 only; clinical +48h event independent of lab result. */
(function(){
'use strict';
const CASE='MTB_MEL_001_v1_3', FOLDER='assets/mtb_mel_001/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===CASE;
const P=window.MolPathPresentationA6;
const de=()=> (window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de')==='de';
const W={de:{
 title:'Melanom: BRAF V600 und Immuntherapie-Sequenz → BRAF/MEK-Inhibition vs. Immuncheckpoint-Strategie',core:'BRAF/MEK-Inhibition vs. Immuncheckpoint-Strategie',
 order:'BRAF-V600-Status zur Therapieplanung, dringlich.',
 qc:'Tumoranteil und DNA-Qualität gut; eine rasche BRAF-Analyse ist technisch möglich. Ergebnis erst nach durchgeführtem Assay.',
 braf:'BRAF p.V600E nachweisbar. Damit ist eine BRAF/MEK-basierte Therapieoption grundsätzlich vorhanden. Der Genotyp allein bestimmt die Therapiesequenz nicht.',
 io:'Immunhistologischer Kontext ohne eindeutigen Ausschlussbefund im Lehrfall; keine quantitativen Einzelwerte dokumentiert. Kein allgemeiner Sequenzschalter. Für Nivolumab/Relatlimab gilt in der EU eine Tumorzell-PD-L1-Expression < 1 %; ohne konkreten Wert ist keine Aussage zur Eignung für dieses Regime möglich.',
 tmb:'TMB erhöht (qualitativer Lehrfallbefund aus geeignetem kombinierten Panel). Kein numerischer Mut/Mb-Wert angegeben; kein Sequenzschalter.',
 tmbInvalid:'Keine belastbare TMB-Aussage aus den vorhandenen Daten: Ein gezielter BRAF-Test genügt nicht; hierfür sind geeignete validierte NGS-Daten erforderlich.',
 complete:'BRAF p.V600E nachgewiesen; BRAF/MEK-Inhibition grundsätzlich möglich. Initial bei klinischer Stabilität und Immuntherapiefähigkeit spricht randomisierte Sequenzevidenz für Immuntherapie-first bei geeigneten Patienten. Bei symptomatischer Hirnmetastase mit Steroidbedarf dringliche interdisziplinäre Neubewertung inklusive lokaler Therapieoptionen und rascher systemischer Krankheitskontrolle; BRAF/MEK kann an Gewicht gewinnen. Keine automatische Sequenzvorgabe.',
 partial:'Teilbefund: BRAF-V600-Status nicht geklärt. Zusätzliche IO-Kontextmarker ersetzen diese Klärung nicht. Dringliche klinische Neubewertung und BRAF-Schnelltest veranlassen, ohne ein positives Ergebnis vorwegzunehmen.',
 summary:'BRAF V600 rasch klären; Therapiesequenz anhand von Evidenz, aktueller klinischer Dynamik, ZNS-Situation, Steroidbedarf und Immuntherapiefähigkeit interdisziplinär entscheiden. Lokale Therapieoptionen bei symptomatischer Hirnmetastase mitbeurteilen. Genotyp oder einzelne IO-Marker sind keine automatischen Sequenzschalter.',
 gate:'Angenommen, die noch ausstehende BRAF-Testung bestätigt eine V600-Mutation und der Patient bleibt stabil: Welche Aussage ist am besten?',
 material:'Die Anforderung überschreitet die zehn verfügbaren Schnitte. Kein vollständiger Lauf aus diesem Material ableitbar; Auftrag korrigieren oder weiteres Material klären.',
 updateTitle:'48 Stunden später – klinisches Update',
 update:'Noch vor Therapiebeginn Kopfschmerzen und diskrete Hemiparese. MRT: neu diagnostizierte symptomatische Hirnmetastase. Dexamethason begonnen; Dosis nicht dokumentiert. Dringliche interdisziplinäre Neubewertung, insbesondere lokale Therapieoptionen und rasche Krankheitskontrolle. Dieses Ereignis tritt unabhängig vom molekularen Testlauf ein.',
 pending:'Zum Zeitpunkt +48 h liegt bei ausschließlich angefordertem Pan-Panel der BRAF-Befund regulär noch nicht vor (9 Arbeitstage). Eine dringliche gezielte BRAF-Klärung muss erwogen werden.',
 rapid:'Eine gezielte BRAF-Testung hat regulär 2 Arbeitstage TAT. Bei Beginn am Freitag ist ein Ergebnis exakt nach 48 Stunden ohne gesicherte Notfallorganisation nicht garantiert.',
 late:'BRAF-Befund aus Pan-Panel nach Abschluss des regulär 9 Arbeitstage dauernden Laufs; er stand bei +48 h noch aus. Die neurologische Akutsituation darf nicht auf den Panelbefund warten.',
 noBraf:'Bei +48 h ist BRAF nicht geklärt; keine BRAF/MEK-Option als nachgewiesen behaupten.',
 qcLabel:'Material-QC',tmbLabel:'TMB',documents:'Klinische Unterlagen',turn:'Klinischer Wendepunkt und Befund'
},en:{
 title:'Melanoma: BRAF V600 and immunotherapy sequencing → BRAF/MEK inhibition vs immune checkpoint strategy',core:'BRAF/MEK inhibition vs immune checkpoint strategy',
 order:'BRAF V600 status for treatment planning, urgent.',
 qc:'Tumor content and DNA quality good; rapid BRAF testing is technically feasible. A result requires an actual assay.',
 braf:'BRAF p.V600E detected. A BRAF/MEK treatment option is available in principle. Genotype alone does not determine the sequence.',
 io:'Immunohistological context without a definitive exclusion finding in this teaching case; no quantitative individual values documented. Not a general sequencing switch. In the EU, nivolumab/relatlimab requires tumor-cell PD-L1 expression <1%; without a measured value eligibility cannot be determined.',
 tmb:'Elevated TMB (qualitative teaching-case result from an appropriate combined panel). No numerical mut/Mb value given; not a sequencing switch.',
 tmbInvalid:'No reliable TMB conclusion: targeted BRAF testing is insufficient; suitable validated NGS data are required.',
 complete:'BRAF p.V600E detected; BRAF/MEK inhibition is available in principle. Initially, in clinically stable immunotherapy-eligible patients, randomized sequencing evidence favors immunotherapy first. Symptomatic brain metastasis requiring steroids warrants urgent multidisciplinary reassessment including local treatment options and rapid systemic disease control; BRAF/MEK may gain weight. No automatic sequence.',
 partial:'Partial report: BRAF V600 status unresolved. Additional immune-context markers do not replace testing. Urgent clinical reassessment and rapid BRAF testing without assuming a positive result.',
 summary:'Resolve BRAF V600 rapidly; choose the sequence according to evidence, current clinical dynamics, CNS status, steroid need and immunotherapy eligibility. Consider local treatment options for symptomatic brain metastasis. Genotype or individual immune markers do not dictate sequence automatically.',
 gate:'Assuming the pending BRAF assay confirms a V600 mutation and the patient remains stable, which statement is best?',
 material:'The order exceeds ten available sections. A complete run cannot be inferred; revise the order or clarify additional material.',
 updateTitle:'48 hours later – clinical update',
 update:'Before treatment begins, headache and mild hemiparesis. MRI: newly diagnosed symptomatic brain metastasis. Dexamethasone started; dose not documented. Urgent multidisciplinary reassessment including local treatment options and rapid disease control. This occurs independently of the molecular testing pathway.',
 pending:'At +48 h, the BRAF result from a pan-panel alone remains pending under routine turnaround (9 working days). Urgent targeted BRAF testing should be considered.',
 rapid:'Targeted BRAF testing has routine turnaround of 2 working days. Starting on Friday does not guarantee a result after exactly 48 hours without confirmed urgent service.',
 late:'BRAF result from pan-panel after completion of the routine 9-working-day run; unavailable at +48 h. The neurological emergency must not wait for this panel result.',
 noBraf:'At +48 h, BRAF is unresolved; do not claim a confirmed BRAF/MEK option.',
 qcLabel:'Material QC',tmbLabel:'TMB',documents:'Clinical documents',turn:'Clinical turning point and findings'
}};
const words=()=>W[de()?'de':'en'];const BRAF=['braf_melanoma','braf_pcr','broad_pan_panel'],IO=['melanoma_io_context','pdl1','immune_context_ihc'];
const sec=(c,id)=>c.result_sections?.find(s=>s.test_any?.includes(id));
P.register(CASE,(c,d,lang)=>{
 const w=W[lang==='de'?'de':'en'];
 c.title=w.title;c.core_decision=w.core;if(c.v15){c.v15.title=w.title;c.v15.core_decision=w.core;}const meta=P.meta(CASE);if(meta){meta.title=w.title;meta.core_decision=w.core;}
 const intake=c.story.find(s=>s.id==='intake');if(intake?.items?.[2])intake.items[2][1]=w.order;
 for(const [id,key] of [['braf_pcr','braf'],['pdl1','io'],['tmb_ngs','tmbInvalid']])if(sec(c,id))sec(c,id).result=w[key];
 if(c.always_findings?.[0])c.always_findings[0]=[w.qcLabel,w.qc];c.complete_interpretation=w.complete;c.partial_interpretation=w.partial;c.optimal_summary=w.summary;
 if(d){const q=d.reasoning_gate_upgrade?.find(x=>x.id==='mel_stable');if(q)q.prompt=w.gate;
 if(d.twist){d.twist.title=w.updateTitle;d.twist.content=w.update;}
 }
});P.refresh(CASE);
const evidence=new WeakMap();const data=()=>state.report&&evidence.get(state.report);
const build=buildReport;
buildReport=function(){
 if(!active())return build.apply(this,arguments);
 const original=activeCase,selected=new Set(state.selected),w=words();let r,view;
 try{activeCase=view=P.case(CASE)||original;r=build.apply(this,arguments);}finally{activeCase=original;}
 const feasible=r.totals.sections<=10;
 const braf=feasible&&BRAF.some(x=>selected.has(x)),rapid=feasible&&(selected.has('braf_pcr')||selected.has('braf_melanoma')),pan=feasible&&selected.has('broad_pan_panel'),io=feasible&&IO.some(x=>selected.has(x)),tmb=pan;
 if(!feasible){r.kind='partial';r.findings=[[w.qcLabel,w.qc]];r.interpretation=[w.material,w.partial];r.warnings.push(['warn',w.material]);}
 else{
  const tmbLabel=sec(view,'tmb_ngs')?.label||w.tmbLabel;
  if(tmb){const row=r.findings.find(f=>f[0]===tmbLabel);if(row)row[1]=w.tmb;else r.findings.push([tmbLabel,w.tmb]);}
  r.interpretation=[braf?w.complete:w.partial];
  if(pan&&!rapid)r.interpretation.push(w.late);else if(rapid)r.interpretation.push(w.rapid);
 }
 evidence.set(r,{braf,rapid,pan,io,tmb,feasible});return r;
};
function clinical(){const e=data(),w=words();return '<div class="v17-twist"><h4>'+esc(w.updateTitle)+'</h4><p>'+esc(w.update)+'</p><p>'+esc(e?.pan&&!e.rapid?w.pending:e?.rapid?w.rapid:w.noBraf)+'</p></div>';}
function resultText(){const e=data(),w=words();return clinical()+'<p>'+esc(e?.braf?w.complete:w.partial)+'</p>'+(e?.pan&&!e.rapid?'<p>'+esc(w.late)+'</p>':'');}
const twist=v17TwistBlock;v17TwistBlock=function(){if(!active())return twist.apply(this,arguments);return state.report&&state.finalized?resultText():'';};
const debrief=v17DebriefBlock;v17DebriefBlock=function(){if(!active())return debrief.apply(this,arguments);if(state.step==='report'||!state.finalized)return '';return '<div class="v17-debrief"><h3>Deep-Dive Debrief</h3>'+resultText()+'<p>'+esc(words().summary)+'</p></div>';};
const exportTwist=v18TwistHtml;v18TwistHtml=function(){if(!active())return exportTwist.apply(this,arguments);return state.report?'<h2>'+esc(words().turn)+'</h2>'+resultText():'';};
const optimal=optimalSummaryText;optimalSummaryText=function(){return active()?words().summary:optimal.apply(this,arguments);};
const captions={'01_order':['Anforderungsschein','Referral form'],'02_ct':['Initiales CT-Staging','Initial CT staging'],'03_histo':['HE / SOX10 / S100 / Melan-A','H&E / SOX10 / S100 / Melan-A'],'04_material':['Materialprüfung','Specimen assessment'],'05_braf':['BRAF-V600-Befund','BRAF V600 result'],'06_io_context':['Optionaler Immun-Kontextbefund','Optional immune context'],'07_tmb':['TMB-Zusatzbefund','TMB supplementary finding'],'08_mri_update':['Klinischer Verlauf +48 h / MRT','Clinical update +48h / MRI'],'09_mtb':['Integrierter MTB-Befund','Integrated MTB report']};
const prelim={intake:['01_order'],history:['02_ct'],histo:['03_histo'],material:['04_material']};
function figures(keys){if(!keys.length)return '';const lang=de()?0:1;return '<aside class="mel42-evidence"><h4>'+esc(words().documents)+'</h4><div class="mel42-grid">'+keys.map(k=>{const title=captions[k][lang],url=FOLDER+k+'.webp';return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+url+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+url+'" alt="'+esc(title)+'"></a></figure>';}).join('')+'</div></aside>';}
const content=renderContent;renderContent=function(){let html=content.apply(this,arguments);if(!active()||typeof html!=='string')return html;const step=state.step,e=data();let keys=[...(prelim[step]||[])];let extra='';
 // The separate clinical timeline becomes visible during the simulated lab interval.
 // It is repeated in the MTB before finalization, even after incomplete/no BRAF testing.
 if(state.report&&(step==='lab'||step==='mtb')){keys.push('08_mri_update');if(!state.finalized||step==='lab')extra=clinical();}
 if(step==='report'&&e?.feasible){if(e.braf)keys.push('05_braf');if(e.io)keys.push('06_io_context');if(e.tmb)keys.push('07_tmb');}
 if(step==='mtb'&&state.finalized&&state.report?.kind==='complete'&&e?.braf)keys.push('09_mtb');
 const correction=(step==='report'&&e&&!e.feasible)?'<div class="warnbox"><p>'+esc(words().material)+'</p><button class="btn primary" onclick="gotoStep(\'order\')">'+(de()?'Auftrag korrigieren':'Revise order')+'</button></div>':'';
 const more=extra+figures(keys)+correction;if(!more)return html;const end=html.lastIndexOf('</section>');return end>=0?html.slice(0,end)+more+html.slice(end):html+more;};
const css=document.createElement('style');css.id='mel42-evidence-css';css.textContent='.mel42-evidence{margin:18px 0 4px;border-top:1px solid #d5e0e9;padding-top:10px}.mel42-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:14px}.mel42-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}.mel42-grid figcaption{font-weight:750;padding:9px 11px;background:white}.mel42-grid a{display:block}.mel42-grid img{display:block;width:100%;height:auto;object-fit:contain}.mel42-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}';document.head.appendChild(css);
})();
