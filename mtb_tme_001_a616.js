/* A6.16 dot59: MTB_TME_001 only. Distinct spatial CD8 and CAF evidence. */
(function(){
'use strict';
const CASE='MTB_TME_001_v1_3',FOLDER='assets/mtb_tme_001/',P=window.MolPathPresentationA6;
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===CASE;
const de=()=>(window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de')==='de';
const W={de:{
title:'Metastasiertes Urothelkarzinom: Resistenz und räumliches Immunmikromilieu',
order:'Resistenzbiologie / Immunmikromilieu?',
opening:'68-jähriger Patient mit metastasiertem Urothelkarzinom und frühem Progress unter Checkpoint-Inhibition trotz prätherapeutisch hoher PD-L1-Expression und erhöhter TMB. Die Progressionsbiopsie zeigt breites fibrotisches Stroma. Welche räumliche Zusatzdiagnostik stützt die Resistenzhypothese?',
prior:'Prätherapeutische Vorbefunde: PD-L1 hoch, TMB erhöht, kein MSI-H-Kontext. Konkrete Scores, mut/Mb, Assay und Probenherkunft nicht näher dokumentiert. Keine Aussage über die aktuelle Progressionsbiopsie allein aus diesen Vorbefunden.',
progress:'Früher radiologischer Progress unter Checkpoint-Inhibition. Progressionsbiopsie: invasive Tumornester in breiten fibrotischen Stromasepten.',
qc:'FFPE-Progressionsbiopsie, 45 % Tumor, ausreichend für fokussierte TIL-/Stroma-IHC.',
cd8:'Viele CD8-positive T-Zellen überwiegend stromal/peritumoral; wenige CD8-Zellen innerhalb der Tumornester. Räumliches Muster vereinbar mit immune exclusion.',
stroma:'Breites FAP-/αSMA-positives, fibroblastenreiches Stroma. αSMA kann auch Gefäßwand-/Muskelzellen markieren; keine absolute CAF-Spezifität und keine bewiesene Einzelzell-Coexpression.',
pdl1:'Auf der Progressionsbiopsie ist PD-L1 weiterhin deutlich exprimiert. Kein konkreter Score oder Assay angegeben.',
tmb:'Aus der eigenen PAN-Panel-Sequenzierung: TMB erhöht, keine konkrete mut/Mb-Angabe im Lehrfall.',
tmbPending:'Keine geeigneten aktuellen NGS-Daten der Progressionsbiopsie dokumentiert. Kein neuer TMB-Wert allein durch Rechenanforderung; historischer TMB-Befund bleibt Vorbefund.',
extra:'Kein zusätzlicher konkreter Varianten-/Markerbefund für diese Untersuchung im Lehrfall dokumentiert.',
complete:'CD8-Verteilung und FAP-/αSMA-positives Stroma ergeben zusammen ein plausibles immune-excluded Muster: T-Zellen liegen überwiegend außerhalb der Tumornester. CAF-, ECM- und Signalbarrieren können hierzu beitragen. Räumliche Assoziation allein beweist jedoch weder Kausalität noch TGF-β-Aktivierung oder T-Zell-Funktion.',
partialCd8:'Die CD8-Verteilung stützt immune exclusion; der FAP-/αSMA-Stromaphänotyp wurde noch nicht erhoben. Eine CAF-/ECM-Barriere bleibt ohne diese Ebene eine Hypothese.',
partial:'Histologie und klinischer Progress begründen die räumliche Resistenzhypothese. Ohne geeignete CD8-IHC kann die Verteilung nicht belegt werden; TME-Stromaphänotyp nicht erhoben.',
limit:'PD-L1 und TMB zeigen Potenzial bzw. Kontext, garantieren kein Ansprechen. Die Progressionsbiopsie stützt eine biologische Hypothese, beweist aber nicht die kausale Ursache der primären Resistenz. Kein allein validierter Therapieausschluss oder Companion Diagnostic. Folgetherapie anhand etablierter klinischer Kriterien; TME-gerichtete Kombinationen gegebenenfalls als Studienoption.',
resource:'Simulierte Materialreserve überschritten; Auftrag korrigieren, keine neue Analytik freigeben. Vorbefunde bleiben gültig.',
summary:'Prätherapeutische PD-L1/TMB-Befunde nicht zur Response-Garantie machen. Aktuelle räumliche CD8-Verteilung bestimmen; das TME/Stroma-Panel umfasst sowohl CD8 als auch FAP/αSMA. CAF-/Matrix-Hypothesen biologisch würdigen ohne Kausalität oder validierte Regimenselektion zu behaupten.',
turn:'Räumliche Immunbiologie und Evidenzgrenze',documents:'Klinische Unterlagen',
cd8Info:'CD8/CD3 und TIL-Verteilung: geeignet für räumliche Immunzell-Einordnung, kein Nachweis von FAP/αSMA.',
stromaInfo:'Kombinierte FAP-/αSMA-/CD8-IHC: deckt räumliche TIL-Verteilung und stromalen Phänotyp in einem Panel ab.',
tmbInfo:'Berechnung aus geeigneten aktuellen NGS-Daten. Solche Daten der Progressionsbiopsie sind bislang nicht dokumentiert.',
pdl1Info:'Prätherapeutischer Vorbefund liegt vor; Wiederholung optional, beantwortet die räumliche Resistenzfrage nicht allein.',
recommended:'Fallbezogen empfohlen',low:'Niedrige Priorität',optional:'Optional / Teilfrage',
priorLabel:'Prätherapeutischer Biomarkerbefund',progressLabel:'Progressionsbiopsie / Verlauf',cd8Label:'Räumliche CD8-IHC',stromaLabel:'Stroma-IHC FAP/αSMA',pdl1Label:'Eigene PD-L1-IHC',tmbLabel:'TMB aus eigener PAN-Analyse',pendingLabel:'TMB-Berechnung',extraLabel:'Zusatzdiagnostik',correct:'Auftrag korrigieren'
},en:{
title:'Metastatic urothelial carcinoma: resistance and spatial immune context',
order:'Resistance biology / immune microenvironment?',
opening:'68-year-old patient with metastatic urothelial carcinoma and early progression on checkpoint inhibition despite high pretreatment PD-L1 expression and increased TMB. Progression biopsy shows broad fibrotic stroma. Which spatial tests support the resistance hypothesis?',
prior:'Pretreatment results: high PD-L1, increased TMB, no MSI-H context. Specific scores, mut/Mb, assay and specimen origin not documented. Prior findings alone do not characterize the current progression biopsy.',
progress:'Early radiological progression on checkpoint inhibition. Progression biopsy: invasive tumor nests in broad fibrotic stromal septa.',
qc:'FFPE progression biopsy, 45% tumor, sufficient tissue for targeted TIL/stroma IHC.',
cd8:'Numerous CD8-positive T cells predominantly stromal/peritumoral; few intratumoral CD8 cells. Spatial pattern consistent with immune exclusion.',
stroma:'Broad FAP/αSMA-positive fibroblast-rich stroma. αSMA may also label vascular wall/muscle cells; no absolute CAF specificity or demonstrated single-cell coexpression.',
pdl1:'PD-L1 remains markedly expressed in the progression biopsy. No specific score or assay documented.',
tmb:'From own PAN panel sequencing: TMB increased, no specific mut/Mb value documented.',
tmbPending:'No suitable current NGS dataset documented for the progression biopsy. A computational order alone cannot generate a new TMB result; historical TMB remains prior evidence.',
extra:'No additional specific variant/marker finding documented for this assay in the teaching case.',
complete:'CD8 distribution together with FAP/αSMA-positive stroma supports an immune-excluded pattern: T cells predominantly outside tumor nests. CAF, ECM and signaling barriers may contribute. Spatial association alone proves neither causality, TGF-beta activation nor T-cell function.',
partialCd8:'CD8 distribution supports immune exclusion; FAP/αSMA stromal phenotype has not been assessed. A CAF/ECM barrier remains a hypothesis without this level.',
partial:'Histology and clinical progression support considering a spatial resistance hypothesis. Without appropriate CD8 IHC, distribution is not established; stromal phenotype not assessed.',
limit:'PD-L1 and TMB indicate potential/context, not guaranteed response. Progression biopsy supports a biological hypothesis but cannot alone establish causal primary resistance. No validated sole treatment-exclusion assay or companion diagnostic. Subsequent treatment based on established clinical criteria; TME-directed combinations may be trial options.',
resource:'Simulated tissue reserve exceeded; revise order, no new analytical release. Prior findings remain valid.',
summary:'Do not interpret pretreatment PD-L1/TMB as guaranteed response. Assess current spatial CD8 distribution; the TME/stroma panel contains CD8 and FAP/αSMA. Acknowledge CAF/matrix hypotheses without claiming causation or validated regimen selection.',
turn:'Spatial immune biology and evidence limits',documents:'Clinical documents',
cd8Info:'CD8/CD3 and TIL distribution: appropriate for spatial immune-cell assessment, not FAP/αSMA measurement.',
stromaInfo:'Combined FAP/αSMA/CD8 IHC: TIL distribution and stromal phenotype in one panel.',
tmbInfo:'Calculation requires suitable current NGS data, not yet documented for the progression biopsy.',
pdl1Info:'Pretreatment finding available; repeat optional but does not resolve the spatial resistance question alone.',
recommended:'Case-specific recommendation',low:'Low priority',optional:'Optional / partial question',
priorLabel:'Pretreatment biomarker report',progressLabel:'Progression biopsy / course',cd8Label:'Spatial CD8 IHC',stromaLabel:'Stroma IHC FAP/αSMA',pdl1Label:'Own PD-L1 IHC',tmbLabel:'TMB from own PAN analysis',pendingLabel:'TMB calculation',extraLabel:'Additional diagnostic tests',correct:'Revise order'
}};
const words=()=>W[de()?'de':'en'];

P.register(CASE,(c,d,lang)=>{const w=W[lang==='de'?'de':'en'];c.title=w.title;c.short=w.title;if(c.v15)c.v15.title=w.title;
const i=c.story.find(s=>s.id==='intake'),h=c.story.find(s=>s.id==='histo'),hist=c.story.find(s=>s.id==='history');
if(i?.items?.[2])i.items[2][1]=w.order;if(hist?.items?.[0])hist.items[0][1]=w.prior;
if(h?.items?.[1])h.items[1][1]=lang==='de'?'Räumliche CD8-Verteilung noch zu bestimmen.':'Spatial CD8 distribution to be determined.';
if(h?.items?.[2])h.items[2][1]=lang==='de'?'FAP/αSMA-Stromaphänotyp noch zu bestimmen.':'FAP/αSMA stromal phenotype to be assessed.';
if(h?.items?.[3])h.items[3][1]=lang==='de'?'Räumliche Immunzellverteilung und stromales Mikromilieu charakterisieren.':'Characterize spatial immune-cell distribution and stromal microenvironment.';
if(c.always_findings?.[1])c.always_findings[1][1]=w.progress;
if(c.result_sections){[w.pdl1,w.tmb,w.cd8,w.stroma].forEach((v,i)=>{if(c.result_sections[i])c.result_sections[i].result=v;});}
c.complete_interpretation=w.complete+' '+w.limit;c.partial_interpretation=w.partial;c.optimal_summary=w.summary;
if(d){d.opening_scene=w.opening;d.case_briefing=w.opening;if(d.twist){d.twist.title=w.turn;d.twist.content=w.summary;}if(d.instructor_notes)d.instructor_notes.model_answer=w.summary+' '+w.limit;
if(d.context_cards?.[1])d.context_cards[1].content=lang==='de'?'Räumliche Verteilung der CD8-Zellen ist zu untersuchen.':'Spatial CD8 distribution needs assessment.';
if(d.context_cards?.[2])d.context_cards[2].content=lang==='de'?'Stromaphänotyp ist zu untersuchen.':'Stromal phenotype needs assessment.';
}
});P.refresh(CASE);
const evidence=new WeakMap(),data=()=>state.report&&evidence.get(state.report);
function observe(){const sel=new Set(state.selected),ok=totals().sections<=16,stroma=ok&&sel.has('tme_stroma_ihc'),cd8=ok&&(stroma||sel.has('immune_context_ihc')),pdl1=ok&&sel.has('pdl1'),tmb=ok&&sel.has('broad_pan_panel'),pending=ok&&sel.has('tmb_ngs')&&!tmb,extra=ok&&[...sel].some(x=>!['he_review','immune_context_ihc','tme_stroma_ihc','pdl1','tmb_ngs'].includes(x));return{ok,cd8,stroma,pdl1,tmb,pending,extra,complete:cd8&&stroma};}
const missing=missingTests;missingTests=function(){if(!active())return missing.apply(this,arguments);return observe().cd8?[]:['tme_stroma_ihc'];};
const stat=methodStatus;methodStatus=function(id){if(!active())return stat.apply(this,arguments);const w=words();if(id==='tme_stroma_ihc')return{kind:'recommended',label:w.recommended};if(id==='immune_context_ihc')return state.selected.has('tme_stroma_ihc')?{kind:'low_value',label:w.low}:{kind:'optional',label:w.optional};if(['he_review','pdl1'].includes(id))return{kind:'optional',label:w.optional};if(['tmb_ngs','broad_pan_panel'].includes(id))return{kind:'low_value',label:w.low};return stat.apply(this,arguments);};
const rule=v15RuleRec;v15RuleRec=function(){const r=rule.apply(this,arguments);if((arguments[0]||activeCase)?.id!==CASE)return r;return {...r,recommended:['tme_stroma_ihc'],reflex_or_conditional:[],low_value_examples:[...new Set([...(r.low_value_examples||[]),'tmb_ngs','broad_pan_panel'])]};};
const score=patientScore;patientScore=function(){if(!active())return score.apply(this,arguments);const c=activeCase,e=observe();try{activeCase={...c,required_groups:c.required_groups.map(g=>({...g,tests:!e.ok?[]:g.id==='immune'?['immune_context_ihc','tme_stroma_ihc']:['tme_stroma_ihc']}))};return score.apply(this,arguments);}finally{activeCase=c;}};
const build=buildReport;buildReport=function(){if(!active())return build.apply(this,arguments);const original=activeCase,w=words(),e=observe();let r;try{activeCase=P.case(CASE)||original;r=build.apply(this,arguments);}finally{activeCase=original;}
r.kind=e.complete?'complete':'partial';r.findings=[[w.priorLabel,w.prior],[w.progressLabel,w.progress],['QC',w.qc]];
if(e.cd8)r.findings.push([w.cd8Label,w.cd8]);if(e.stroma)r.findings.push([w.stromaLabel,w.stroma]);if(e.pdl1)r.findings.push([w.pdl1Label,w.pdl1]);if(e.tmb)r.findings.push([w.tmbLabel,w.tmb]);if(e.pending)r.findings.push([w.pendingLabel,w.tmbPending]);if(e.extra)r.findings.push([w.extraLabel,w.extra]);
r.interpretation=[e.complete?w.complete:e.cd8?w.partialCd8:w.partial,w.limit];if(!e.ok)r.interpretation.push(w.resource);evidence.set(r,e);return r;};
const mb=missingButton;missingButton=function(){if(active()&&data()&&!data().ok)return '';return mb.apply(this,arguments);};
function resultText(){const r=state.report,w=words();return(r?r.interpretation:[w.partial]).map(x=>'<p>'+esc(x)+'</p>').join('');}
const twist=v17TwistBlock;v17TwistBlock=function(){if(!active())return twist.apply(this,arguments);return state.report&&state.finalized?'<div class="v17-twist"><h4>'+esc(words().turn)+'</h4>'+resultText()+'</div>':'';};
const debrief=v17DebriefBlock;v17DebriefBlock=function(){if(!active())return debrief.apply(this,arguments);if(state.step==='report'||!state.finalized)return '';return '<div class="v17-debrief"><h3>Deep-Dive Debrief</h3>'+resultText()+'<p>'+esc(words().summary)+'</p></div>';};
const exportTwist=v18TwistHtml;v18TwistHtml=function(){if(!active())return exportTwist.apply(this,arguments);return state.report?'<h2>'+esc(words().turn)+'</h2>'+resultText():'';};
const optimal=optimalSummaryText;optimalSummaryText=function(){return active()?words().summary:optimal.apply(this,arguments);};
const caps={'01_order':['MTB-Konsilanfrage','MTB referral'],'02_prior':['Prätherapeutisches Biomarkerprofil','Prior biomarker profile'],'03_timeline':['Klinischer Verlauf','Clinical course'],'04_he':['HE Progressionsbiopsie','Progression biopsy H&E'],'05_material':['Materialübersicht','Specimen inventory'],'06_cd8':['CD8-IHC','CD8 IHC'],'07_stroma':['FAP/αSMA-IHC','FAP/αSMA IHC'],'08_spatial':['Integrierte räumliche Interpretation','Integrated spatial interpretation'],'09_mtb':['Abschließende MTB-Stellungnahme','Final MTB consultation']},prelim={intake:['01_order'],history:['02_prior','03_timeline'],histo:['04_he'],material:['05_material']};
function figures(keys){if(!keys.length)return '';const lang=de()?0:1;return '<aside class="tme59-evidence"><h4>'+esc(words().documents)+'</h4><div class="tme59-grid">'+keys.map(k=>{const title=caps[k][lang],url=FOLDER+k+'.webp';return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+url+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+url+'" alt="'+esc(title)+'"></a></figure>';}).join('')+'</div></aside>';}
const content=renderContent;renderContent=function(){let html=content.apply(this,arguments);if(!active()||typeof html!=='string')return html;const w=words(),e=data();if(state.step==='order'){for(const[id,info]of[['immune_context_ihc',w.cd8Info],['tme_stroma_ihc',w.stromaInfo],['tmb_ngs',w.tmbInfo],['pdl1',w.pdl1Info]]){const start=html.indexOf("toggleTest('"+id+"')");if(start<0)continue;const end=html.indexOf('</label>',start);if(end<0)continue;const part=html.slice(start,end).replace(/(<div class="small muted(?: method-info)?">)[\s\S]*?(<\/div>)/,'$1'+esc(info)+'$2');html=html.slice(0,start)+part+html.slice(end);}}
let keys=[...(prelim[state.step]||[])];if(state.step==='report'&&e?.ok){if(e.cd8)keys.push('06_cd8');if(e.stroma)keys.push('07_stroma','08_spatial');}if(state.step==='mtb'&&state.finalized&&e?.complete)keys.push('09_mtb');
const correction=state.step==='report'&&e&&!e.ok?'<div class="warnbox"><p>'+esc(w.resource)+'</p><button class="btn primary" onclick="gotoStep(\'order\')">'+(de()?'Auftrag korrigieren':'Revise order')+'</button></div>':'';const more=figures(keys)+correction;if(!more)return html;const end=html.lastIndexOf('</section>');return end>=0?html.slice(0,end)+more+html.slice(end):html+more;};
const css=document.createElement('style');css.id='tme59-evidence-css';css.textContent='.tme59-evidence{margin:18px 0 4px;border-top:1px solid #d5e0e9;padding-top:10px}.tme59-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:14px}.tme59-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}.tme59-grid figcaption{font-weight:750;padding:9px 11px;background:white}.tme59-grid a{display:block}.tme59-grid img{display:block;width:100%;height:auto;object-fit:contain}.tme59-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}';document.head.appendChild(css);
})();

