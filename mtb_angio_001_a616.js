/* A6.16 dot56: MTB_ANGIO_001 only. Anti-VEGF interpretation without extra wet-lab orders. */
(function(){
'use strict';
const CASE='MTB_ANGIO_001_v1_3',FOLDER='assets/mtb_angio_001/',P=window.MolPathPresentationA6;
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===CASE;
const de=()=>(window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de')==='de';
const W={de:{
order:'Bevacizumab? Weitere molekulare Testung erforderlich?',
prior:'Vorbefund: rechtsseitiges metastasiertes Kolonadenokarzinom, KRAS p.G12D, BRAF-WT laut Vorbefund (Assayumfang nicht dokumentiert), pMMR/MSS.',
qc:'FFPE-Lebermetastase mit vitalen Tumorarealen, ausreichend für Zusatzdiagnostik; Schnittreserve begrenzt.',
complete:'Für die konkrete Anti-VEGF-Konsilfrage ist keine zusätzliche Wet-Lab-Untersuchung erforderlich. Materialreserve erhalten.',
partial:'Zusätzliche Wet-Lab-Tests wurden angefordert, obwohl sie diese Konsilfrage nicht valide beantworten. Kein neuer molekularer oder IHC-Befund für diese Untersuchungen im Lehrfall dokumentiert; Vorbefunde bleiben gültig.',
mechanism:'Bevacizumab neutralisiert den Liganden VEGF-A und vermindert dessen Signalübertragung über VEGF-Rezeptoren am Endothel. Kein positiver Tumor-VEGF-/VHL-/HIF-Test als routinemäßige prädiktive Voraussetzung beim mCRC.',
ras:'KRAS p.G12D betrifft den klassischen Anti-EGFR-Ansatz; weder Bevacizumab-Kontraindikation noch Beweis eines besonderen Ansprechens.',
clinical:'Bei geeignetem mCRC ist Bevacizumab in Kombination mit fluoropyrimidinbasierter Chemotherapie zugelassen. Klinische Eignung, Linie, Kombinationsregime, u. a. Blutdruck, Blutungsrisiko und Wundheilung gesondert beurteilen. Keine klinische Freigabe allein aus dem Molekularbefund.',
summary:'Anti-VEGF-Wirkmechanismus und validierte prädiktive Selektionsmarker trennen. Vorbefunde genügen für die konkrete molekulare Konsilfrage; keine VHL/HIF- oder VEGF-Testpflicht erfinden. Klinischen Therapiekontext separat prüfen.',
turn:'Mechanismus und prädiktive Testpflicht',documents:'Klinische Unterlagen',
low:'Nicht erforderlich / niedriger Wert',invalid:'Entitätsfremd / irreführend',optional:'Optional – Interpretation',
lowInfo:'Keine neue diagnostische Fragestellung, die dieser Test für die Anti-VEGF-Konsilanfrage beantwortet.',
contextInfo:'Rein interpretative VEGF-Angiogenese-Einordnung, kein Assay und kein neuer Tumorbefund.',
vhlInfo:'VHL/HIF-Kontext des klarzelligen RCC ist kein validierter Selektionsweg für Bevacizumab beim mCRC.',
priorLabel:'Archiviertes CRC-Profil',qcLabel:'Material',orderLabel:'Zusatzanforderung',noOrder:'Keine zusätzlichen Untersuchungen angefordert.',contextOrder:'Mechanistische VEGF-Einordnung ohne Wet-Lab-Test gewählt.',otherOrder:'Zusätzliche Wet-Lab-Untersuchungen angefordert; kein neues Ergebnis dokumentiert.',
confirm:'Vorgehen bestätigen',review:'Konsilprüfung ohne neuen Laborlauf',reviewBody:'Vorbefunde und Therapiefrage werden gemeinsam bewertet. Keine zusätzlichen Schnitte oder neuer Laborassay.',reportTitle:'MTB-Konsilbeurteilung',toReport:'Zur Befundbewertung',correct:'Auftrag korrigieren'
},en:{
order:'Bevacizumab? Additional molecular testing required?',
prior:'Prior report: right-sided metastatic colon adenocarcinoma, KRAS p.G12D, BRAF wild type as reported (assay scope not documented), pMMR/MSS.',
qc:'FFPE liver metastasis with viable tumor areas, sufficient for additional testing; limited section reserve.',
complete:'No additional wet-lab assay is required for this particular anti-VEGF consultation. Preserve remaining tissue.',
partial:'Additional wet-lab assays were ordered although they cannot validly answer this consultation. No new molecular or IHC findings for these assays are documented in the teaching case; prior findings remain valid.',
mechanism:'Bevacizumab neutralizes the VEGF-A ligand and reduces signaling through endothelial VEGF receptors. No positive tumor VEGF/VHL/HIF test is a routine predictive requirement in mCRC.',
ras:'KRAS p.G12D relates to conventional anti-EGFR selection; neither a contraindication to bevacizumab nor proof of exceptional response.',
clinical:'In eligible mCRC, bevacizumab is authorized in combination with fluoropyrimidine-based chemotherapy. Assess clinical suitability, line, combination, blood pressure, bleeding risk and wound healing separately. No clinical clearance solely from molecular findings.',
summary:'Separate anti-VEGF mechanism from validated predictive selection markers. Prior results suffice for the specific molecular consultation; do not invent VEGF/VHL/HIF testing requirements. Assess clinical treatment context separately.',
turn:'Mechanism and predictive testing requirements',documents:'Clinical documents',
low:'Not required / low value',invalid:'Wrong entity / misleading',optional:'Optional – interpretation',
lowInfo:'No new diagnostic question answered by this test for the anti-VEGF consultation.',
contextInfo:'Purely interpretive VEGF angiogenesis assessment, not an assay or new tumor result.',
vhlInfo:'Clear-cell RCC VHL/HIF context is not a validated selection pathway for bevacizumab in mCRC.',
priorLabel:'Archived CRC profile',qcLabel:'Specimen',orderLabel:'Additional order',noOrder:'No additional assays requested.',contextOrder:'Mechanistic VEGF interpretation selected without wet-lab testing.',otherOrder:'Additional wet-lab assays requested; no new result documented.',
confirm:'Confirm approach',review:'Consultation review without a new lab run',reviewBody:'Review the existing results and treatment question together. No additional sections or new laboratory assay.',reportTitle:'MTB consultation assessment',toReport:'Review findings',correct:'Revise order'
}};
const words=()=>W[de()?'de':'en'];
P.register(CASE,(c,d,lang)=>{const w=W[lang==='de'?'de':'en'];const intake=c.story.find(s=>s.id==='intake');if(intake?.items?.[2])intake.items[2][1]=w.order;c.complete_interpretation=w.complete+' '+w.mechanism+' '+w.ras+' '+w.clinical;c.partial_interpretation=w.partial;c.optimal_summary=w.summary;
if(c.always_findings?.[0])c.always_findings[0][1]=w.prior;if(c.always_findings?.[1]){c.always_findings[1][0]=w.orderLabel;c.always_findings[1][1]=w.summary;}
if(d){if(d.twist){d.twist.title=w.turn;d.twist.content=w.mechanism+' '+w.clinical;}if(d.instructor_notes)d.instructor_notes.model_answer=w.summary+' '+w.ras+' '+w.clinical;}
});P.refresh(CASE);
const evidence=new WeakMap(),data=()=>state.report&&evidence.get(state.report);
function observe(){const sel=new Set(state.selected),context=sel.has('vegf_context'),clean=[...sel].every(x=>x==='vegf_context');return {clean,context};}
const missing=missingTests;missingTests=function(){return active()?[]:missing.apply(this,arguments);};
const stat=methodStatus;methodStatus=function(id){if(!active())return stat.apply(this,arguments);const w=words();if(id==='vegf_context')return{kind:'optional',label:w.optional};if(id==='vhl_hif_panel')return{kind:'invalid',label:w.invalid};return{kind:'low_value',label:w.low};};
const rule=v15RuleRec;v15RuleRec=function(){const r=rule.apply(this,arguments);if((arguments[0]||activeCase)?.id!==CASE)return r;return {...r,recommended:[],reflex_or_conditional:['vegf_context'],low_value_examples:[...new Set([...(r.low_value_examples||[]),...((arguments[0]||activeCase).allowed_tests||[]).filter(x=>x!=='vegf_context')])]};};
const score=patientScore;patientScore=function(){if(!active())return score.apply(this,arguments);const c=activeCase,oldHas=has,e=observe(),ID='__angio56_no_extra_wetlab__';try{activeCase={...c,required_groups:[{id:'avoid_unnecessary_orders',tests:[ID]}]};has=function(id){return id===ID?e.clean:oldHas.apply(this,arguments);};return score.apply(this,arguments);}finally{has=oldHas;activeCase=c;}};
const build=buildReport;buildReport=function(){if(!active())return build.apply(this,arguments);const original=activeCase,w=words(),e=observe();let r;try{activeCase=P.case(CASE)||original;r=build.apply(this,arguments);}finally{activeCase=original;}
r.kind=e.clean?'complete':'partial';r.findings=[[w.priorLabel,w.prior],[w.qcLabel,w.qc],[w.orderLabel,e.clean?(e.context?w.contextOrder:w.noOrder):w.otherOrder]];r.interpretation=[e.clean?w.complete:w.partial,w.mechanism,w.ras,w.clinical];evidence.set(r,e);return r;};
const mb=missingButton;missingButton=function(){if(active())return '';return mb.apply(this,arguments);};
function resultText(){const r=state.report,w=words();return(r?r.interpretation:[w.partial]).map(x=>'<p>'+esc(x)+'</p>').join('');}
const twist=v17TwistBlock;v17TwistBlock=function(){if(!active())return twist.apply(this,arguments);return state.report&&state.finalized?'<div class="v17-twist"><h4>'+esc(words().turn)+'</h4>'+resultText()+'</div>':'';};
const debrief=v17DebriefBlock;v17DebriefBlock=function(){if(!active())return debrief.apply(this,arguments);if(state.step==='report'||!state.finalized)return '';return '<div class="v17-debrief"><h3>Deep-Dive Debrief</h3>'+resultText()+'<p>'+esc(words().summary)+'</p></div>';};
const exportTwist=v18TwistHtml;v18TwistHtml=function(){if(!active())return exportTwist.apply(this,arguments);return state.report?'<h2>'+esc(words().turn)+'</h2>'+resultText():'';};
const optimal=optimalSummaryText;optimalSummaryText=function(){return active()?words().summary:optimal.apply(this,arguments);};
const caps={'01_order':['MTB-Konsilanfrage','MTB referral'],'02_ct':['CT Abdomen','Abdominal CT'],'03_he':['HE Lebermetastase','Liver metastasis H&E'],'04_profile':['Archiviertes CRC-Profil','Archived CRC profile'],'05_material':['Materialübersicht','Specimen inventory'],'06_mechanism':['VEGF-A-Wirkmechanismus','VEGF-A mechanism'],'07_mtb':['Abschließende MTB-Stellungnahme','Final MTB consultation']},prelim={intake:['01_order'],history:['02_ct','04_profile'],histo:['03_he'],material:['05_material']};
function figures(keys){if(!keys.length)return '';const lang=de()?0:1;return '<aside class="angio56-evidence"><h4>'+esc(words().documents)+'</h4><div class="angio56-grid">'+keys.map(k=>{const title=caps[k][lang],url=FOLDER+k+'.webp';return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+url+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+url+'" alt="'+esc(title)+'"></a></figure>';}).join('')+'</div></aside>';}
const content=renderContent;renderContent=function(){let html=content.apply(this,arguments);if(!active()||typeof html!=='string')return html;const w=words(),e=data();
if(state.step==='order'){html=html.replace(/(onclick="runLab\(\)"[^>]*>)[^<]*(<\/button>)/,'$1'+esc(w.confirm)+'$2');if(typeof showDidacticHints==='function'&&showDidacticHints()){html=html.replace(/(<div class="small muted method-info">)[\s\S]*?(<\/div>)/g,'$1'+esc(w.lowInfo)+'$2');for(const[id,info]of[['vegf_context',w.contextInfo],['vhl_hif_panel',w.vhlInfo]]){const start=html.indexOf("toggleTest('"+id+"')");if(start<0)continue;const end=html.indexOf('</label>',start);if(end<0)continue;const part=html.slice(start,end).replace(/(<div class="small muted(?: method-info)?">)[\s\S]*?(<\/div>)/,'$1'+esc(info)+'$2');html=html.slice(0,start)+part+html.slice(end);}}}
if(state.step==='lab'&&e?.clean){return '<section class="panel section"><div class="section-title"><h3>'+esc(w.review)+'</h3><button class="btn primary" onclick="gotoStep(\'report\')">'+esc(w.toReport)+'</button></div><p>'+esc(w.reviewBody)+'</p>'+figures(['04_profile'])+'</section>';}
if(state.step==='report'&&e?.clean)html=html.replace(/<h3>Vollständiger Befund<\/h3>|<h3>Complete report<\/h3>/gi,'<h3>'+esc(w.reportTitle)+'</h3>');
let keys=[...(prelim[state.step]||[])];if(state.step==='report'&&e)keys.push('06_mechanism');if(state.step==='mtb'&&state.finalized&&e?.clean)keys.push('07_mtb');
const correction=state.step==='report'&&e&&!e.clean?'<div class="warnbox"><p>'+esc(w.partial)+'</p><button class="btn primary" onclick="gotoStep(\'order\')">'+esc(w.correct)+'</button></div>':'';
const more=figures(keys)+correction;if(!more)return html;const end=html.lastIndexOf('</section>');return end>=0?html.slice(0,end)+more+html.slice(end):html+more;};
const css=document.createElement('style');css.id='angio56-evidence-css';css.textContent='.angio56-evidence{margin:18px 0 4px;border-top:1px solid #d5e0e9;padding-top:10px}.angio56-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:14px}.angio56-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}.angio56-grid figcaption{font-weight:750;padding:9px 11px;background:white}.angio56-grid a{display:block}.angio56-grid img{display:block;width:100%;height:auto;object-fit:contain}.angio56-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}';document.head.appendChild(css);
})();

