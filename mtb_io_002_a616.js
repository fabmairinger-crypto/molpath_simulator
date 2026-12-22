/* A6.16 dot50: MTB_IO_002 only; independent marker evidence and TME context. */
(function(){
'use strict';
const CASE='MTB_IO_002_v1_3',FOLDER='assets/mtb_io_002/',P=window.MolPathPresentationA6;
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===CASE;
const de=()=>(window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de')==='de';
const W={de:{
order:'Immunonkologische Zusatzdiagnostik zur Therapieplanung; PD-L1 TPS 15 % extern.',
materialContext:'Zehn Schnitte; fokussierte IHC und DNA-basierte Zusatzdiagnostik möglich. Für TMB ausreichend großes, validiertes NGS-Datenset aus M4 bereits vorhanden; TMB bislang nicht ausgewertet.',
prior:'Externer PD-L1 TPS 15 %, technisch plausibler Vorbefund. Keine ausreichende Indikation für PD-1-Monotherapie beim PDAC.',
morph:'Desmoplastisches PDAC mit wenig intratumoralen Lymphozyten; Immunzellen überwiegend stromal/peritumoral.',
qc:'Block M4, ca. 35 % Tumor nach Makrodissektion; zehn Schnitte verfügbar. Validiertes TMB-Datenset M4 vorhanden, Auswertung separat.',
mmr:'pMMR: nukleäre Expression der vier MMR-Proteine MLH1, PMS2, MSH2 und MSH6 erhalten.',
msi:'MSS – mikrosatellitenstabil im eigenen validierten MSI-Assay.',
tmb:'TMB 3,2 Mut/Mb, niedrig, aus geeignetem validierten NGS-Datenset.',
pdl1:'Eigene PD-L1-IHC bestätigt TPS 15 %; kein ausreichender Selektionsmarker beim PDAC.',
cd8:'CD8-positive T-Zellen spärlich und überwiegend stromal/peritumoral, nur wenige in Tumorzellnestern.',
stroma:'Fibroblastenreiche desmoplastische Stromazonen, durch FAP/αSMA illustriert; im CD8-Kontext lymphozytenarmes immune-excluded Muster.',
complete:'Lehrfallpaket vollständig: IO-Biomarker und räumlicher Immun-/Stromakontext integriert. Nur tatsächlich erhobene MMR-Proteinexpression bzw. MSI und TMB als Befund ausgeben.',
partial:'Teilbefund: aktuelle Aussage auf vorliegende und tatsächlich untersuchte Marker begrenzt.',
noMmr:'MMR-Proteinexpression nicht untersucht.',noMsi:'Molekularer MSI-Status nicht erhoben.',noTmb:'TMB bisher nicht ausgewertet.',noContext:'Räumlicher Kontext morphologisch beschrieben; keine eigene ergänzende Immun-/Stroma-IHC.',
tme:'Das lymphozytenarme/immune-excluded, desmoplastische Muster ist eine plausible mechanistische Erklärung, kein Kausalitätsnachweis einer CAF-Barriere, kein validierter Therapie-Selektions- oder Ausschlusstest.',
reg:'PD-L1 TPS 15 % allein begründet beim PDAC keine zugelassene PD-1-Monotherapie. Die EU-Zulassung von Pembrolizumab ist für MSI-H/dMMR auf bestimmte Entitäten begrenzt (PDAC nicht erfasst); keine tumoragnostische TMB-Zulassung in der EU. USA: seit Oktober 2026 TMB-H ≥ 13 Mut/Mb unter den jeweiligen Indikationsvoraussetzungen. Etablierte PDAC-Strategien bzw. Studien/Off-label-Optionen getrennt bewerten.',
material:'Zehn verfügbare Schnitte überschritten. Aus diesem Material kein vollständiger Lauf ableitbar; fokussierte Anforderung oder weitere Materialgewinnung klären.',
pan:'PAN (acht Schnitte) plus Immun-/Stroma-IHC (drei Schnitte) überschreitet die zehn verfügbaren Schnitte. Vorhandenes TMB-Datenset nutzen.',
summary:'PD-L1-Vorbefund entitätsspezifisch einordnen; MMR-IHC oder validierte MSI-Analyse, TMB aus vorhandenen geeigneten NGS-Daten und räumlichen TME-Kontext im Lehrfall ergänzen. Klinisch ist TME-IHC explorativ und nicht obligatorisch.',
turn:'Checkpoint-Expression und räumliche Immunität',documents:'Klinische Unterlagen',
priority:'MMR/MSI priorisieren; TMB ergänzend im vorhandenen validierten Datensatz auswerten.',
tmbInfo:'Berechnung aus vorhandenem validierten Datensatz M4; keine neuen Schnitte erforderlich.',
tmeInfo:'Explorative Kontext-IHC, im Lehrfall zur mechanistischen Einordnung; kein Companion Diagnostic.',pdl1Info:'Technisch plausibler TPS-15%-Vorbefund bereits vorhanden. Wiederholung optional.',
recommended:'Fallbezogen empfohlen',optional:'Optional / Kontext',priorLabel:'PD-L1-Vorbefund',mmrLabel:'Eigene MMR-IHC',msiLabel:'Eigene MSI-Analyse',tmbLabel:'TMB-Auswertung',pdl1Label:'Eigene PD-L1-IHC',cd8Label:'CD8-Immuninfiltrat',stromaLabel:'Stromakontext'
},en:{
order:'Additional immuno-oncology testing for treatment planning; external PD-L1 TPS 15%.',
materialContext:'Ten sections; focused IHC and DNA testing possible. Adequately sized validated NGS dataset from M4 already available for TMB; TMB not yet calculated.',
prior:'External PD-L1 TPS 15%, technically plausible prior result. Insufficient indication for PD-1 monotherapy in PDAC.',
morph:'Desmoplastic PDAC with few intratumoral lymphocytes; immune cells predominantly stromal/peritumoral.',
qc:'Block M4, approximately 35% tumor after macrodissection; ten sections available. Validated M4 TMB dataset available, separate analysis pending.',
mmr:'pMMR: retained nuclear expression of MLH1, PMS2, MSH2 and MSH6.',
msi:'MSS – microsatellite stable in the own validated MSI assay.',
tmb:'TMB 3.2 mut/Mb, low, from suitable validated NGS data.',
pdl1:'Own PD-L1 IHC confirms TPS 15%; not sufficient as a selection marker in PDAC.',
cd8:'Sparse CD8-positive T cells predominantly stromal/peritumoral; few enter tumor nests.',
stroma:'Fibroblast-rich desmoplastic stroma illustrated by FAP/alpha-SMA; in CD8 context a lymphocyte-poor immune-excluded pattern.',
complete:'Teaching package complete: IO biomarkers and spatial immune/stromal context integrated. Report only the actually obtained MMR protein expression or MSI and TMB results.',
partial:'Partial report: interpretation limited to existing and actually tested markers.',
noMmr:'MMR protein expression not examined.',noMsi:'Molecular MSI status not assessed.',noTmb:'TMB not yet calculated.',noContext:'Spatial context described morphologically; no own additional immune/stromal IHC.',
tme:'Lymphocyte-poor/immune-excluded desmoplastic pattern is a plausible mechanistic explanation, not proof of causal CAF barrier, not a validated treatment selection or exclusion test.',
reg:'PD-L1 TPS 15% alone is not an approved PD-1 monotherapy indication in PDAC. EU pembrolizumab MSI-H/dMMR indications are entity-specific (not PDAC); no tumor-agnostic EU TMB indication. USA: as of October 2026 TMB-H ≥ 13 mut/Mb subject to indicated conditions. Evaluate standard PDAC strategies and trials/off-label options separately.',
material:'Ten available sections exceeded. No complete run can be inferred from this material; revise the order or clarify additional tissue.',
pan:'Pan panel (eight sections) plus immune/stromal IHC (three) exceeds ten available sections. Use the existing TMB dataset.',
summary:'Interpret the prior PD-L1 result by entity; complement with MMR IHC or validated MSI, TMB from suitable existing NGS data, and spatial TME context in this teaching case. Clinical TME IHC remains exploratory and not mandatory.',
turn:'Checkpoint expression and spatial immunity',documents:'Clinical documents',
priority:'Prioritize MMR/MSI; calculate TMB from the existing validated dataset as an adjunct.',
tmbInfo:'Calculate from existing validated M4 dataset; no additional sections required.',
tmeInfo:'Exploratory context IHC for mechanistic interpretation in the teaching case; not a companion diagnostic.',pdl1Info:'Technically plausible TPS 15% prior report already available. Repeat optional.',
recommended:'Case-specific recommendation',optional:'Optional / contextual',priorLabel:'Prior PD-L1 report',mmrLabel:'Own MMR IHC',msiLabel:'Own MSI assay',tmbLabel:'TMB analysis',pdl1Label:'Own PD-L1 IHC',cd8Label:'CD8 infiltrate',stromaLabel:'Stromal context'
}};
const words=()=>W[de()?'de':'en'];
P.register(CASE,(c,d,lang)=>{const w=W[lang==='de'?'de':'en'];const intake=c.story.find(s=>s.id==='intake'),material=c.story.find(s=>s.id==='material');if(intake?.items?.[2])intake.items[2][1]=w.order;if(material?.items?.[2])material.items[2][1]=w.materialContext;
 if(c.result_sections){const results=[w.priority,w.tmb,w.pdl1,w.cd8,w.stroma];c.result_sections.forEach((s,i)=>{if(results[i])s.result=results[i];});}
 c.complete_interpretation=w.complete+' '+w.tme+' '+w.reg;c.partial_interpretation=w.partial;c.optimal_summary=w.summary;
 if(d){if(d.twist){d.twist.title=w.turn;d.twist.content=w.summary;}if(d.instructor_notes)d.instructor_notes.model_answer=w.summary+' '+w.tme+' '+w.reg;
 const cc=d.context_cards?.[2];if(cc){cc.content=w.priority;cc.teaching_point=w.tme;}
 }
});P.refresh(CASE);
const evidence=new WeakMap(),data=()=>state.report&&evidence.get(state.report);
function observe(){const t=totals(),ok=t.sections<=10,sel=new Set(state.selected),has=x=>ok&&sel.has(x),mmr=has('mmr_ihc'),msi=has('msi_pcr_ngs')||has('broad_pan_panel'),tmb=has('tmb_ngs')||has('broad_pan_panel'),stroma=has('tme_stroma_ihc'),cd8=has('immune_context_ihc')||stroma;return {ok,mmr,msi,tmb,stroma,cd8,pdl1:has('pdl1'),pan:sel.has('broad_pan_panel'),complete:(mmr||msi)&&tmb&&cd8};}
const missing=missingTests;missingTests=function(){if(!active())return missing.apply(this,arguments);let e=observe(),out=[];if(!e.mmr&&!e.msi)out.push('msi_pcr_ngs');if(!e.tmb)out.push('tmb_ngs');if(!e.cd8)out.push('immune_context_ihc');return out;};
const score=patientScore;patientScore=function(){if(!active())return score.apply(this,arguments);const c=activeCase,e=observe();try{activeCase={...c,budget:{...c.budget,sections_max:10},required_groups:[{id:'validated_io',tests:e.ok?['mmr_ihc','msi_pcr_ngs','broad_pan_panel']:[]},{id:'tmb_context',tests:e.ok?['tmb_ngs','broad_pan_panel']:[]},{id:'tme',tests:e.ok?['immune_context_ihc','tme_stroma_ihc']:[]}]};return score.apply(this,arguments);}finally{activeCase=c;}};
const warn=warnings;warnings=function(){if(!active())return warn.apply(this,arguments);const c=activeCase;try{activeCase={...c,budget:{...c.budget,sections_max:10}};return warn.apply(this,arguments);}finally{activeCase=c;}};
const stat=methodStatus;methodStatus=function(id){if(!active())return stat.apply(this,arguments);const w=words();if(['mmr_ihc','msi_pcr_ngs','tmb_ngs','immune_context_ihc','tme_stroma_ihc'].includes(id))return{kind:'recommended',label:w.recommended};if(['pdl1','broad_pan_panel'].includes(id))return{kind:'optional',label:w.optional};return stat.apply(this,arguments);};
const rule=v15RuleRec;v15RuleRec=function(){const r=rule.apply(this,arguments);if((arguments[0]||activeCase)?.id!==CASE)return r;return {...r,recommended:['mmr_ihc','msi_pcr_ngs','tmb_ngs','immune_context_ihc','tme_stroma_ihc']};};
const build=buildReport;buildReport=function(){if(!active())return build.apply(this,arguments);const original=activeCase,w=words(),e=observe();let r;try{activeCase=P.case(CASE)||original;r=build.apply(this,arguments);}finally{activeCase=original;}
 r.kind=e.complete?'complete':'partial';r.findings=[[w.priorLabel,w.prior],['Morphologie',w.morph],['QC',w.qc]];
 if(e.mmr)r.findings.push([w.mmrLabel,w.mmr]);if(e.msi)r.findings.push([w.msiLabel,w.msi]);if(e.tmb)r.findings.push([w.tmbLabel,w.tmb]);if(e.pdl1)r.findings.push([w.pdl1Label,w.pdl1]);if(e.cd8)r.findings.push([w.cd8Label,w.cd8]);if(e.stroma)r.findings.push([w.stromaLabel,w.stroma]);
 r.interpretation=[e.complete?w.complete:w.partial];if(!e.ok)r.interpretation.push(w.material);else{if(!e.mmr)r.interpretation.push(w.noMmr);if(!e.msi)r.interpretation.push(w.noMsi);if(!e.tmb)r.interpretation.push(w.noTmb);if(!e.cd8)r.interpretation.push(w.noContext);}
 if(e.pan)r.interpretation.push(w.pan);r.interpretation.push(w.tme,w.reg);evidence.set(r,e);return r;};
const mb=missingButton;missingButton=function(){if(active()&&data()&&(!data().ok||data().pan&&!data().cd8))return '';return mb.apply(this,arguments);};
function resultText(){const r=state.report,w=words();return (r?r.interpretation:[w.partial]).map(x=>'<p>'+esc(x)+'</p>').join('');}
const twist=v17TwistBlock;v17TwistBlock=function(){if(!active())return twist.apply(this,arguments);return state.report&&state.finalized?'<div class="v17-twist"><h4>'+esc(words().turn)+'</h4>'+resultText()+'</div>':'';};
const debrief=v17DebriefBlock;v17DebriefBlock=function(){if(!active())return debrief.apply(this,arguments);if(state.step==='report'||!state.finalized)return '';return '<div class="v17-debrief"><h3>Deep-Dive Debrief</h3>'+resultText()+'<p>'+esc(words().summary)+'</p></div>';};
const exportTwist=v18TwistHtml;v18TwistHtml=function(){if(!active())return exportTwist.apply(this,arguments);return state.report?'<h2>'+esc(words().turn)+'</h2>'+resultText():'';};
const optimal=optimalSummaryText;optimalSummaryText=function(){return active()?words().summary:optimal.apply(this,arguments);};
const caps={'01_order':['Anforderungsschein','Referral form'],'02_ct':['CT Leber','Liver CT'],'03_he':['HE / Desmoplasie','H&E / desmoplasia'],'04_pdl1_prior':['Externer PD-L1-Vorbefund','External prior PD-L1'],'05_material':['Material- und Datenprüfung','Specimen/data assessment'],'06_mmr':['MMR-IHC','MMR IHC'],'07_msi':['MSI-Befund','MSI result'],'08_tmb':['TMB-Auswertung','TMB analysis'],'09a_cd8':['CD8-Immuninfiltrat','CD8 infiltrate'],'09b_stroma':['FAP / αSMA Stroma','FAP / alpha-SMA stroma'],'10_mtb':['Integrierter MTB-Befund','Integrated MTB report']},prelim={intake:['01_order'],history:['02_ct'],histo:['03_he','04_pdl1_prior'],material:['05_material']};
function figures(keys){if(!keys.length)return '';const lang=de()?0:1;return '<aside class="io50-evidence"><h4>'+esc(words().documents)+'</h4><div class="io50-grid">'+keys.map(k=>{const title=caps[k][lang],url=FOLDER+k+'.webp';return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+url+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+url+'" alt="'+esc(title)+'"></a></figure>';}).join('')+'</div></aside>';}
const content=renderContent;renderContent=function(){let html;const c=activeCase;if(active()&&state.step==='order'){try{activeCase={...c,budget:{...c.budget,sections_max:10}};html=content.apply(this,arguments);}finally{activeCase=c;}}else html=content.apply(this,arguments);if(!active()||typeof html!=='string')return html;const w=words(),e=data();if(state.step==='order'){for(const [id,info] of [['tmb_ngs',w.tmbInfo],['pdl1',w.pdl1Info],['immune_context_ihc',w.tmeInfo],['tme_stroma_ihc',w.tmeInfo],['broad_pan_panel',w.pan]]){const start=html.indexOf("toggleTest('"+id+"')");if(start<0)continue;const end=html.indexOf('</label>',start);if(end<0)continue;const part=html.slice(start,end).replace(/(<div class="small muted(?: method-info)?">)[\s\S]*?(<\/div>)/,'$1'+esc(info)+'$2');html=html.slice(0,start)+part+html.slice(end);}}
 let keys=[...(prelim[state.step]||[])];if(state.step==='report'&&e?.ok){if(e.mmr)keys.push('06_mmr');if(e.msi)keys.push('07_msi');if(e.tmb)keys.push('08_tmb');if(e.cd8)keys.push('09a_cd8');if(e.stroma)keys.push('09b_stroma');}if(state.step==='mtb'&&state.finalized&&e?.complete&&e.mmr&&e.msi)keys.push('10_mtb');
 const correction=state.step==='report'&&e&&(!e.ok||e.pan&&!e.cd8)?'<div class="warnbox"><p>'+esc(e.ok?w.pan:w.material)+'</p><button class="btn primary" onclick="gotoStep(\'order\')">'+(de()?'Auftrag korrigieren':'Revise order')+'</button></div>':'';
 const more=figures(keys)+correction;if(!more)return html;const end=html.lastIndexOf('</section>');return end>=0?html.slice(0,end)+more+html.slice(end):html+more;};
const css=document.createElement('style');css.id='io50-evidence-css';css.textContent='.io50-evidence{margin:18px 0 4px;border-top:1px solid #d5e0e9;padding-top:10px}.io50-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:14px}.io50-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}.io50-grid figcaption{font-weight:750;padding:9px 11px;background:white}.io50-grid a{display:block}.io50-grid img{display:block;width:100%;height:auto;object-fit:contain}.io50-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}';document.head.appendChild(css);
})();
