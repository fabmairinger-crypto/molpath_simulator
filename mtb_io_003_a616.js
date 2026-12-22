/* A6.16 dot51: MTB_IO_003 only; independent MMR/MSI and optional TMB analysis. */
(function(){
'use strict';
const CASE='MTB_IO_003_v1_3',FOLDER='assets/mtb_io_003/',P=window.MolPathPresentationA6;
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===CASE;
const de=()=>(window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de')==='de';
const W={de:{
title:'PD-L1 CPS 25 bei mCRC – Biomarker im Entitätskontext',short:'PD-L1 und spärliches Immuninfiltrat bei mCRC',
order:'Immunonkologische Zusatzdiagnostik; PD-L1 CPS 25 extern.',
materialContext:'12 Schnitte verfügbar. Für TMB ausreichend großes, validiertes NGS-Datenset aus H2 vorhanden; TMB bislang nicht ausgewertet.',
opening:'Der Außenbefund nennt PD-L1 CPS 25. Im Tumorboard wird nach Pembrolizumab gefragt. Aktuell liegt eine lymphozytenarme Histologie vor; MMR/MSI und TMB sind offen. Welche Marker sind für die Entscheidung im mCRC tatsächlich relevant?',
prior:'PD-L1 CPS 25 im Außenbefund, überwiegend durch PD-L1-positive Immunzellen an Nekrose-/Stromagrenzen mitgetragen. CPS ist kein TPS; kein etablierter alleiniger ICI-Selektionsmarker beim mCRC.',
morph:'Mäßig differenziertes kolorektales Adenokarzinom; im Vorbefund spärliche intratumorale CD8-positive Lymphozyten.',
qc:'FFPE-Lebermetastase H2, ca. 50 % Tumor, zwölf Schnitte. Validiertes TMB-Datenset H2 vorhanden, TMB-Auswertung separat.',
mmr:'pMMR: nukleäre Expression der vier MMR-Proteine MLH1, PMS2, MSH2 und MSH6 erhalten.',
msi:'MSS – mikrosatellitenstabil im eigenen validierten MSI-Assay.',
tmb:'TMB 4 Mut/Mb, niedrig, aus geeignetem validierten NGS-Datenset.',
pdl1:'Eigene PD-L1-IHC bestätigt CPS 25. Kein etablierter alleiniger Selektionsmarker beim mCRC.',
cd8:'Eigene Kontext-IHC bestätigt spärliche intratumorale CD8-positive Lymphozyten.',
colon:'Colon-DNA-NGS ist in dieser Konfiguration nicht als MSI- oder TMB-validiert dokumentiert. Keine zusätzlichen Variantenbefunde im Lehrfall dokumentiert.',
complete:'MMR-IHC und MSI-Testung zeigen pMMR/MSS. Der externe CPS 25 ist real, aber kein Ersatz für die CRC-spezifische Biomarkerhierarchie. TMB ist ergänzend; nur tatsächlich erhobenen Wert angeben.',
partial:'Teilbefund: aktuelle Aussage auf vorliegende und tatsächlich untersuchte Marker begrenzt.',
noMmr:'MMR-Proteinexpression nicht untersucht.',noMsi:'Molekularer MSI-Status nicht erhoben.',noTmb:'TMB nicht ausgewertet; optionaler zusätzlicher Kontext.',
reg:'Beim mCRC ist dMMR/MSI-H der etablierte ICI-Selektionskontext. Pembrolizumab bzw. Nivolumab/Ipilimumab gemäß EU-Zulassung und Therapielinie. CPS 25 allein begründet keine etablierte PD-1-Monotherapie. MSS bedeutet keine absolute Resistenz; experimentelle ICI-Kombinationen getrennt von Standardoptionen bewerten.',
material:'Zwölf verfügbare Schnitte überschritten. Aus diesem Material kein vollständiger Lauf ableitbar; fokussierte Anforderung oder weitere Materialgewinnung klären.',
pan:'PAN mit MMR-IHC benötigt zwölf Schnitte und überschreitet das didaktische Kosten-/TAT-Ziel. Fokussierte MMR-IHC + MSI braucht sechs Schnitte; TMB aus vorhandenen Daten optional.',
summary:'PD-L1 CPS als entitätsspezifischen Kontextbefund einordnen; MMR-IHC und validierte MSI-Analyse priorisieren. TMB nur ergänzend aus geeigneten vorhandenen Daten; spärliches CD8-Infiltrat im Vorbefund berücksichtigen. Keine etablierte ICI-Monotherapie allein aus CPS ableiten.',
turn:'CPS und entitätsspezifische Evidenz',documents:'Klinische Unterlagen',
priority:'MMR-IHC und validierte MSI-Analyse priorisieren.',
tmbInfo:'Berechnung aus vorhandenem validierten Datensatz H2; keine neuen Schnitte erforderlich; optional.',
pdl1Info:'CPS 25 bereits extern dokumentiert; Wiederholung optional.',
cd8Info:'Spärliches CD8-Infiltrat bereits im Vorbefund dokumentiert; eigene Kontext-IHC optional.',
recommended:'Fallbezogen empfohlen',optional:'Optional / Kontext',low:'Niedrige Priorität',priorLabel:'PD-L1-Vorbefund',mmrLabel:'Eigene MMR-IHC',msiLabel:'Eigene MSI-Analyse',tmbLabel:'TMB-Auswertung',pdl1Label:'Eigene PD-L1-IHC',cd8Label:'Eigene CD8-IHC',colonLabel:'Colon-DNA-NGS'
},en:{
title:'PD-L1 CPS 25 in mCRC – entity-specific biomarker context',short:'PD-L1 and sparse immune infiltrate in mCRC',
order:'Additional immuno-oncology testing; external PD-L1 CPS 25.',
materialContext:'12 sections available. Adequately sized validated NGS dataset from H2 already available for TMB; TMB not yet calculated.',
opening:'The external report states PD-L1 CPS 25. Pembrolizumab is discussed at the MTB. Histology is lymphocyte-poor; MMR/MSI and TMB are unresolved. Which biomarkers are actually relevant in mCRC?',
prior:'External PD-L1 CPS 25, predominantly contributed by PD-L1-positive immune cells at necrosis/stromal interfaces. CPS is not TPS or an established standalone ICI selection marker in mCRC.',
morph:'Moderately differentiated colorectal adenocarcinoma; sparse intratumoral CD8-positive lymphocytes in prior findings.',
qc:'FFPE liver metastasis H2, approximately 50% tumor, twelve sections. Validated H2 TMB dataset available, separate analysis pending.',
mmr:'pMMR: retained nuclear expression of MLH1, PMS2, MSH2 and MSH6.',
msi:'MSS – microsatellite stable in the own validated MSI assay.',
tmb:'TMB 4 mut/Mb, low, from suitable validated NGS data.',
pdl1:'Own PD-L1 IHC confirms CPS 25. Not an established standalone selection marker in mCRC.',
cd8:'Own context IHC confirms sparse intratumoral CD8-positive lymphocytes.',
colon:'Colon DNA NGS configuration is not documented as MSI- or TMB-validated. No additional variant findings documented in this teaching case.',
complete:'MMR IHC and MSI testing establish pMMR/MSS. The prior CPS 25 is real but cannot replace the CRC-specific biomarker hierarchy. TMB is supplementary; report only an actually obtained value.',
partial:'Partial report: interpretation limited to existing and actually tested markers.',
noMmr:'MMR protein expression not examined.',noMsi:'Molecular MSI status not assessed.',noTmb:'TMB not calculated; optional additional context.',
reg:'In mCRC, dMMR/MSI-H is the established ICI selection context. Pembrolizumab or nivolumab/ipilimumab per EU indication and treatment line. CPS 25 alone does not establish a PD-1 monotherapy indication. MSS is not absolute resistance; distinguish experimental ICI combinations from standard options.',
material:'Twelve available sections exceeded. No complete run can be inferred from this material; revise the order or clarify additional tissue.',
pan:'Pan panel plus MMR IHC requires twelve sections and exceeds the didactic cost/TAT goals. Focused MMR IHC plus MSI needs six sections; TMB from existing data is optional.',
summary:'Interpret PD-L1 CPS by entity; prioritize MMR IHC and validated MSI. TMB is supplementary from suitable existing data; consider sparse CD8 infiltration in the prior report. No established ICI monotherapy based on CPS alone.',
turn:'CPS and entity-specific evidence',documents:'Clinical documents',
priority:'Prioritize MMR IHC and validated MSI.',
tmbInfo:'Calculate from existing validated H2 dataset; no additional sections required; optional.',
pdl1Info:'CPS 25 already documented externally; repeat optional.',
cd8Info:'Sparse CD8 infiltrate already documented; own context IHC optional.',
recommended:'Case-specific recommendation',optional:'Optional / contextual',low:'Low priority',priorLabel:'Prior PD-L1 report',mmrLabel:'Own MMR IHC',msiLabel:'Own MSI assay',tmbLabel:'TMB analysis',pdl1Label:'Own PD-L1 IHC',cd8Label:'Own CD8 IHC',colonLabel:'Colon DNA NGS'
}};
const words=()=>W[de()?'de':'en'];
P.register(CASE,(c,d,lang)=>{const w=W[lang==='de'?'de':'en'];c.title=w.title;c.short=w.short;if(c.v15)c.v15.title=w.title;const m=P.meta(CASE);if(m)m.title=w.title;const intake=c.story.find(s=>s.id==='intake'),material=c.story.find(s=>s.id==='material');if(intake?.items?.[2])intake.items[2][1]=w.order;if(material?.items?.[2])material.items[2][1]=w.materialContext;
 if(c.result_sections?.[0])c.result_sections[0].result=w.mmr;if(c.result_sections?.[1])c.result_sections[1].result=w.msi;
 c.complete_interpretation=w.complete+' '+w.reg;c.partial_interpretation=w.partial;c.optimal_summary=w.summary;
 if(d){d.opening_scene=w.opening;if(d.twist){d.twist.title=w.turn;d.twist.content=w.summary;}if(d.instructor_notes)d.instructor_notes.model_answer=w.summary+' '+w.reg;
 const cc=d.context_cards?.[2];if(cc)cc.content=lang==='de'?'Spärliches CD8-Infiltrat; TMB-Auswertung optional.':'Sparse CD8 infiltration; TMB evaluation optional.';
 const g=d.reasoning_gate_upgrade?.find(x=>x.id==='mss_pdl1');if(g)g.prompt=lang==='de'?'Angenommen, bei CPS 25 ergeben die Zusatzuntersuchungen pMMR/MSS und niedrige TMB. Was ist die sauberste Aussage?':'Suppose additional tests show pMMR/MSS and low TMB at CPS 25. What is the best interpretation?';
 }
});P.refresh(CASE);
const evidence=new WeakMap(),data=()=>state.report&&evidence.get(state.report);
function observe(){const t=totals(),ok=t.sections<=12,sel=new Set(state.selected),has=x=>ok&&sel.has(x),mmr=has('mmr_ihc'),msi=has('msi_pcr_ngs')||has('broad_pan_panel'),tmb=has('tmb_ngs')||has('broad_pan_panel');return {ok,mmr,msi,tmb,cd8:has('immune_context_ihc'),pdl1:has('pdl1'),colon:has('colon_ngs_panel'),pan:sel.has('broad_pan_panel'),complete:mmr&&msi};}
const missing=missingTests;missingTests=function(){if(!active())return missing.apply(this,arguments);let e=observe(),out=[];if(!e.mmr)out.push('mmr_ihc');if(!e.msi)out.push('msi_pcr_ngs');return out;};
const score=patientScore;patientScore=function(){if(!active())return score.apply(this,arguments);const c=activeCase,e=observe();try{activeCase={...c,budget:{...c.budget,sections_max:12},required_groups:c.required_groups.map(g=>({...g,tests:e.ok?(g.id==='msi'?['msi_pcr_ngs','broad_pan_panel']:[...g.tests]):[]}))};return score.apply(this,arguments);}finally{activeCase=c;}};
const warn=warnings;warnings=function(){if(!active())return warn.apply(this,arguments);const c=activeCase;try{activeCase={...c,budget:{...c.budget,sections_max:12}};return warn.apply(this,arguments);}finally{activeCase=c;}};
const stat=methodStatus;methodStatus=function(id){if(!active())return stat.apply(this,arguments);const w=words();if(['mmr_ihc','msi_pcr_ngs'].includes(id))return{kind:'recommended',label:w.recommended};if(['pdl1','tmb_ngs','immune_context_ihc'].includes(id))return{kind:'optional',label:w.optional};if(['colon_ngs_panel','broad_pan_panel'].includes(id))return{kind:'low_value',label:w.low};return stat.apply(this,arguments);};
const rule=v15RuleRec;v15RuleRec=function(){const r=rule.apply(this,arguments);if((arguments[0]||activeCase)?.id!==CASE)return r;return {...r,recommended:['mmr_ihc','msi_pcr_ngs'],low_value_examples:[...new Set([...(r.low_value_examples||[]).filter(x=>!['tmb_ngs','immune_context_ihc'].includes(x)),'colon_ngs_panel','broad_pan_panel'])]};};
const build=buildReport;buildReport=function(){if(!active())return build.apply(this,arguments);const original=activeCase,w=words(),e=observe();let r;try{activeCase=P.case(CASE)||original;r=build.apply(this,arguments);}finally{activeCase=original;}
 r.kind=e.complete?'complete':'partial';r.findings=[[w.priorLabel,w.prior],['Morphologie',w.morph],['QC',w.qc]];
 if(e.mmr)r.findings.push([w.mmrLabel,w.mmr]);if(e.msi)r.findings.push([w.msiLabel,w.msi]);if(e.tmb)r.findings.push([w.tmbLabel,w.tmb]);if(e.pdl1)r.findings.push([w.pdl1Label,w.pdl1]);if(e.cd8)r.findings.push([w.cd8Label,w.cd8]);if(e.colon)r.findings.push([w.colonLabel,w.colon]);
 r.interpretation=[e.complete?w.complete:w.partial];if(!e.ok)r.interpretation.push(w.material);else{if(!e.mmr)r.interpretation.push(w.noMmr);if(!e.msi)r.interpretation.push(w.noMsi);if(!e.tmb)r.interpretation.push(w.noTmb);}
 if(e.pan)r.interpretation.push(w.pan);r.interpretation.push(w.reg);evidence.set(r,e);return r;};
const mb=missingButton;missingButton=function(){if(active()&&data()&&!data().ok)return '';return mb.apply(this,arguments);};
function resultText(){const r=state.report,w=words();return (r?r.interpretation:[w.partial]).map(x=>'<p>'+esc(x)+'</p>').join('');}
const twist=v17TwistBlock;v17TwistBlock=function(){if(!active())return twist.apply(this,arguments);return state.report&&state.finalized?'<div class="v17-twist"><h4>'+esc(words().turn)+'</h4>'+resultText()+'</div>':'';};
const debrief=v17DebriefBlock;v17DebriefBlock=function(){if(!active())return debrief.apply(this,arguments);if(state.step==='report'||!state.finalized)return '';return '<div class="v17-debrief"><h3>Deep-Dive Debrief</h3>'+resultText()+'<p>'+esc(words().summary)+'</p></div>';};
const exportTwist=v18TwistHtml;v18TwistHtml=function(){if(!active())return exportTwist.apply(this,arguments);return state.report?'<h2>'+esc(words().turn)+'</h2>'+resultText():'';};
const optimal=optimalSummaryText;optimalSummaryText=function(){return active()?words().summary:optimal.apply(this,arguments);};
const caps={'01_order':['Anforderungsschein','Referral form'],'02_ct':['CT Leber','Liver CT'],'03_he_cd8':['HE / CD8-Vorbefund','H&E / prior CD8'],'04_pdl1_prior':['Externer PD-L1-Vorbefund','External prior PD-L1'],'05_material':['Material- und Datenprüfung','Specimen/data assessment'],'06_mmr':['MMR-IHC','MMR IHC'],'07_msi':['MSI-Befund','MSI result'],'08_tmb':['TMB-Auswertung','TMB analysis'],'09_mtb':['Integrierter MTB-Befund','Integrated MTB report']},prelim={intake:['01_order'],history:['02_ct'],histo:['03_he_cd8','04_pdl1_prior'],material:['05_material']};
function figures(keys){if(!keys.length)return '';const lang=de()?0:1;return '<aside class="io51-evidence"><h4>'+esc(words().documents)+'</h4><div class="io51-grid">'+keys.map(k=>{const title=caps[k][lang],url=FOLDER+k+'.webp';return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+url+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+url+'" alt="'+esc(title)+'"></a></figure>';}).join('')+'</div></aside>';}
const content=renderContent;renderContent=function(){let html;const c=activeCase;if(active()&&state.step==='order'){try{activeCase={...c,budget:{...c.budget,sections_max:12}};html=content.apply(this,arguments);}finally{activeCase=c;}}else html=content.apply(this,arguments);if(!active()||typeof html!=='string')return html;const w=words(),e=data();if(state.step==='order'){for(const [id,info] of [['tmb_ngs',w.tmbInfo],['pdl1',w.pdl1Info],['immune_context_ihc',w.cd8Info],['colon_ngs_panel',w.colon],['broad_pan_panel',w.pan]]){const start=html.indexOf("toggleTest('"+id+"')");if(start<0)continue;const end=html.indexOf('</label>',start);if(end<0)continue;const part=html.slice(start,end).replace(/(<div class="small muted(?: method-info)?">)[\s\S]*?(<\/div>)/,'$1'+esc(info)+'$2');html=html.slice(0,start)+part+html.slice(end);}}
 let keys=[...(prelim[state.step]||[])];if(state.step==='report'&&e?.ok){if(e.mmr)keys.push('06_mmr');if(e.msi)keys.push('07_msi');if(e.tmb)keys.push('08_tmb');}if(state.step==='mtb'&&state.finalized&&e?.complete&&e.tmb)keys.push('09_mtb');
 const correction=state.step==='report'&&e&&!e.ok?'<div class="warnbox"><p>'+esc(w.material)+'</p><button class="btn primary" onclick="gotoStep(\'order\')">'+(de()?'Auftrag korrigieren':'Revise order')+'</button></div>':'';
 const more=figures(keys)+correction;if(!more)return html;const end=html.lastIndexOf('</section>');return end>=0?html.slice(0,end)+more+html.slice(end):html+more;};
const css=document.createElement('style');css.id='io51-evidence-css';css.textContent='.io51-evidence{margin:18px 0 4px;border-top:1px solid #d5e0e9;padding-top:10px}.io51-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:14px}.io51-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}.io51-grid figcaption{font-weight:750;padding:9px 11px;background:white}.io51-grid a{display:block}.io51-grid img{display:block;width:100%;height:auto;object-fit:contain}.io51-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}';document.head.appendChild(css);
})();
