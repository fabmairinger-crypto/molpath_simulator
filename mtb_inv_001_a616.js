/* A6.16 dot60: MTB_INV_001 only. Histological risk review and optional EMT. */
(function(){
'use strict';
const CASE='MTB_INV_001_v1_3',FOLDER='assets/mtb_inv_001/',P=window.MolPathPresentationA6;
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===CASE;
const de=()=>(window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de')==='de';
const W={de:{
order:'Nachresektion erforderlich?',
opening:'56-jähriger Patient nach endoskopischer en-bloc-Resektion eines pT1-Sigmakarzinoms. Die histologischen Resektionsränder sind tumorfrei. Das Board bewertet das nodale Risiko anhand der morphologischen Risikofaktoren.',
prior:'20-mm-Läsion im Sigma, vollständig en bloc entfernt; pT1-Adenokarzinom mit histologisch tumorfreien Rändern (R0). High-grade Tumor budding, fokale lymphovaskuläre Invasion und keine schlechte Differenzierung laut HE-Vorbefund. Nodalstatus nicht beurteilbar.',
qc:'Komplettes gut orientiertes endoskopisches Resektat; histologische Reevaluation möglich. Exakte Submukosainvasionstiefe und Randbreite nicht dokumentiert.',
he:'HE-basierte Reevaluation bestätigt submukosale Invasion (pT1), freie histologische Resektionsränder (R0), hochgradiges budding (Bd3), fokale LVI und keine schlechte Differenzierung. Bd3 = mindestens 10 Buds im standardisierten 0,785-mm²-Hotspot (Einzelzelle oder Cluster aus maximal vier Zellen); konkrete Anzahl nicht dokumentiert. Lymphknotenstatus pNX.',
emt:'Optionales EMT-IHC-Panel: fokal reduzierte membranäre E-Cadherin-Expression an Buds und veränderte β-Catenin-Lokalisation. Vereinbar mit partieller EMT; kein funktioneller Beweis einer vollständigen EMT und keine eigenständige Operationsindikation. Kein gesonderter Vimentin-Befund dokumentiert.',
extra:'Kein zusätzlicher konkreter Varianten- oder Markerbefund für diese Untersuchung im Lehrfall dokumentiert.',
complete:'Histopathologische Hochrisikokonstellation (High-grade budding plus fokale LVI) trotz lokaler R0-Resektion. Komplettierung des Stagings und onkologische Nachresektion mit Lymphknotenbewertung im interdisziplinären Board diskutieren; klinische Eignung und Patientenpräferenz berücksichtigen. Keine nodale Metastasierung als bewiesen ausgeben.',
partial:'Die dokumentierte Hochrisikokonstellation (Budding und LVI) bleibt trotz R0 für das nodale Risiko relevant. Standardisierte histopathologische Reevaluation für die Board-Aufgabe nicht durchgeführt. Der Vorbefund begründet bereits die Diskussion über Staging und onkologische Nachresektion; ein EMT- oder NGS-Panel ist kein Ersatz.',
limit:'Tumor budding ist ein morphologisches Korrelat invasiver/plastischer Zellzustände. EMT-IHC kann den Mechanismus illustrieren, ist aber keine Voraussetzung der klinischen Entscheidung.',
resource:'Simulierte Materialreserve überschritten; Auftrag korrigieren, keine neue Analytik freigeben. Vorbefunde bleiben gültig.',
summary:'Histologisch tumorfreie Ränder nicht mit niedrigem nodalen Risiko gleichsetzen. High-grade budding nach ITBCC und LVI HE-basiert bewerten; Staging und onkologische Nachresektion diskutieren. EMT als optionale mechanistische Illustration, nicht als Operationsindikator.',
turn:'Morphologie, Hallmark und klinische Konsequenz',documents:'Klinische Unterlagen',
heInfo:'HE-Reevaluation: standardisierte Risikobewertung aus Budding, LVI, Differenzierung, Invasion und Resektionsrändern.',
emtInfo:'Optionaler mechanistischer Kontext; nicht erforderlich für die Operationsentscheidung.',
recommended:'Empfohlene HE-Reevaluation',low:'Niedrige Priorität',optional:'Optional – Mechanismus',
priorLabel:'Histologischer Vorbefund',heLabel:'HE-Risikobewertung',emtLabel:'Optionale EMT-IHC',extraLabel:'Zusatzdiagnostik'
},en:{
order:'Additional resection required?',
opening:'56-year-old patient after endoscopic en bloc resection of pT1 sigmoid carcinoma. Histological resection margins are clear. The board evaluates nodal risk using morphological risk factors.',
prior:'20-mm sigmoid lesion removed en bloc; pT1 adenocarcinoma with histologically clear margins (R0). High-grade tumor budding, focal lymphovascular invasion and no poor differentiation in prior H&E report. Nodal status not assessable.',
qc:'Complete well-oriented endoscopic specimen; histological reassessment feasible. Exact depth of submucosal invasion and margin width not documented.',
he:'H&E review confirms submucosal invasion (pT1), clear histological margins (R0), high-grade budding (Bd3), focal LVI, no poor differentiation. Bd3 = at least 10 buds in a standardized 0.785 mm² hotspot (single cell or cluster of up to four cells); specific count not documented. Nodal status pNX.',
emt:'Optional EMT IHC panel: focal decrease in membranous E-cadherin expression in buds and altered β-catenin localization. Consistent with partial EMT; no functional proof of complete EMT and no independent surgical indication. No separate vimentin result documented.',
extra:'No additional specific variant/marker finding documented for this assay in the teaching case.',
complete:'High-risk histopathological constellation (high-grade budding plus focal LVI) despite local R0 resection. Complete staging and discuss oncological additional resection with nodal assessment in multidisciplinary board; consider clinical suitability and patient preference. No proven nodal metastasis.',
partial:'Documented high-risk findings (budding and LVI) remain relevant to nodal risk despite R0. Standardized histopathological reassessment for the board task not performed. Prior findings already support discussion of staging and additional oncological resection; EMT or NGS panel is not a substitute.',
limit:'Tumor budding is a morphological correlate of invasive/plastic cell states. EMT IHC can illustrate mechanism but is not a prerequisite for clinical decision making.',
resource:'Simulated tissue reserve exceeded; revise order, no new analytical release. Prior findings remain valid.',
summary:'Do not equate histologically clear margins with low nodal risk. Evaluate high-grade ITBCC budding and LVI on H&E; discuss staging and oncological additional resection. EMT is an optional mechanistic illustration, not a surgical indication.',
turn:'Morphology, hallmark and clinical consequence',documents:'Clinical documents',
heInfo:'H&E reassessment: standardized risk evaluation based on budding, LVI, differentiation, invasion and margins.',
emtInfo:'Optional mechanistic context, not required for surgical decision.',
recommended:'Recommended H&E review',low:'Low priority',optional:'Optional – mechanism',
priorLabel:'Prior histological finding',heLabel:'H&E risk review',emtLabel:'Optional EMT IHC',extraLabel:'Additional diagnostic tests'
}};
const words=()=>W[de()?'de':'en'];


P.register(CASE,(c,d,lang)=>{const w=W[lang==='de'?'de':'en'];
 const intake=c.story.find(s=>s.id==='intake'),h=c.story.find(s=>s.id==='histo'),hist=c.story.find(s=>s.id==='history');
 if(intake?.items?.[2])intake.items[2][1]=w.order;
 if(hist?.items?.[1])hist.items[1][1]=lang==='de'?'pT1-Adenokarzinom; histologisch tumorfreie Resektionsränder.':'pT1 adenocarcinoma; histologically clear resection margins.';
 if(h?.items?.[0])h.items[0][1]=lang==='de'?'Submukosale Invasion und high-grade tumor budding (Bd3). Buds: Einzelzellen oder Cluster aus maximal vier Tumorzellen; genaue Anzahl und kalibrierte Fläche im Lehrfall nicht angegeben.':'Submucosal invasion and high-grade budding (Bd3). Buds are single cells or clusters of up to four tumor cells; exact count and calibrated field unavailable in teaching case.';
 if(h?.items?.[2])h.items[2][1]=lang==='de'?'Optionale EMT-IHC kann partielle EMT mechanistisch illustrieren. Kein eigener IHC-Befund vor Testung.':'Optional EMT IHC may illustrate partial EMT. No own IHC finding before testing.';
 if(c.always_findings?.[0])c.always_findings[0][1]=lang==='de'?'Histologisch tumorfreie Resektionsränder (R0); pNX.':'Histologically clear margins (R0); pNX.';
 if(c.always_findings?.[1])c.always_findings[1][1]=w.prior;
 if(c.result_sections?.[0])c.result_sections[0].result=w.he;if(c.result_sections?.[1])c.result_sections[1].result=w.emt;
 c.complete_interpretation=w.complete+' '+w.limit;c.partial_interpretation=w.partial;c.optimal_summary=w.summary;
 if(d){d.opening_scene=w.opening;d.case_briefing=w.opening;if(d.twist){d.twist.title=w.turn;d.twist.content=w.summary;}if(d.instructor_notes)d.instructor_notes.model_answer=w.summary+' '+w.limit;}
});P.refresh(CASE);
const evidence=new WeakMap(),data=()=>state.report&&evidence.get(state.report);
function observe(){const sel=new Set(state.selected),ok=totals().sections<=10,he=ok&&sel.has('he_review'),emt=ok&&sel.has('emt_invasion_panel'),extra=ok&&[...sel].some(x=>!['he_review','emt_invasion_panel'].includes(x));return{ok,he,emt,extra,complete:he};}
const missing=missingTests;missingTests=function(){if(!active())return missing.apply(this,arguments);return observe().he?[]:['he_review'];};
const stat=methodStatus;methodStatus=function(id){if(!active())return stat.apply(this,arguments);const w=words();if(id==='he_review')return{kind:'recommended',label:w.recommended};if(id==='emt_invasion_panel')return{kind:'optional',label:w.optional};return{kind:'low_value',label:w.low};};
const rule=v15RuleRec;v15RuleRec=function(){const r=rule.apply(this,arguments);if((arguments[0]||activeCase)?.id!==CASE)return r;return {...r,recommended:['he_review'],reflex_or_conditional:[],low_value_examples:[...new Set([...(r.low_value_examples||[]),'broad_pan_panel'])]};};
const score=patientScore;patientScore=function(){if(!active()||observe().ok)return score.apply(this,arguments);const c=activeCase;try{activeCase={...c,required_groups:c.required_groups.map(g=>({...g,tests:[]}))};return score.apply(this,arguments);}finally{activeCase=c;}};
const build=buildReport;buildReport=function(){if(!active())return build.apply(this,arguments);const original=activeCase,w=words(),e=observe();let r;try{activeCase=P.case(CASE)||original;r=build.apply(this,arguments);}finally{activeCase=original;}
 r.kind=e.complete?'complete':'partial';r.findings=[[w.priorLabel,w.prior],['QC',w.qc]];
 if(e.he)r.findings.push([w.heLabel,w.he]);if(e.emt)r.findings.push([w.emtLabel,w.emt]);if(e.extra)r.findings.push([w.extraLabel,w.extra]);
 r.interpretation=[e.he?w.complete:w.partial,w.limit];if(!e.ok)r.interpretation.push(w.resource);evidence.set(r,e);return r;};
const mb=missingButton;missingButton=function(){if(active()&&data()&&!data().ok)return '';return mb.apply(this,arguments);};
function resultText(){const r=state.report,w=words();return(r?r.interpretation:[w.partial]).map(x=>'<p>'+esc(x)+'</p>').join('');}
const twist=v17TwistBlock;v17TwistBlock=function(){if(!active())return twist.apply(this,arguments);return state.report&&state.finalized?'<div class="v17-twist"><h4>'+esc(words().turn)+'</h4>'+resultText()+'</div>':'';};
const debrief=v17DebriefBlock;v17DebriefBlock=function(){if(!active())return debrief.apply(this,arguments);if(state.step==='report'||!state.finalized)return '';return '<div class="v17-debrief"><h3>Deep-Dive Debrief</h3>'+resultText()+'<p>'+esc(words().summary)+'</p></div>';};
const exportTwist=v18TwistHtml;v18TwistHtml=function(){if(!active())return exportTwist.apply(this,arguments);return state.report?'<h2>'+esc(words().turn)+'</h2>'+resultText():'';};
const optimal=optimalSummaryText;optimalSummaryText=function(){return active()?words().summary:optimal.apply(this,arguments);};
const caps={'01_order':['Pathologieboard-Anfrage','Board referral'],'02_endo':['Endoskopie','Endoscopy'],'03_gross':['Makroskopie','Gross specimen'],'04_he':['HE-Übersicht','H&E overview'],'05_budding':['Budding-Detail','Budding detail'],'06_lvi':['LVI-Detail','LVI detail'],'07_risk':['Histologische Risikobewertung','Histological risk review'],'08_emt':['Optionale EMT-IHC','Optional EMT IHC'],'09_mtb':['Abschließende Board-Stellungnahme','Final board consultation']},prelim={intake:['01_order'],history:['02_endo'],histo:['04_he','05_budding','06_lvi'],material:['03_gross']};
function figures(keys){if(!keys.length)return '';const lang=de()?0:1;return '<aside class="inv60-evidence"><h4>'+esc(words().documents)+'</h4><div class="inv60-grid">'+keys.map(k=>{const title=caps[k][lang],url=FOLDER+k+'.webp';return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+url+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+url+'" alt="'+esc(title)+'"></a></figure>';}).join('')+'</div></aside>';}
const content=renderContent;renderContent=function(){let html=content.apply(this,arguments);if(!active()||typeof html!=='string')return html;const w=words(),e=data();if(state.step==='order'){for(const[id,info]of[['he_review',w.heInfo],['emt_invasion_panel',w.emtInfo]]){const start=html.indexOf("toggleTest('"+id+"')");if(start<0)continue;const end=html.indexOf('</label>',start);if(end<0)continue;const part=html.slice(start,end).replace(/(<div class="small muted(?: method-info)?">)[\s\S]*?(<\/div>)/,'$1'+esc(info)+'$2');html=html.slice(0,start)+part+html.slice(end);}}
let keys=[...(prelim[state.step]||[])];if(state.step==='report'&&e?.ok){if(e.he)keys.push('07_risk');if(e.emt)keys.push('08_emt');}if(state.step==='mtb'&&state.finalized&&e?.complete)keys.push('09_mtb');
const correction=state.step==='report'&&e&&!e.ok?'<div class="warnbox"><p>'+esc(w.resource)+'</p><button class="btn primary" onclick="gotoStep(\'order\')">'+(de()?'Auftrag korrigieren':'Revise order')+'</button></div>':'';const more=figures(keys)+correction;if(!more)return html;const end=html.lastIndexOf('</section>');return end>=0?html.slice(0,end)+more+html.slice(end):html+more;};
const css=document.createElement('style');css.id='inv60-evidence-css';css.textContent='.inv60-evidence{margin:18px 0 4px;border-top:1px solid #d5e0e9;padding-top:10px}.inv60-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:14px}.inv60-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}.inv60-grid figcaption{font-weight:750;padding:9px 11px;background:white}.inv60-grid a{display:block}.inv60-grid img{display:block;width:100%;height:auto;object-fit:contain}.inv60-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}';document.head.appendChild(css);
})();

