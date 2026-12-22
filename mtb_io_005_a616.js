/* A6.16 dot53: MTB_IO_005 only; documented decision NOT to order additional testing. */
(function(){
'use strict';
const CASE='MTB_IO_005_v1_3',FOLDER='assets/mtb_io_005/',P=window.MolPathPresentationA6;
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===CASE;
const de=()=>(window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de')==='de';
const W={de:{
order:'MTB-Mitbeurteilung vor Immuntherapie nach Pneumonie.',
prior:'Metastasiertes pulmonales Adenokarzinom, ECOG 1, TTF-1/Napsin A positiv. Breites DNA/RNA-Profil ohne etablierte therapieentscheidende Treiberalteration (u. a. EGFR/ALK/ROS1/RET/NTRK/METex14); PD-L1 TPS 80 % technisch valide im Vorbefund.',
abx:'Sieben Tage Antibiotikatherapie bei mikrobiologisch gesicherter Pneumonie: Piperacillin/Tazobactam, anschließend orale Komplettierung. Klinisch notwendige Therapie; Infektion jetzt abgeheilt.',
complete:'Vorbefunde ausreichend; keine weitere Tumoranalytik zur Klärung der Antibiotika-/Mikrobiomfrage erforderlich. Restmaterial schonen.',
partial:'Zusätzliche Tumoruntersuchungen wurden angefordert, obwohl sie die Antibiotika-/Mikrobiomfrage nicht valide beantworten. Kein neuer Messbefund für diese Untersuchung im Lehrfall dokumentiert; vorhandene Tumorbefunde bleiben gültig.',
clinical:'Bei geeigneter Erstliniensituation ist PD-L1 TPS 80 % ohne EGFR/ALK-Veränderung ein etablierter Kontext für Pembrolizumab-Monotherapie; ICI-basierte Strategie nach vollständigem Driverstatus, Klinik und aktueller Zulassung wählen.',
evidence:'Beobachtungsstudien zeigen eine Assoziation von Antibiotika um ICI-Beginn mit schlechterem Outcome; z. B. auch erhöhte 90-Tage-Mortalität in einer Nicht-ICI-Vergleichsgruppe (2026, PMID 42970238). Infektion/Krankheitslast und klinische Vulnerabilität können konfundieren. Die offene Phase-II-Studie FMT-LUMINate (PMID 41606121) ist kein Nachweis einer routinemäßigen Kompensation nach Antibiotika.',
consequence:'Klinisch notwendige Antibiotika nicht vorenthalten. Nach klinischer Abheilung Systemtherapie nach regulären Kriterien planen. Keine fixe Wartezeit allein aufgrund Antibiotika, keine unvalidierte Mikrobiomdiagnostik, Probiotika oder FMT zur individuellen ICI-Freigabe. Studienoption klar getrennt bewerten.',
summary:'Validierte NSCLC-Vorbefunde und klinischen Infektionsstatus priorisieren; Antibiotikaexposition als möglichen Risikokontext, nicht als individuellen Resistenztest einordnen. Kein zusätzlicher Tumortest zur Beantwortung dieser Frage.',
turn:'Assoziation, Kausalität und Confounding',documents:'Klinische Unterlagen',
low:'Niedrige Priorität',lowInfo:'Tumordiagnostik liegt bereits vor. Diese Untersuchung quantifiziert den individuellen Antibiotika-/Mikrobiomeffekt nicht valide.',
refLabel:'Vorliegende Tumorbefunde',abxLabel:'Antibiotika / Infektion',orderLabel:'Zusatzanforderung',noOrder:'Keine zusätzlichen Untersuchungen angefordert.',otherOrder:'Zusatztests angefordert; kein neues Ergebnis im Lehrfall dokumentiert.',
confirm:'Vorgehen bestätigen',review:'Befundprüfung ohne neuen Laborlauf',reviewBody:'Vorbefunde werden zusammen mit dem klinischen Infektionsverlauf bewertet. Keine zusätzlichen Schnitte, kein neuer Laborlauf.',reportTitle:'MTB-Mitbeurteilung',toReport:'Zur Befundbewertung',correct:'Auftrag korrigieren'
},en:{
order:'MTB assessment before immunotherapy following pneumonia.',
prior:'Metastatic pulmonary adenocarcinoma, ECOG 1, TTF-1/Napsin A positive. Broad DNA/RNA profile without established actionable driver (including EGFR/ALK/ROS1/RET/NTRK/METex14); technically valid prior PD-L1 TPS 80%.',
abx:'Seven days of antibiotic treatment for microbiologically confirmed pneumonia: piperacillin/tazobactam followed by oral completion. Clinically necessary treatment; infection now clinically resolved.',
complete:'Prior findings are adequate; no additional tumor testing required to address antibiotics/microbiome. Preserve remaining tissue.',
partial:'Additional tumor tests were ordered although they cannot validly resolve the antibiotic/microbiome question. No new assay findings documented in this teaching case; existing tumor findings remain valid.',
clinical:'If eligible for first-line therapy, PD-L1 TPS 80% without EGFR/ALK alterations is an established context for pembrolizumab monotherapy; select ICI-based strategy according to full driver status, clinical status and current indications.',
evidence:'Observational studies find antibiotic exposure around ICI start associated with worse outcomes; e.g., increased 90-day mortality also in a non-ICI comparator (2026, PMID 42970238). Infection, disease burden and vulnerability may confound. Open-label phase II FMT-LUMINate (PMID 41606121) does not establish routine compensation after antibiotics.',
consequence:'Do not withhold necessary antibiotics. After clinical resolution, plan systemic treatment using standard criteria. No fixed wait solely for antibiotic exposure, no unvalidated microbiome assay, probiotics or FMT for individual ICI clearance. Consider trials separately.',
summary:'Prioritize validated NSCLC findings and clinical infection status; consider antibiotics as potential risk context, not an individual resistance assay. No additional tumor test to answer this question.',
turn:'Association, causation and confounding',documents:'Clinical documents',
low:'Low priority',lowInfo:'Tumor workup already available. This test cannot validly quantify an individual antibiotic/microbiome effect.',
refLabel:'Prior tumor findings',abxLabel:'Antibiotics / infection',orderLabel:'Additional order',noOrder:'No additional tests requested.',otherOrder:'Additional tests requested; no new result documented in this teaching case.',
confirm:'Confirm approach',review:'Review prior findings without a new laboratory run',reviewBody:'Review the existing results and clinical infection timeline together. No additional sections or new laboratory run.',reportTitle:'MTB assessment',toReport:'Review findings',correct:'Revise order'
}};
const words=()=>W[de()?'de':'en'];
P.register(CASE,(c,d,lang)=>{const w=W[lang==='de'?'de':'en'];const intake=c.story.find(s=>s.id==='intake');if(intake?.items?.[2])intake.items[2][1]=w.order;c.complete_interpretation=w.complete+' '+w.clinical+' '+w.evidence+' '+w.consequence;c.partial_interpretation=w.partial;c.optimal_summary=w.summary;
 if(d){if(d.twist){d.twist.title=w.turn;d.twist.content=w.evidence+' '+w.consequence;}if(d.instructor_notes)d.instructor_notes.model_answer=w.summary+' '+w.clinical+' '+w.consequence;}
});P.refresh(CASE);
const evidence=new WeakMap(),data=()=>state.report&&evidence.get(state.report);
const missing=missingTests;missingTests=function(){return active()?[]:missing.apply(this,arguments);};
const stat=methodStatus;methodStatus=function(id){if(!active())return stat.apply(this,arguments);return{kind:'low_value',label:words().low};};
const rule=v15RuleRec;v15RuleRec=function(){const r=rule.apply(this,arguments);if((arguments[0]||activeCase)?.id!==CASE)return r;return {...r,recommended:[],low_value_examples:[...new Set([...(r.low_value_examples||[]),...((arguments[0]||activeCase).allowed_tests||[])])]};};
// Native score formula awards its method/biology points for a fulfilled case-specific
// group. This case's sole optimal group is the deliberate absence of extra orders.
// No synthetic test is put into the cart, catalog, report or canonical record.
const score=patientScore;patientScore=function(){if(!active())return score.apply(this,arguments);const c=activeCase,oldHas=has,empty=state.selected.size===0,ID='__io53_no_additional_order__';try{activeCase={...c,required_groups:[{id:'avoid_unnecessary_orders',tests:[ID]}]};has=function(id){return id===ID?empty:oldHas.apply(this,arguments);};return score.apply(this,arguments);}finally{has=oldHas;activeCase=c;}};
const build=buildReport;buildReport=function(){if(!active())return build.apply(this,arguments);const original=activeCase,w=words(),empty=state.selected.size===0;let r;try{activeCase=P.case(CASE)||original;r=build.apply(this,arguments);}finally{activeCase=original;}
 r.kind=empty?'complete':'partial';r.findings=[[w.refLabel,w.prior],[w.abxLabel,w.abx],[w.orderLabel,empty?w.noOrder:w.otherOrder]];r.interpretation=[empty?w.complete:w.partial,w.clinical,w.evidence,w.consequence];evidence.set(r,{empty});return r;};
const mb=missingButton;missingButton=function(){if(active())return '';return mb.apply(this,arguments);};
function resultText(){const r=state.report,w=words();return (r?r.interpretation:[w.partial]).map(x=>'<p>'+esc(x)+'</p>').join('');}
const twist=v17TwistBlock;v17TwistBlock=function(){if(!active())return twist.apply(this,arguments);return state.report&&state.finalized?'<div class="v17-twist"><h4>'+esc(words().turn)+'</h4>'+resultText()+'</div>':'';};
const debrief=v17DebriefBlock;v17DebriefBlock=function(){if(!active())return debrief.apply(this,arguments);if(state.step==='report'||!state.finalized)return '';return '<div class="v17-debrief"><h3>Deep-Dive Debrief</h3>'+resultText()+'<p>'+esc(words().summary)+'</p></div>';};
const exportTwist=v18TwistHtml;v18TwistHtml=function(){if(!active())return exportTwist.apply(this,arguments);return state.report?'<h2>'+esc(words().turn)+'</h2>'+resultText():'';};
const optimal=optimalSummaryText;optimalSummaryText=function(){return active()?words().summary:optimal.apply(this,arguments);};
const caps={'01_order':['MTB-Anforderung','MTB referral'],'02_ct':['CT Thorax – Infektionsphase','Chest CT – infection phase'],'03_histo':['HE / TTF-1 / Napsin A','H&E / TTF-1 / Napsin A'],'04_pdl1_prior':['PD-L1-Vorbefund','Prior PD-L1 report'],'05_driver_prior':['DNA/RNA-Vorbefund','Prior DNA/RNA report'],'06_timeline':['Antibiotika-Verlauf','Antibiotic timeline'],'07_evidence':['Literaturkarte – Evidenz','Literature – evidence'],'08_mtb':['Integrierte MTB-Empfehlung','Integrated MTB recommendation']},prelim={intake:['01_order'],history:['02_ct','06_timeline'],histo:['03_histo','04_pdl1_prior','05_driver_prior'],material:['07_evidence']};
function figures(keys){if(!keys.length)return '';const lang=de()?0:1;return '<aside class="io53-evidence"><h4>'+esc(words().documents)+'</h4><div class="io53-grid">'+keys.map(k=>{const title=caps[k][lang],url=FOLDER+k+'.webp';return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+url+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+url+'" alt="'+esc(title)+'"></a></figure>';}).join('')+'</div></aside>';}
const content=renderContent;renderContent=function(){let html=content.apply(this,arguments);if(!active()||typeof html!=='string')return html;const w=words(),e=data();
 if(state.step==='order'){html=html.replace(/(onclick="runLab\(\)"[^>]*>)[^<]*(<\/button>)/,'$1'+esc(w.confirm)+'$2');if(typeof showDidacticHints==='function'&&showDidacticHints()){html=html.replace(/(<div class="small muted method-info">)[\s\S]*?(<\/div>)/g,'$1'+esc(w.lowInfo)+'$2');}}
 if(state.step==='lab'&&e?.empty){html='<section class="panel section"><div class="section-title"><h3>'+esc(w.review)+'</h3><button class="btn primary" onclick="gotoStep(\'report\')">'+esc(w.toReport)+'</button></div><p>'+esc(w.reviewBody)+'</p>'+figures(['04_pdl1_prior','05_driver_prior','06_timeline'])+'</section>';return html;}
 if(state.step==='report'&&e?.empty)html=html.replace(/<h3>Vollständiger Befund<\/h3>|<h3>Complete report<\/h3>/gi,'<h3>'+esc(w.reportTitle)+'</h3>');
 let keys=[...(prelim[state.step]||[])];if(state.step==='report'&&e)keys.push('07_evidence');if(state.step==='mtb'&&state.finalized&&e?.empty)keys.push('08_mtb');
 const correction=state.step==='report'&&e&&!e.empty?'<div class="warnbox"><p>'+esc(w.partial)+'</p><button class="btn primary" onclick="gotoStep(\'order\')">'+esc(w.correct)+'</button></div>':'';
 const more=figures(keys)+correction;if(!more)return html;const end=html.lastIndexOf('</section>');return end>=0?html.slice(0,end)+more+html.slice(end):html+more;};
const css=document.createElement('style');css.id='io53-evidence-css';css.textContent='.io53-evidence{margin:18px 0 4px;border-top:1px solid #d5e0e9;padding-top:10px}.io53-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:14px}.io53-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}.io53-grid figcaption{font-weight:750;padding:9px 11px;background:white}.io53-grid a{display:block}.io53-grid img{display:block;width:100%;height:auto;object-fit:contain}.io53-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}';document.head.appendChild(css);
})();
