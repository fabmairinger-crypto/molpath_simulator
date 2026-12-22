/* A6.16 dot58: MTB_GBM_ANGIO_001 only. Independent clinical follow-up, no wet-lab test needed. */
(function(){
'use strict';
const CASE='MTB_GBM_ANGIO_001_v1_3',FOLDER='assets/mtb_gbm_angio_001/',P=window.MolPathPresentationA6;
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===CASE;
const de=()=>(window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de')==='de';
const W={de:{
title:'Rezidiv-Glioblastom: Anti-VEGF und radiologische Verlaufsbeurteilung',
order:'Bevacizumab? Einschätzung des Therapieeffekts.',
opening:'62-jähriger Patient mit symptomatischem Rezidiv eines IDH-Wildtyp-Glioblastoms nach Operation, Radiochemotherapie und Temozolomid. Bevacizumab wird angesichts ausgeprägten Ödems und steigenden Steroidbedarfs als individuelles Off-Label-Szenario diskutiert. Wie soll der Therapieeffekt beurteilt werden?',
prior:'Vor Behandlung: IDH-Wildtyp-Glioblastom mit Nekrosen und mikrovaskulärer Proliferation im Archiv-Resektat. Erstes relevantes Rezidiv, kräftiges Enhancement und ausgeprägtes vasogenes Ödem, Hemiparese, Kopfschmerz, steigender Dexamethasonbedarf.',
qc:'Archiviertes Resektat verfügbar; keine neue Biopsie allein zur VEGF-/VHL/HIF-Testung erforderlich.',
follow:'Klinischer Verlauf nach zwei Wochen individuell erfolgter Bevacizumab-Gabe: Enhancement und Ödem deutlich reduziert, klinische Besserung, geringerer Steroidbedarf. Infiltrationsverdächtige FLAIR-Signalalteration persistiert. Keine numerischen Volumina oder Steroiddosis dokumentiert.',
complete:'Für die klinisch-radiologische Verlaufsbeurteilung ist keine zusätzliche Wet-Lab-Untersuchung erforderlich.',
partial:'Zusätzliche Wet-Lab-Tests wurden angefordert, obwohl sie diese Verlaufsfrage nicht valide beantworten. Kein neuer molekularer oder IHC-Befund für diese Untersuchungen im Lehrfall dokumentiert; der klinische Verlauf ist davon unabhängig.',
mechanism:'VEGF-A-Neutralisierung kann Gefäßpermeabilität und Ödem rasch reduzieren. Das klinische Benefit ist real; die starke Enhancement-Abnahme kann den tatsächlichen zytoreduktiven Effekt überschätzen (Pseudoresponse).',
ras:'FLAIR ist ebenfalls kein reiner Tumorzellmarker; Ödem und andere Einflüsse bleiben relevant. Nach RANO 2.0 bei antiangiogener Therapie nicht kontrastmittelaufnehmende Komponente, Klinik, Steroidbedarf und seriellen Verlauf mitbewerten. Keine proportionale Zellreduktion oder formale Response-Kategorie ohne entsprechende Messungen ableiten.',
clinical:'Bevacizumab ist für Glioblastome in der EU nicht zugelassen; hier individuelles, bereits erfolgtes Off-Label-Szenario, keine allgemeine Therapieempfehlung oder Aussage über Überlebensvorteil.',
summary:'Klinischen symptomatischen Benefit und veränderte Gefäßpermeabilität würdigen. Enhancement nicht als Zellzahl interpretieren; FLAIR, Klinik, Steroidbedarf und Zeitverlauf nach RANO 2.0 bei Antiangiogenese berücksichtigen. Keine entitätsfremde VHL/HIF- oder VEGF-Testpflicht.',
turn:'Klinische Besserung und Pseudoresponse',documents:'Klinische Unterlagen',
low:'Nicht erforderlich / niedriger Wert',invalid:'Entitätsfremd / irreführend',optional:'Optional – Interpretation',
lowInfo:'Kein sinnvoller neuer Tumorassay für die klinisch-radiologische Verlaufsfrage.',
contextInfo:'Rein interpretative VEGF-/Response-Einordnung, kein Assay und kein neuer Tumorbefund.',
vhlInfo:'RCC-spezifischer VHL/HIF-Kontext hat keinen validierten Selektionsnutzen im Glioblastom.',
priorLabel:'Diagnose und Baseline (Vorbefund)',qcLabel:'Material',followLabel:'Klinischer Verlauf nach zwei Wochen',orderLabel:'Zusatzanforderung',noOrder:'Keine zusätzlichen Untersuchungen angefordert.',contextOrder:'Mechanistische Response-Einordnung ohne Wet-Lab-Test gewählt.',otherOrder:'Zusätzliche Wet-Lab-Tests angefordert; kein neues Ergebnis dokumentiert.',
confirm:'Vorgehen bestätigen',review:'Zwei Wochen später: klinischer Verlauf',reviewBody:'Im Lehrfall wurde Bevacizumab individuell off-label gegeben. Die klinischen und radiologischen Verlaufsbefunde liegen nun vor. Diese sind keine Resultate eines neuen Laborassays.',reportTitle:'Klinisch-radiologische Befundbewertung',toReport:'Verlauf beurteilen',correct:'Auftrag korrigieren'
},en:{
title:'Recurrent glioblastoma: anti-VEGF and radiological follow-up',
order:'Bevacizumab? Assessment of treatment effect.',
opening:'62-year-old patient with symptomatic recurrence of IDH-wildtype glioblastoma after surgery, radiochemotherapy and temozolomide. Bevacizumab is being discussed as an individual off-label scenario because of marked edema and rising steroid requirement. How should the treatment effect be assessed?',
prior:'Pretreatment: IDH-wildtype glioblastoma with necrosis and microvascular proliferation in archived resection. First relevant recurrence, marked enhancement and vasogenic edema, hemiparesis, headache and increasing dexamethasone requirement.',
qc:'Archived resection available; no new biopsy solely for VEGF/VHL/HIF testing needed.',
follow:'Clinical follow-up after two weeks of individually administered bevacizumab: enhancement and edema markedly reduced, clinical improvement, lower steroid requirement. FLAIR signal suspicious for infiltrative disease persists. No numeric volume or steroid dose documented.',
complete:'No additional wet-lab assay is required for clinical-radiological follow-up assessment.',
partial:'Additional wet-lab assays were ordered although they cannot validly answer this follow-up question. No new molecular or IHC findings for these assays are documented in the teaching case; clinical follow-up is independent.',
mechanism:'VEGF-A neutralization can rapidly reduce vascular permeability and edema. Clinical benefit is real; marked enhancement reduction can overestimate the cytoreductive effect (pseudoresponse).',
ras:'FLAIR is not a pure tumor-cell marker either; edema and other influences remain relevant. Per RANO 2.0, assess nonenhancing disease, clinical status, steroid need and serial course when evaluating antiangiogenic therapy. No proportional cell reduction or formal response category without corresponding measurements.',
clinical:'Bevacizumab is not authorized for glioblastoma in the EU; this is an individual, already performed off-label scenario, not a general treatment recommendation or survival-benefit claim.',
summary:'Recognize clinical symptomatic benefit and altered vascular permeability. Do not equate enhancement with cell count; consider FLAIR, clinical status, steroid need and temporal course per RANO 2.0 for antiangiogenic treatment. No irrelevant VHL/HIF or VEGF testing requirement.',
turn:'Clinical benefit and pseudoresponse',documents:'Clinical documents',
low:'Not required / low value',invalid:'Wrong entity / misleading',optional:'Optional – interpretation',
lowInfo:'No useful new tumor assay for the clinical-radiological follow-up question.',
contextInfo:'Purely interpretive VEGF/response assessment, not an assay or new tumor result.',
vhlInfo:'RCC-specific VHL/HIF context has no validated selection utility in glioblastoma.',
priorLabel:'Diagnosis and baseline (prior)',qcLabel:'Specimen',followLabel:'Clinical follow-up at two weeks',orderLabel:'Additional order',noOrder:'No additional assays requested.',contextOrder:'Mechanistic response interpretation selected without wet-lab testing.',otherOrder:'Additional wet-lab assays requested; no new result documented.',
confirm:'Confirm approach',review:'Two weeks later: clinical follow-up',reviewBody:'In the teaching case bevacizumab was individually given off-label. Clinical and radiological follow-up findings are now available. These are not results of a new laboratory assay.',reportTitle:'Clinical-radiological assessment',toReport:'Assess follow-up',correct:'Revise order'
}};
const words=()=>W[de()?'de':'en'];
P.register(CASE,(c,d,lang)=>{const w=W[lang==='de'?'de':'en'];c.title=w.title;c.short=w.title;if(c.v15)c.v15.title=w.title;const intake=c.story.find(s=>s.id==='intake');if(intake?.items?.[2])intake.items[2][1]=w.order;if(intake?.items?.[1])intake.items[1][1]=w.opening;c.complete_interpretation=w.complete+' '+w.mechanism+' '+w.ras+' '+w.clinical;c.partial_interpretation=w.partial;c.optimal_summary=w.summary;
if(c.result_sections?.[0])c.result_sections[0].result=w.summary;
if(d){d.opening_scene=w.opening;d.case_briefing=w.opening;if(d.twist){d.twist.title=w.turn;d.twist.content=w.mechanism+' '+w.clinical;}if(d.instructor_notes)d.instructor_notes.model_answer=w.summary+' '+w.ras+' '+w.clinical;const g=d.reasoning_gate_upgrade?.find(g=>g.id==='effect');if(g)g.prompt=lang==='de'?'Angenommen, nach Anti-VEGF nimmt Enhancement rasch ab. Was kann das erklären?':'Suppose enhancement decreases rapidly after anti-VEGF. What could explain it?';const cc=d.context_cards?.[1];if(cc)cc.content=lang==='de'?'Ödem und Steroidbedarf können unter Anti-VEGF sinken.':'Edema and steroid requirement can decrease with anti-VEGF.';}
});P.refresh(CASE);
const evidence=new WeakMap(),data=()=>state.report&&evidence.get(state.report);
function observe(){const sel=new Set(state.selected),context=sel.has('vegf_context'),clean=[...sel].every(x=>x==='vegf_context');return {clean,context};}
const missing=missingTests;missingTests=function(){return active()?[]:missing.apply(this,arguments);};
const stat=methodStatus;methodStatus=function(id){if(!active())return stat.apply(this,arguments);const w=words();if(id==='vegf_context')return{kind:'optional',label:w.optional};if(id==='vhl_hif_panel')return{kind:'invalid',label:w.invalid};return{kind:'low_value',label:w.low};};
const rule=v15RuleRec;v15RuleRec=function(){const r=rule.apply(this,arguments);if((arguments[0]||activeCase)?.id!==CASE)return r;return {...r,recommended:[],reflex_or_conditional:['vegf_context'],low_value_examples:[...new Set([...(r.low_value_examples||[]),...((arguments[0]||activeCase).allowed_tests||[]).filter(x=>x!=='vegf_context')])]};};
const score=patientScore;patientScore=function(){if(!active())return score.apply(this,arguments);const c=activeCase,oldHas=has,e=observe(),ID='__gbm58_no_extra_wetlab__';try{activeCase={...c,required_groups:[{id:'avoid_unnecessary_orders',tests:[ID]}]};has=function(id){return id===ID?e.clean:oldHas.apply(this,arguments);};return score.apply(this,arguments);}finally{has=oldHas;activeCase=c;}};
const build=buildReport;buildReport=function(){if(!active())return build.apply(this,arguments);const original=activeCase,w=words(),e=observe();let r;try{activeCase=P.case(CASE)||original;r=build.apply(this,arguments);}finally{activeCase=original;}
r.kind=e.clean?'complete':'partial';r.findings=[[w.priorLabel,w.prior],[w.qcLabel,w.qc],[w.followLabel,w.follow],[w.orderLabel,e.clean?(e.context?w.contextOrder:w.noOrder):w.otherOrder]];r.interpretation=[e.clean?w.complete:w.partial,w.mechanism,w.ras,w.clinical];evidence.set(r,e);return r;};
const mb=missingButton;missingButton=function(){if(active())return '';return mb.apply(this,arguments);};
function resultText(){const r=state.report,w=words();return(r?r.interpretation:[w.partial]).map(x=>'<p>'+esc(x)+'</p>').join('');}
const twist=v17TwistBlock;v17TwistBlock=function(){if(!active())return twist.apply(this,arguments);return state.report&&state.finalized?'<div class="v17-twist"><h4>'+esc(words().turn)+'</h4>'+resultText()+'</div>':'';};
const debrief=v17DebriefBlock;v17DebriefBlock=function(){if(!active())return debrief.apply(this,arguments);if(state.step==='report'||!state.finalized)return '';return '<div class="v17-debrief"><h3>Deep-Dive Debrief</h3>'+resultText()+'<p>'+esc(words().summary)+'</p></div>';};
const exportTwist=v18TwistHtml;v18TwistHtml=function(){if(!active())return exportTwist.apply(this,arguments);return state.report?'<h2>'+esc(words().turn)+'</h2>'+resultText():'';};
const optimal=optimalSummaryText;optimalSummaryText=function(){return active()?words().summary:optimal.apply(this,arguments);};
const caps={'01_order':['MTB-Konsilanfrage','MTB referral'],'02_mri_baseline':['MRT vor Bevacizumab','MRI baseline'],'03_he':['HE Glioblastom','Glioblastoma H&E'],'04_prior':['Archivierter neuropathologischer Befund','Archived neuropathology report'],'05_material':['Materialübersicht','Specimen inventory'],'06_mri_follow':['MRT-Verlauf nach zwei Wochen','MRI follow-up at two weeks'],'07_clinical':['Klinischer Verlauf und Steroidbedarf','Clinical follow-up and steroid requirement'],'08_mtb':['Abschließende MTB-Stellungnahme','Final MTB consultation']},prelim={intake:['01_order'],history:['02_mri_baseline'],histo:['03_he','04_prior'],material:['05_material']};
function figures(keys){if(!keys.length)return '';const lang=de()?0:1;return '<aside class="gbm58-evidence"><h4>'+esc(words().documents)+'</h4><div class="gbm58-grid">'+keys.map(k=>{const title=caps[k][lang],url=FOLDER+k+'.webp';return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+url+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+url+'" alt="'+esc(title)+'"></a></figure>';}).join('')+'</div></aside>';}
const content=renderContent;renderContent=function(){let html=content.apply(this,arguments);if(!active()||typeof html!=='string')return html;const w=words(),e=data();
if(state.step==='order'){html=html.replace(/(onclick="runLab\(\)"[^>]*>)[^<]*(<\/button>)/,'$1'+esc(w.confirm)+'$2');if(typeof showDidacticHints==='function'&&showDidacticHints()){html=html.replace(/(<div class="small muted method-info">)[\s\S]*?(<\/div>)/g,'$1'+esc(w.lowInfo)+'$2');for(const[id,info]of[['vegf_context',w.contextInfo],['vhl_hif_panel',w.vhlInfo]]){const start=html.indexOf("toggleTest('"+id+"')");if(start<0)continue;const end=html.indexOf('</label>',start);if(end<0)continue;const part=html.slice(start,end).replace(/(<div class="small muted(?: method-info)?">)[\s\S]*?(<\/div>)/,'$1'+esc(info)+'$2');html=html.slice(0,start)+part+html.slice(end);}}}
if(state.step==='lab'&&e){return '<section class="panel section"><div class="section-title"><h3>'+esc(w.review)+'</h3><button class="btn primary" onclick="gotoStep(\'report\')">'+esc(w.toReport)+'</button></div><p>'+esc(w.reviewBody)+'</p>'+figures(['06_mri_follow','07_clinical'])+'</section>';}
if(state.step==='report'&&e?.clean)html=html.replace(/<h3>Vollständiger Befund<\/h3>|<h3>Complete report<\/h3>/gi,'<h3>'+esc(w.reportTitle)+'</h3>');
let keys=[...(prelim[state.step]||[])];if(state.step==='report'&&e)keys.push('06_mri_follow','07_clinical');if(state.step==='mtb'&&state.finalized&&e?.clean)keys.push('08_mtb');
const correction=state.step==='report'&&e&&!e.clean?'<div class="warnbox"><p>'+esc(w.partial)+'</p><button class="btn primary" onclick="gotoStep(\'order\')">'+esc(w.correct)+'</button></div>':'';
const more=figures(keys)+correction;if(!more)return html;const end=html.lastIndexOf('</section>');return end>=0?html.slice(0,end)+more+html.slice(end):html+more;};
const css=document.createElement('style');css.id='gbm58-evidence-css';css.textContent='.gbm58-evidence{margin:18px 0 4px;border-top:1px solid #d5e0e9;padding-top:10px}.gbm58-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:14px}.gbm58-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}.gbm58-grid figcaption{font-weight:750;padding:9px 11px;background:white}.gbm58-grid a{display:block}.gbm58-grid img{display:block;width:100%;height:auto;object-fit:contain}.gbm58-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}';document.head.appendChild(css);
})();

