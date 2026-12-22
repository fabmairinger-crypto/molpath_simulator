/* A6.16 dot57: MTB_RCC_001 only. Prior VHL result, no redundant sequencing for first-line choice. */
(function(){
'use strict';
const CASE='MTB_RCC_001_v1_3',FOLDER='assets/mtb_rcc_001/',P=window.MolPathPresentationA6;
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===CASE;
const de=()=>(window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de')==='de';
const W={de:{
order:'VHL-Befund – Relevanz für Systemtherapie?',
prior:'Vorbefund: metastasiertes klarzelliges RCC; inaktivierende VHL-Alteration (Loss-of-function) im Tumorpanel. Konkrete Variante, VAF, Probenherkunft, Biallelie und Keimbahnstatus nicht dokumentiert.',
qc:'Nephrektomieblock und aktuelle Metastasenbiopsie verfügbar, hoher Tumoranteil. Keine zusätzliche Untersuchung für diese Konsilfrage nötig.',
complete:'Der vorliegende VHL-Tumorbefund genügt für die biologische Konsilbewertung. Keine neue Wet-Lab-Untersuchung für die Erstlinienwahl erforderlich.',
partial:'Zusätzliche Wet-Lab-Tests wurden angefordert, obwohl der VHL-Tumorbefund bereits vorliegt. Kein zusätzlicher konkreter molekularer oder IHC-Befund im Lehrfall dokumentiert; Vorbefunde bleiben gültig.',
mechanism:'Bei VHL-Funktionsverlust kann HIF-α stabilisiert werden; insbesondere HIF-2α unterstützt proangiogene Genexpression (u. a. VEGF-A). VEGFR-TKI adressieren vaskuläre Signalachsen; IO adressiert komplementär die Immunachse. Der VHL-Tumorbefund ist kein alleiniger validierter Regimenselektor.',
ras:'Kein Nachweis einer Keimbahn-VHL-Variante aus dem Tumorbefund allein. Bei klinisch passendem Alter, bilateraler/multifokaler Erkrankung, Eigen-/Familienanamnese oder sonstigen Hinweisen humangenetische Abklärung erwägen.',
clinical:'Erstlinienoptionen bei klinischer Eignung umfassen z. B. Pembrolizumab/Axitinib, Nivolumab/Cabozantinib oder Pembrolizumab/Lenvatinib; IO/IO entsprechend Risikogruppe. IMDC nicht bestimmbar aus den vorliegenden Informationen. Klinische Faktoren und Toxizitätsprofile abwägen. Belzutifan (HIF-2α-Inhibitor) ist bei fortgeschrittenem ccRCC in der EU nach Fortschreiten unter mindestens zwei Therapielinien zugelassen, die einen PD-(L)1-Inhibitor und mindestens zwei VEGF-gerichtete Therapien umfassten; keine Erstlinienindikation allein aus Tumor-VHL.',
summary:'VHL/HIF/VEGF als starke biologische Rationale erklären, ohne ein bestimmtes Regime aus VHL allein abzuleiten. Vorbefund nutzen, keine Wiederholungssequenzierung erforderlich; IMDC/klinische Eignung und Keimbahnfrage getrennt beurteilen.',
turn:'Biologische Rationale und klinische Regimenwahl',documents:'Klinische Unterlagen',
low:'Nicht erforderlich / niedriger Wert',invalid:'Nicht erforderlich / niedriger Wert',optional:'Optional – Interpretation',
lowInfo:'Keine neue diagnostische Fragestellung, die dieser Test für die Erstlinienwahl beantwortet.',
contextInfo:'Rein interpretative VHL/HIF/VEGF-Einordnung, kein Assay und kein neuer Tumorbefund.',
vhlInfo:'VHL-Tumorbefund liegt bereits vor. Wiederholungssequenzierung ist zur Regimenauswahl nicht erforderlich.',
priorLabel:'Archivierter VHL-Tumorbefund',qcLabel:'Material',orderLabel:'Zusatzanforderung',noOrder:'Keine zusätzlichen Untersuchungen angefordert.',contextOrder:'Mechanistische VEGF-Einordnung ohne Wet-Lab-Test gewählt.',otherOrder:'Zusätzliche Untersuchungen angefordert; kein neues Ergebnis dokumentiert.',
confirm:'Vorgehen bestätigen',review:'Konsilprüfung ohne neuen Laborlauf',reviewBody:'Vorbefunde und Therapiefrage werden gemeinsam bewertet. Keine zusätzlichen Schnitte oder neuer Laborassay.',reportTitle:'MTB-Konsilbeurteilung',toReport:'Zur Befundbewertung',correct:'Auftrag korrigieren'
},en:{
order:'VHL finding – relevance for systemic therapy?',
prior:'Prior tumor panel: metastatic clear cell RCC with an inactivating VHL alteration (loss of function). Specific variant, VAF, specimen origin, biallelic status and germline status not documented.',
qc:'Nephrectomy block and current metastatic biopsy available; high tumor fraction. No new assay needed for this consultation.',
complete:'The prior tumor VHL result suffices for the biological consultation. No new wet-lab assay required for first-line selection.',
partial:'Additional wet-lab assays were ordered although a tumor VHL finding is already available. No additional specific molecular or IHC result is documented in this teaching case; prior results remain valid.',
mechanism:'VHL loss of function can stabilize HIF-alpha; in particular HIF-2alpha drives proangiogenic expression including VEGF-A. VEGFR TKIs address vascular signaling; IO addresses the complementary immune axis. Tumor VHL is not a validated sole regimen selector.',
ras:'Tumor VHL does not establish a germline VHL variant. Consider genetic assessment for young age, bilateral/multifocal disease, relevant personal/family history or other clinical clues.',
clinical:'First-line options if eligible include pembrolizumab/axitinib, nivolumab/cabozantinib or pembrolizumab/lenvatinib; IO/IO according to risk. IMDC cannot be determined from available information. Consider clinical factors and toxicity profiles. Belzutifan (HIF-2alpha inhibitor) is authorized in EU advanced ccRCC after progression following at least two lines including a PD-(L)1 inhibitor and at least two VEGF-targeted therapies; tumor VHL alone does not establish a first-line indication.',
summary:'Explain the VHL/HIF/VEGF biological rationale without deriving a unique regimen from VHL alone. Use prior finding; no repeat sequencing required. Assess IMDC/clinical suitability and germline questions separately.',
turn:'Biological rationale and clinical regimen choice',documents:'Clinical documents',
low:'Not required / low value',invalid:'Not required / low value',optional:'Optional – interpretation',
lowInfo:'No new diagnostic question answered by this test for first-line selection.',
contextInfo:'Purely interpretive VHL/HIF/VEGF assessment, not an assay or new tumor result.',
vhlInfo:'Prior tumor VHL result already available. Repeat sequencing not required for regimen selection.',
priorLabel:'Archived tumor VHL result',qcLabel:'Specimen',orderLabel:'Additional order',noOrder:'No additional assays requested.',contextOrder:'Mechanistic VEGF interpretation selected without wet-lab testing.',otherOrder:'Additional assays requested; no new result documented.',
confirm:'Confirm approach',review:'Consultation review without a new lab run',reviewBody:'Review the existing results and treatment question together. No additional sections or new laboratory assay.',reportTitle:'MTB consultation assessment',toReport:'Review findings',correct:'Revise order'
}};
const words=()=>W[de()?'de':'en'];
P.register(CASE,(c,d,lang)=>{const w=W[lang==='de'?'de':'en'];const intake=c.story.find(s=>s.id==='intake');if(intake?.items?.[2])intake.items[2][1]=w.order;c.complete_interpretation=w.complete+' '+w.mechanism+' '+w.ras+' '+w.clinical;c.partial_interpretation=w.partial;c.optimal_summary=w.summary;
if(c.always_findings?.[1])c.always_findings[1][1]=w.summary;if(c.result_sections?.[0])c.result_sections[0].result=w.partial;if(c.result_sections?.[1])c.result_sections[1].result=w.mechanism;
if(d){if(d.twist){d.twist.title=w.turn;d.twist.content=w.mechanism+' '+w.clinical;}if(d.instructor_notes)d.instructor_notes.model_answer=w.summary+' '+w.ras+' '+w.clinical;const g=d.reasoning_gate_upgrade?.find(g=>g.id==='germline');const o=g?.options?.find(o=>o.id==='clinical');if(o)o.label=w.ras;if(d.debrief_points?.[4])d.debrief_points[4]=w.ras;}
});P.refresh(CASE);
const evidence=new WeakMap(),data=()=>state.report&&evidence.get(state.report);
function observe(){const sel=new Set(state.selected),context=sel.has('vegf_context'),clean=[...sel].every(x=>x==='vegf_context');return {clean,context};}
const missing=missingTests;missingTests=function(){return active()?[]:missing.apply(this,arguments);};
const stat=methodStatus;methodStatus=function(id){if(!active())return stat.apply(this,arguments);const w=words();if(id==='vegf_context')return{kind:'optional',label:w.optional};if(id==='vhl_hif_panel')return{kind:'low_value',label:w.low};return{kind:'low_value',label:w.low};};
const rule=v15RuleRec;v15RuleRec=function(){const r=rule.apply(this,arguments);if((arguments[0]||activeCase)?.id!==CASE)return r;return {...r,recommended:[],reflex_or_conditional:['vegf_context'],low_value_examples:[...new Set([...(r.low_value_examples||[]),...((arguments[0]||activeCase).allowed_tests||[]).filter(x=>x!=='vegf_context')])]};};
const score=patientScore;patientScore=function(){if(!active())return score.apply(this,arguments);const c=activeCase,oldHas=has,e=observe(),ID='__rcc57_no_extra_wetlab__';try{activeCase={...c,required_groups:[{id:'avoid_unnecessary_orders',tests:[ID]}]};has=function(id){return id===ID?e.clean:oldHas.apply(this,arguments);};return score.apply(this,arguments);}finally{has=oldHas;activeCase=c;}};
const build=buildReport;buildReport=function(){if(!active())return build.apply(this,arguments);const original=activeCase,w=words(),e=observe();let r;try{activeCase=P.case(CASE)||original;r=build.apply(this,arguments);}finally{activeCase=original;}
r.kind=e.clean?'complete':'partial';r.findings=[[w.priorLabel,w.prior],[w.qcLabel,w.qc],[w.orderLabel,e.clean?(e.context?w.contextOrder:w.noOrder):w.otherOrder]];r.interpretation=[e.clean?w.complete:w.partial,w.mechanism,w.ras,w.clinical];evidence.set(r,e);return r;};
const mb=missingButton;missingButton=function(){if(active())return '';return mb.apply(this,arguments);};
function resultText(){const r=state.report,w=words();return(r?r.interpretation:[w.partial]).map(x=>'<p>'+esc(x)+'</p>').join('');}
const twist=v17TwistBlock;v17TwistBlock=function(){if(!active())return twist.apply(this,arguments);return state.report&&state.finalized?'<div class="v17-twist"><h4>'+esc(words().turn)+'</h4>'+resultText()+'</div>':'';};
const debrief=v17DebriefBlock;v17DebriefBlock=function(){if(!active())return debrief.apply(this,arguments);if(state.step==='report'||!state.finalized)return '';return '<div class="v17-debrief"><h3>Deep-Dive Debrief</h3>'+resultText()+'<p>'+esc(words().summary)+'</p></div>';};
const exportTwist=v18TwistHtml;v18TwistHtml=function(){if(!active())return exportTwist.apply(this,arguments);return state.report?'<h2>'+esc(words().turn)+'</h2>'+resultText():'';};
const optimal=optimalSummaryText;optimalSummaryText=function(){return active()?words().summary:optimal.apply(this,arguments);};
const caps={'01_order':['MTB-Konsilanfrage','MTB referral'],'02_ct':['CT Lunge/Knochen','CT lung/bone'],'03_he':['HE klarzelliges RCC','Clear cell RCC H&E'],'04_vhl_prior':['Archivierter VHL-Tumorbefund','Archived tumor VHL result'],'05_material':['Materialübersicht','Specimen inventory'],'06_axis':['VHL/HIF/VEGF-Achse','VHL/HIF/VEGF axis'],'07_clinical':['Klinische Entscheidungsübersicht','Clinical decision context'],'08_mtb':['Abschließende MTB-Stellungnahme','Final MTB consultation']},prelim={intake:['01_order'],history:['02_ct','04_vhl_prior'],histo:['03_he'],material:['05_material']};
function figures(keys){if(!keys.length)return '';const lang=de()?0:1;return '<aside class="rcc57-evidence"><h4>'+esc(words().documents)+'</h4><div class="rcc57-grid">'+keys.map(k=>{const title=caps[k][lang],url=FOLDER+k+'.webp';return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+url+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+url+'" alt="'+esc(title)+'"></a></figure>';}).join('')+'</div></aside>';}
const content=renderContent;renderContent=function(){let html=content.apply(this,arguments);if(!active()||typeof html!=='string')return html;const w=words(),e=data();
if(state.step==='order'){html=html.replace(/(onclick="runLab\(\)"[^>]*>)[^<]*(<\/button>)/,'$1'+esc(w.confirm)+'$2');if(typeof showDidacticHints==='function'&&showDidacticHints()){html=html.replace(/(<div class="small muted method-info">)[\s\S]*?(<\/div>)/g,'$1'+esc(w.lowInfo)+'$2');for(const[id,info]of[['vegf_context',w.contextInfo],['vhl_hif_panel',w.vhlInfo]]){const start=html.indexOf("toggleTest('"+id+"')");if(start<0)continue;const end=html.indexOf('</label>',start);if(end<0)continue;const part=html.slice(start,end).replace(/(<div class="small muted(?: method-info)?">)[\s\S]*?(<\/div>)/,'$1'+esc(info)+'$2');html=html.slice(0,start)+part+html.slice(end);}}}
if(state.step==='lab'&&e?.clean){return '<section class="panel section"><div class="section-title"><h3>'+esc(w.review)+'</h3><button class="btn primary" onclick="gotoStep(\'report\')">'+esc(w.toReport)+'</button></div><p>'+esc(w.reviewBody)+'</p>'+figures(['04_vhl_prior'])+'</section>';}
if(state.step==='report'&&e?.clean)html=html.replace(/<h3>Vollständiger Befund<\/h3>|<h3>Complete report<\/h3>/gi,'<h3>'+esc(w.reportTitle)+'</h3>');
let keys=[...(prelim[state.step]||[])];if(state.step==='report'&&e)keys.push('06_axis','07_clinical');if(state.step==='mtb'&&state.finalized&&e?.clean)keys.push('08_mtb');
const correction=state.step==='report'&&e&&!e.clean?'<div class="warnbox"><p>'+esc(w.partial)+'</p><button class="btn primary" onclick="gotoStep(\'order\')">'+esc(w.correct)+'</button></div>':'';
const more=figures(keys)+correction;if(!more)return html;const end=html.lastIndexOf('</section>');return end>=0?html.slice(0,end)+more+html.slice(end):html+more;};
const css=document.createElement('style');css.id='rcc57-evidence-css';css.textContent='.rcc57-evidence{margin:18px 0 4px;border-top:1px solid #d5e0e9;padding-top:10px}.rcc57-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:14px}.rcc57-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}.rcc57-grid figcaption{font-weight:750;padding:9px 11px;background:white}.rcc57-grid a{display:block}.rcc57-grid img{display:block;width:100%;height:auto;object-fit:contain}.rcc57-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}';document.head.appendChild(css);
})();

