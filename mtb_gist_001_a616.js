/* A6.16 dot43: MTB_GIST_001 only. Actual tissue limit and assay-bound evidence. */
(function(){
'use strict';
const CASE='MTB_GIST_001_v1_3', FOLDER='assets/mtb_gist_001/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===CASE;
const P=window.MolPathPresentationA6;
const de=()=> (window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de')==='de';
const W={de:{
 order:'KIT/PDGFRA zur Therapieplanung.',title:'GIST ist nicht gleich Imatinib: Genotyp vor TKI-Auswahl',
 objective:'Therapierelevante Sensitivitäts- und Resistenzkonstellationen nach tatsächlichem Genotyp erkennen.',
 qc:'Hoher Tumoranteil, DNA-Qualität gut; gezielte KIT/PDGFRA-Analyse technisch möglich. Endgültige Auswertbarkeit erst nach durchgeführter Untersuchung.',
 result:'PDGFRA Exon 18 p.D842V nachgewiesen. Keine aktivierende KIT-Variante in den untersuchten Regionen nachweisbar.',
 complete:'Metastasierter GIST mit PDGFRA p.D842V, primäre Imatinib-Resistenz. Avapritinib ist in der EU für erwachsene Patienten mit inoperablem oder metastasiertem GIST und PDGFRA-D842V-Mutation zugelassen und hier eine genotypspezifische Erstlinienoption. DOG1/CD117 stützen die Diagnose, belegen aber keine Imatinib-Sensitivität.',
 partial:'Teilbefund: GIST-Diagnose morphologisch/IHC-basiert gesichert, prädiktiver KIT/PDGFRA-Genotyp noch nicht geklärt. Keine genotypspezifische Therapiezuordnung ohne molekularen Befund.',
 material:'Die Anforderung überschreitet die sechs tatsächlich verfügbaren Schnitte. Das Pan-Panel benötigt allein acht Schnitte. Keine vollständige Analytik aus diesem Material ableitbar; fokussierte Untersuchung wählen oder weiteres Material klären.',
 limitNote:'Tatsächlich verfügbar: 6 Schnitte. Der didaktische Budgetwert ersetzt die konkrete Materialprüfung nicht.',
 geno:'Den tatsächlich nachgewiesenen Genotyp explizit benennen; andernfalls Status offenlassen',
 summary:'KIT/PDGFRA gezielt vor TKI-Start bestimmen. Diagnosemarker sind keine Sensitivitätsmarker. Therapieoption nach konkretem Genotyp einordnen; bei KIT/PDGFRA-Wildtyp weitere molekulare Subklassifikation als mögliche Folgefrage.',
 wt:'Keine aktivierende KIT-Variante in den untersuchten Regionen; KIT/PDGFRA-Wildtyp ist eine andere, hypothetische Konstellation.',
 turn:'Genotyp und TKI-Auswahl',documents:'Klinische Unterlagen',qcLabel:'Material-QC',
 instructor:'Gezielte KIT/PDGFRA-Analyse vor TKI-Start. Musterlösung bei durchgeführtem Assay: PDGFRA Exon 18 p.D842V; keine aktivierende KIT-Variante in den untersuchten Regionen. Primäre Imatinib-Resistenz; Avapritinib als genotypspezifisch zugelassene Erstlinienoption bewerten.'
},en:{
 order:'KIT/PDGFRA testing for treatment planning.',title:'GIST is not synonymous with imatinib: genotype before TKI selection',
 objective:'Recognize clinically relevant sensitivity and resistance according to the actual genotype.',
 qc:'High tumor content and good DNA quality; targeted KIT/PDGFRA testing technically feasible. Final evaluability requires an actual assay.',
 result:'PDGFRA exon 18 p.D842V detected. No activating KIT variant detected within assayed regions.',
 complete:'Metastatic GIST with PDGFRA p.D842V, primary imatinib resistance. Avapritinib is EU-authorized for adult patients with unresectable or metastatic PDGFRA D842V-mutant GIST and is a genotype-specific first-line option here. DOG1/CD117 support diagnosis, not imatinib sensitivity.',
 partial:'Partial report: GIST established by morphology and IHC; predictive KIT/PDGFRA genotype unresolved. Do not assign genotype-specific therapy without molecular evidence.',
 material:'The order exceeds the six actually available sections. The pan-panel alone requires eight. A complete run cannot be inferred; revise the order or clarify additional material.',
 limitNote:'Actually available: 6 sections. The educational budget does not replace the concrete material assessment.',
 geno:'Name the actually detected genotype explicitly; otherwise leave the status unresolved',
 summary:'Obtain focused KIT/PDGFRA testing before TKI treatment. Diagnostic markers do not establish sensitivity. Determine the therapy option by genotype; further molecular subclassification is a possible follow-up if KIT/PDGFRA wild type.',
 wt:'No activating KIT variant detected within assayed regions; KIT/PDGFRA wild type is a different hypothetical constellation.',
 turn:'Genotype and TKI selection',documents:'Clinical documents',qcLabel:'Material QC',
 instructor:'Targeted KIT/PDGFRA before TKI treatment. Model result if the assay was performed: PDGFRA exon 18 p.D842V; no activating KIT variant in assayed regions. Primary imatinib resistance; consider avapritinib as the genotype-specific authorized first-line option.'
}};
const words=()=>W[de()?'de':'en'];
P.register(CASE,(c,d,lang)=>{
 const w=W[lang==='de'?'de':'en'];
 const intake=c.story.find(s=>s.id==='intake');if(intake?.items?.[2])intake.items[2][1]=w.order;
 if(c.result_sections?.[0])c.result_sections[0].result=w.result;
 if(c.always_findings?.[0])c.always_findings[0]=[w.qcLabel,w.qc];
 c.complete_interpretation=w.complete;c.partial_interpretation=w.partial;c.optimal_summary=w.summary;c.deep_dive_title=w.title;
 const check=c.mtb_checks?.find(x=>x[0]==='genotype');if(check)check[1]=w.geno;
 if(d){d.title=w.title;if(d.learning_objectives?.[2])d.learning_objectives[2]=w.objective;
   if(d.twist){d.twist.title=w.turn;d.twist.content=lang==='de'?'Bei durchführbarer gezielter Analyse ergibt sich der genotypspezifische Befund.':'Feasible targeted analysis provides a genotype-specific finding.';}
   const opt=d.result_packages?.find(x=>x.id==='optimal');if(opt)opt.result=w.result;
   const broad=d.result_packages?.find(x=>x.id==='broad');if(broad)broad.result=w.material;
   if(d.instructor_notes)d.instructor_notes.model_answer=w.instructor;
   if(d.report_additions?.pattern)d.report_additions.pattern=lang==='de'?'IHC-Diagnose → Genotyp → TKI-Auswahl':'IHC diagnosis → genotype → TKI selection';
 }
});P.refresh(CASE);
const evidence=new WeakMap();const data=()=>state.report&&evidence.get(state.report);
const build=buildReport;
buildReport=function(){
 if(!active())return build.apply(this,arguments);
 const original=activeCase,selected=new Set(state.selected),w=words();let r;
 try{activeCase=P.case(CASE)||original;r=build.apply(this,arguments);}finally{activeCase=original;}
 const feasible=r.totals.sections<=6;
 const genotype=feasible&&selected.has('kit_pdgfra');
 if(!feasible){r.kind='partial';r.findings=[[w.qcLabel,w.qc]];r.interpretation=[w.material,w.partial];r.warnings.push(['warn',w.material]);}
 else if(genotype){r.interpretation=[w.complete];}
 else{r.kind='partial';r.interpretation=[w.partial];}
 evidence.set(r,{genotype,feasible});return r;
};
// A blocked assay is not a completed core diagnostic step. Preserve the existing
// generic clinical score-cap mechanism, but report the unfulfilled group for this case.
const miss=missingTests;
missingTests=function(){if(active()&&totals().sections>6)return ['kit_pdgfra'];return miss.apply(this,arguments);};
const missingUi=missingButton;
missingButton=function(){if(active()&&data()&&!data().feasible)return '';return missingUi.apply(this,arguments);};
function resultText(){const e=data(),w=words();return '<p>'+esc(e?.genotype?w.complete:w.partial)+'</p>'+(e&&!e.feasible?'<p>'+esc(w.material)+'</p>':'');}
const twist=v17TwistBlock;v17TwistBlock=function(){if(!active())return twist.apply(this,arguments);return state.report&&state.finalized?'<div class="v17-twist"><h4>'+esc(words().turn)+'</h4>'+resultText()+'</div>':'';};
const debrief=v17DebriefBlock;v17DebriefBlock=function(){if(!active())return debrief.apply(this,arguments);if(state.step==='report'||!state.finalized)return '';return '<div class="v17-debrief"><h3>Deep-Dive Debrief</h3>'+resultText()+'<p>'+esc(words().summary)+'</p></div>';};
const exportTwist=v18TwistHtml;v18TwistHtml=function(){if(!active())return exportTwist.apply(this,arguments);return state.report?'<h2>'+esc(words().turn)+'</h2>'+resultText():'';};
const optimal=optimalSummaryText;optimalSummaryText=function(){return active()?words().summary:optimal.apply(this,arguments);};
const captions={'01_order':['Anforderungsschein','Referral form'],'02_history':['Klinischer Verlauf','Clinical history'],'03_ct':['CT-Staging','CT staging'],'04_histo':['HE / DOG1 / CD117','H&E / DOG1 / CD117'],'05_material':['Materialprüfung','Specimen assessment'],'06_variant':['KIT/PDGFRA-Mutationsbefund','KIT/PDGFRA result'],'07_mtb':['Integrierter MTB-Befund','Integrated MTB report']};
const prelim={intake:['01_order'],history:['02_history','03_ct'],histo:['04_histo'],material:['05_material']};
function figures(keys){if(!keys.length)return '';const lang=de()?0:1;return '<aside class="gist43-evidence"><h4>'+esc(words().documents)+'</h4><div class="gist43-grid">'+keys.map(k=>{const title=captions[k][lang],url=FOLDER+k+'.webp';return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+url+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+url+'" alt="'+esc(title)+'"></a></figure>';}).join('')+'</div></aside>';}
const content=renderContent;renderContent=function(){let html=content.apply(this,arguments);if(!active()||typeof html!=='string')return html;let keys=[...(prelim[state.step]||[])];const e=data();if(state.step==='report'&&e?.genotype)keys.push('06_variant');if(state.step==='mtb'&&state.finalized&&state.report?.kind==='complete'&&e?.genotype)keys.push('07_mtb');const orderNote=state.step==='order'?'<div class="'+(totals().sections>6?'warn':'info')+'box">'+esc(words().limitNote)+'</div>':'';const correction=(state.step==='report'&&e&&!e.feasible)?'<div class="warnbox"><p>'+esc(words().material)+'</p><button class="btn primary" onclick="gotoStep(\'order\')">'+(de()?'Auftrag korrigieren':'Revise order')+'</button></div>':'';const more=orderNote+figures(keys)+correction;if(!more)return html;const end=html.lastIndexOf('</section>');return end>=0?html.slice(0,end)+more+html.slice(end):html+more;};
const css=document.createElement('style');css.id='gist43-evidence-css';css.textContent='.gist43-evidence{margin:18px 0 4px;border-top:1px solid #d5e0e9;padding-top:10px}.gist43-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:14px}.gist43-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}.gist43-grid figcaption{font-weight:750;padding:9px 11px;background:white}.gist43-grid a{display:block}.gist43-grid img{display:block;width:100%;height:auto;object-fit:contain}.gist43-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}';document.head.appendChild(css);
})();
