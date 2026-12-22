/* A6.16 dot61: MET_PCR_001 only. Validated targeted NPM1 MRD and diagnostic NGS boundary. */
(function(){
'use strict';
const CASE='MET_PCR_001_v1_3',FOLDER='assets/met_pcr_001/',P=window.MolPathPresentationA6;
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===CASE;
const de=()=>(window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de')==='de';
const W={de:{
title:'NPM1-MRD nach Konsolidierung: Sensitivität und Methodenwahl',
order:'NPM1-MRD im Knochenmark.',
opening:'52-jährige Patientin mit NPM1-mutierter AML nach Konsolidierung. Morphologische Remission und diagnostisches myeloisches NGS ohne pathogenen Call oberhalb seiner Berichtsgrenzen. Welches Verfahren beantwortet die MRD-Frage?',
prior:'NPM1-Mutation bei AML-Erstdiagnose dokumentiert. Knochenmark nach Konsolidierung morphologisch in Remission (<5 % Blasten laut Vorbefund). Diagnostisches myeloisches NGS ohne pathogene Variante oberhalb der validierten Berichtsgrenzen.',
qc:'Knochenmark mit ausreichender Nukleinsäurequalität. Patientenbezogener NPM1-Zielmarker bei Erstdiagnose bekannt; konkrete Variante, Input und numerische LoD nicht dokumentiert.',
mrd:'Eigene validierte zielgerichtete NPM1-MRD-Untersuchung am Knochenmark: NPM1-Marker reproduzierbar niedrig positiv. Keine konkrete NPM1-/Referenzgen-Ratio, Cq, LoD oder serielle Dynamik dokumentiert.',
extra:'Kein neuer diagnostischer oder molekularer MRD-Negativbefund für diese Zusatzuntersuchung im Lehrfall dokumentiert. Das generische PAN-Panel ist nicht als myeloisches MRD-Panel ausgewiesen.',
complete:'Messbare molekulare Resterkrankung trotz morphologischer Remission und negativem diagnostischem NGS. Die zielgerichtete validierte Methode ist für die bekannte NPM1-Mutation und die niedrigere Krankheitslast geeigneter.',
partial:'Die molekulare MRD-Frage bleibt offen. Morphologische Remission und fehlende Varianten oberhalb der diagnostischen NGS-Reporting-Grenzen schließen MRD nicht aus. Validierte zielgerichtete NPM1-MRD-Untersuchung ergänzen.',
limit:'Diagnostische Panelbreite und MRD-Sensitivität unterscheiden; spezialisierte validierte MRD-NGS-Ansätze können geeignet sein. Nach ELN-DAVID MRD-Kategorie und klinische Konsequenz anhand Assay, Zeitpunkt, quantitativer Höhe und Dynamik einordnen. Ohne Ratio und Verlauf keine formale MRD-LL-Kategorie, kein molekulares Rezidiv und keine automatische Transplantationsindikation ableiten.',
resource:'Simulierte Materialreserve überschritten; Auftrag korrigieren, keine neue Analytik freigeben. Vorbefunde bleiben gültig.',
summary:'Bekannten NPM1-Marker mit geeigneter validierter hochsensitiver RT-qPCR oder dPCR verfolgen. Diagnostisches NGS negativ nicht mit MRD-negativ gleichsetzen. Quantitative und zeitliche Befundgrenzen bei der klinischen Bewertung berücksichtigen.',
turn:'Analytische Sensitivität und MRD',documents:'Klinische Unterlagen',
mrdInfo:'Mutationsspezifische validierte NPM1-MRD-Methode (RT-qPCR oder geeignete dPCR) für den bekannten Zielmarker.',
panInfo:'Generisches DNA/RNA-PAN-Panel inkl. TMB/MSI; kein Nachweis einer myeloischen MRD-Validierung. Kein Ersatz für zielgerichtete NPM1-MRD.',
recommended:'Fallbezogen empfohlen',low:'Niedrige Priorität',optional:'Optional / Kontext',
priorLabel:'Diagnose, Morphologie und NGS (Vorbefunde)',mrdLabel:'Eigene zielgerichtete NPM1-MRD',extraLabel:'Zusatzdiagnostik'
},en:{
title:'NPM1 MRD after consolidation: sensitivity and method choice',
order:'NPM1 MRD in bone marrow.',
opening:'52-year-old patient with NPM1-mutant AML after consolidation. Morphological remission and diagnostic myeloid NGS without a pathogenic call above reporting limits. Which method answers the MRD question?',
prior:'NPM1 mutation documented at AML diagnosis. Bone marrow after consolidation in morphological remission (<5% blasts per prior report). Diagnostic myeloid NGS without pathogenic variants above validated reporting limits.',
qc:'Bone marrow with adequate nucleic acid quality. Patient-specific NPM1 target known at diagnosis; specific variant, input and numerical LoD not documented.',
mrd:'Own validated targeted NPM1 MRD assay on bone marrow: NPM1 marker reproducibly low positive. No specific NPM1/reference gene ratio, Cq, LoD or serial dynamics documented.',
extra:'No new diagnostic or molecular MRD-negative finding for this additional assay is documented in the teaching case. The generic PAN panel is not documented as a myeloid MRD panel.',
complete:'Measurable molecular residual disease despite morphological remission and negative diagnostic NGS. The validated targeted method is more suitable for the known NPM1 mutation and lower disease burden.',
partial:'The molecular MRD question remains open. Morphological remission and absence of variants above diagnostic NGS reporting limits do not exclude MRD. Add validated targeted NPM1 MRD testing.',
limit:'Distinguish diagnostic panel breadth from MRD sensitivity; specialized validated MRD NGS can be appropriate. Per ELN-DAVID assess MRD category and clinical implications based on assay, time point, quantitative level and dynamics. Without ratio and serial course, no formal MRD-LL classification, molecular relapse or automatic transplant indication.',
resource:'Simulated tissue reserve exceeded; revise order, no new analytical release. Prior findings remain valid.',
summary:'Follow the known NPM1 marker using suitable validated highly sensitive RT-qPCR or dPCR. Do not equate negative diagnostic NGS with negative MRD. Consider quantitative and temporal limitations in clinical assessment.',
turn:'Analytical sensitivity and MRD',documents:'Clinical documents',
mrdInfo:'Mutation-specific validated NPM1 MRD method (RT-qPCR or suitable dPCR) for the known marker.',
panInfo:'Generic DNA/RNA PAN panel including TMB/MSI; myeloid MRD validation not documented. No substitute for targeted NPM1 MRD.',
recommended:'Case-specific recommendation',low:'Low priority',optional:'Optional / context',
priorLabel:'Diagnosis, morphology and NGS (prior)',mrdLabel:'Own targeted NPM1 MRD',extraLabel:'Additional diagnostic tests'
}};
const words=()=>W[de()?'de':'en'];



P.register(CASE,(c,d,lang)=>{const w=W[lang==='de'?'de':'en'];c.title=w.title;c.short=w.title;if(c.v15)c.v15.title=w.title;
const i=c.story.find(s=>s.id==='intake');if(i?.items?.[2])i.items[2][1]=w.order;
if(c.result_sections?.[0])c.result_sections[0].result=w.mrd;if(c.result_sections?.[1]){c.result_sections[1].label=w.extraLabel;c.result_sections[1].result=w.extra;}
if(c.always_findings?.[0])c.always_findings[0][1]=w.prior;
c.complete_interpretation=w.complete+' '+w.limit;c.partial_interpretation=w.partial;c.optimal_summary=w.summary;
if(d){d.title=w.turn;d.opening_scene=w.opening;d.case_briefing=w.opening;if(d.twist){d.twist.title=w.turn;d.twist.content=w.summary;}if(d.instructor_notes)d.instructor_notes.model_answer=w.summary+' '+w.limit;
const g=d.reasoning_gate_upgrade?.find(g=>g.id==='twist');if(g)g.prompt=lang==='de'?'Angenommen, die NPM1-MRD-Methode ist reproduzierbar niedrig positiv. Wie lautet die Kernaussage?':'Suppose the NPM1 MRD assay is reproducibly low positive. What is the conclusion?';if(Array.isArray(d.report_additions)&&d.report_additions.length)d.report_additions[0]=w.summary;
}
});P.refresh(CASE);
const evidence=new WeakMap(),data=()=>state.report&&evidence.get(state.report);
function observe(){const sel=new Set(state.selected),ok=totals().sections<=10,mrd=ok&&sel.has('mrd_dpcr'),extra=ok&&[...sel].some(x=>x!=='mrd_dpcr'&&x!=='he_review');return{ok,mrd,extra,complete:mrd};}
const missing=missingTests;missingTests=function(){if(!active())return missing.apply(this,arguments);return observe().mrd?[]:['mrd_dpcr'];};
const stat=methodStatus;methodStatus=function(id){if(!active())return stat.apply(this,arguments);const w=words();if(id==='mrd_dpcr')return{kind:'recommended',label:w.recommended};if(id==='he_review')return{kind:'optional',label:w.optional};return{kind:'low_value',label:w.low};};
const rule=v15RuleRec;v15RuleRec=function(){const r=rule.apply(this,arguments);if((arguments[0]||activeCase)?.id!==CASE)return r;return {...r,recommended:['mrd_dpcr'],reflex_or_conditional:[],low_value_examples:[...new Set([...(r.low_value_examples||[]),'broad_pan_panel'])]};};
const score=patientScore;patientScore=function(){if(!active()||observe().ok)return score.apply(this,arguments);const c=activeCase;try{activeCase={...c,required_groups:c.required_groups.map(g=>({...g,tests:[]}))};return score.apply(this,arguments);}finally{activeCase=c;}};
const build=buildReport;buildReport=function(){if(!active())return build.apply(this,arguments);const original=activeCase,w=words(),e=observe();let r;try{activeCase=P.case(CASE)||original;r=build.apply(this,arguments);}finally{activeCase=original;}
r.kind=e.complete?'complete':'partial';r.findings=[[w.priorLabel,w.prior],['QC',w.qc]];if(e.mrd)r.findings.push([w.mrdLabel,w.mrd]);if(e.extra)r.findings.push([w.extraLabel,w.extra]);
r.interpretation=[e.mrd?w.complete:w.partial,w.limit];if(!e.ok)r.interpretation.push(w.resource);evidence.set(r,e);return r;};
const mb=missingButton;missingButton=function(){if(active()&&data()&&!data().ok)return '';return mb.apply(this,arguments);};
function resultText(){const r=state.report,w=words();return(r?r.interpretation:[w.partial]).map(x=>'<p>'+esc(x)+'</p>').join('');}
const twist=v17TwistBlock;v17TwistBlock=function(){if(!active())return twist.apply(this,arguments);return state.report&&state.finalized?'<div class="v17-twist"><h4>'+esc(words().turn)+'</h4>'+resultText()+'</div>':'';};
const debrief=v17DebriefBlock;v17DebriefBlock=function(){if(!active())return debrief.apply(this,arguments);if(state.step==='report'||!state.finalized)return '';return '<div class="v17-debrief"><h3>Deep-Dive Debrief</h3>'+resultText()+'<p>'+esc(words().summary)+'</p></div>';};
const exportTwist=v18TwistHtml;v18TwistHtml=function(){if(!active())return exportTwist.apply(this,arguments);return state.report?'<h2>'+esc(words().turn)+'</h2>'+resultText():'';};
const optimal=optimalSummaryText;optimalSummaryText=function(){return active()?words().summary:optimal.apply(this,arguments);};
const caps={'01_order':['MRD-Anforderung','MRD referral'],'02_npm1_prior':['NPM1-Erstdiagnosebefund','NPM1 diagnostic prior'],'03_marrow':['Knochenmarkausstrich','Bone marrow smear'],'04_ngs_prior':['Diagnostischer NGS-Vorbefund','Diagnostic NGS prior'],'05_material':['Material- und Zielmarkerprüfung','Specimen and target assessment'],'06_pcr':['Qualitative PCR-Signalansicht','Qualitative PCR signal'],'07_mrd':['Molekularer MRD-Befund','Molecular MRD result'],'08_mtb':['Abschließende hämatologische Stellungnahme','Final hematology consultation']},prelim={intake:['01_order'],history:['02_npm1_prior','04_ngs_prior'],histo:['03_marrow'],material:['05_material']};
function figures(keys){if(!keys.length)return '';const lang=de()?0:1;return '<aside class="pcr61-evidence"><h4>'+esc(words().documents)+'</h4><div class="pcr61-grid">'+keys.map(k=>{const title=caps[k][lang],url=FOLDER+k+'.webp';return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+url+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+url+'" alt="'+esc(title)+'"></a></figure>';}).join('')+'</div></aside>';}
const content=renderContent;renderContent=function(){let html=content.apply(this,arguments);if(!active()||typeof html!=='string')return html;const w=words(),e=data();if(state.step==='order'){for(const[id,info]of[['mrd_dpcr',w.mrdInfo],['broad_pan_panel',w.panInfo]]){const start=html.indexOf("toggleTest('"+id+"')");if(start<0)continue;const end=html.indexOf('</label>',start);if(end<0)continue;const part=html.slice(start,end).replace(/(<div class="small muted(?: method-info)?">)[\s\S]*?(<\/div>)/,'$1'+esc(info)+'$2');html=html.slice(0,start)+part+html.slice(end);}}
let keys=[...(prelim[state.step]||[])];if(state.step==='report'&&e?.mrd)keys.push('06_pcr','07_mrd');if(state.step==='mtb'&&state.finalized&&e?.complete)keys.push('08_mtb');
const correction=state.step==='report'&&e&&!e.ok?'<div class="warnbox"><p>'+esc(w.resource)+'</p><button class="btn primary" onclick="gotoStep(\'order\')">'+(de()?'Auftrag korrigieren':'Revise order')+'</button></div>':'';const more=figures(keys)+correction;if(!more)return html;const end=html.lastIndexOf('</section>');return end>=0?html.slice(0,end)+more+html.slice(end):html+more;};
const css=document.createElement('style');css.id='pcr61-evidence-css';css.textContent='.pcr61-evidence{margin:18px 0 4px;border-top:1px solid #d5e0e9;padding-top:10px}.pcr61-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:14px}.pcr61-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}.pcr61-grid figcaption{font-weight:750;padding:9px 11px;background:white}.pcr61-grid a{display:block}.pcr61-grid img{display:block;width:100%;height:auto;object-fit:contain}.pcr61-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}';document.head.appendChild(css);
})();

