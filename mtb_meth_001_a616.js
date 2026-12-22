/* A6.16 dot55: MTB_METH_001 only. Existing screening evidence; targeted MLH1 reflex. */
(function(){
'use strict';
const CASE='MTB_METH_001_v1_3',FOLDER='assets/mtb_meth_001/',P=window.MolPathPresentationA6;
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===CASE;
const de=()=>(window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de')==='de';
const W={de:{
title:'MSI-H-CRC mit MLH1/PMS2-Verlust: Lynch-Reflexdiagnostik',
order:'MLH1-Promotormethylierung? Ergänzende Lynch-Abklärung.',
opening:'71-jährige Patientin mit rechtsseitigem MSI-H-Kolonkarzinom und MLH1/PMS2-Verlust. BRAF p.V600E ist im Vorbefund nicht nachweisbar. Die Ursache der MLH1-Inaktivierung ist reflexdiagnostisch zu klären.',
priorMmr:'Archivierter valider Screeningbefund: MLH1/PMS2-Verlust bei erhaltener MSH2/MSH6-Expression (dMMR).',
priorMsi:'Archivierter valider molekularer Screeningbefund: MSI-H.',
priorBraf:'BRAF negativ (p.V600E nicht nachweisbar), kein vollständiger BRAF-Wildtyp-Nachweis und kein Lynch-Beweis.',
qc:'FFPE-Kolonresektat, hoher Tumoranteil, für gezielten MLH1-Methylierungsassay geeignet.',
methyl:'Deutliche MLH1-Promotor-Hypermethylierung im eigenen validierten Tumorassay nachweisbar.',
repeatMmr:'Eigene Wiederholungs-IHC: MLH1/PMS2-Verlust, MSH2/MSH6 erhalten; bestätigt den Vorbefund.',
repeatMsi:'Eigener validierter MSI-Assay: MSI-H bestätigt.',
repeatBraf:'Eigene Untersuchung: BRAF p.V600E nicht nachweisbar. Keine vollständige BRAF-Wildtyp-Aussage.',
colon:'Colon-DNA-NGS ist im Katalog nicht als MSI-fähig ausgewiesen. Kein eigener MSI-Befund daraus ableitbar.',
other:'Kein ergänzender konkreter Varianten- oder Markerbefund für diese Untersuchung im Lehrfall dokumentiert.',
resource:'Simulierte Materialreserve überschritten; Auftrag korrigieren, keine neue Analytik freigeben. Vorbefunde bleiben gültig.',
ther:'Der vorliegende dMMR/MSI-H-Status ist prädiktiv relevant, unabhängig von der hereditären Ursache. Konkrete Therapie nach Stadium, Behandlungssituation und Zulassung; Stadium und Linie hier nicht dokumentiert.',
complete:'Deutliche MLH1-Promotor-Hypermethylierung spricht bei dieser 71-jährigen Patientin stark für sporadische epigenetische MLH1-Silenzierung. Kein definitiver Lynch-Ausschluss; auffällige Eigen-/Familienanamnese, junges Alter und Diskordanz können weitere humangenetische Abklärung rechtfertigen.',
partial:'Die Ursache der MLH1-Inaktivierung ist offen. Der negative BRAF-p.V600E-Vorbefund beweist kein Lynch-Syndrom. Gezielte MLH1-Promotormethylierungsanalyse ergänzen.',
summary:'Vorliegende dMMR/MSI-H- und BRAF-p.V600E-Befunde nutzen; gezielte MLH1-Promotormethylierung reflexdiagnostisch abklären. Prädiktive Bedeutung und hereditäre Ursache trennen. Tumormethylierung spricht stark für sporadische Silenzierung, ist aber kein absoluter Lynch-Ausschluss.',
turn:'Prädiktive und hereditäre Einordnung',documents:'Klinische Unterlagen',
reflexInfo:'Gezielter MLH1-Methylierungsreflex nach dokumentiertem MLH1/PMS2-Verlust und negativem BRAF-p.V600E-Vorbefund. Die Screeningbefunde liegen bereits vor.',
repeatInfo:'Bereits valider Vorbefund vorhanden; Wiederholung ohne neue Fragestellung nicht erforderlich.',
colonInfo:'CRC-DNA-NGS, kein im Katalog dokumentierter MSI-Assay; ersetzt nicht die gezielte MLH1-Promotormethylierung.',
recommended:'Gezielter Reflex empfohlen',low:'Nicht erforderlich / niedriger Wert',optional:'Optional / Kontext',
priorMmrLabel:'MMR-IHC (Vorbefund)',priorMsiLabel:'MSI (Vorbefund)',priorBrafLabel:'BRAF (Vorbefund)',methylLabel:'MLH1-Promotormethylierung (eigener Reflex)',ownMmrLabel:'Eigene MMR-IHC',ownMsiLabel:'Eigener MSI-Assay',ownBrafLabel:'Eigener BRAF-V600E-Befund',colonLabel:'Colon-DNA-NGS',extraLabel:'Zusatzdiagnostik'
},en:{
title:'MSI-H CRC with MLH1/PMS2 loss: Lynch reflex testing',
order:'MLH1 promoter methylation? Additional Lynch assessment.',
opening:'71-year-old patient with right-sided MSI-H colon cancer and MLH1/PMS2 loss. BRAF p.V600E was not detected in prior testing. Reflex testing is needed to clarify the cause of MLH1 inactivation.',
priorMmr:'Archived valid screening result: MLH1/PMS2 loss, MSH2/MSH6 retained (dMMR).',
priorMsi:'Archived valid molecular screening result: MSI-H.',
priorBraf:'BRAF negative (p.V600E not detected), not a comprehensive BRAF wild-type finding and not proof of Lynch syndrome.',
qc:'FFPE colon resection, high tumor fraction, suitable for targeted MLH1 methylation assay.',
methyl:'Marked MLH1 promoter hypermethylation detected in the own validated tumor assay.',
repeatMmr:'Own repeat IHC: MLH1/PMS2 loss, MSH2/MSH6 retained; confirms prior finding.',
repeatMsi:'Own validated MSI assay: MSI-H confirmed.',
repeatBraf:'Own assay: BRAF p.V600E not detected. No comprehensive BRAF wild-type statement.',
colon:'Colon DNA NGS is not documented as MSI-capable in the catalogue. No own MSI result inferred from it.',
other:'No additional specific variant/marker finding documented for this assay in the teaching case.',
resource:'Simulated tissue reserve exceeded; revise order, no new analytical release. Prior findings remain valid.',
ther:'Documented dMMR/MSI-H is predictively relevant regardless of hereditary cause. Specific therapy depends on stage, treatment setting and authorization; stage and line not documented here.',
complete:'Marked MLH1 promoter hypermethylation in this 71-year-old strongly supports sporadic epigenetic MLH1 silencing. Not definitive exclusion of Lynch syndrome; concerning personal/family history, unusually young age or discordance may justify further genetic assessment.',
partial:'Etiology of MLH1 inactivation remains open. Negative prior BRAF p.V600E does not establish Lynch syndrome. Add targeted MLH1 promoter methylation.',
summary:'Use established dMMR/MSI-H and BRAF p.V600E findings; perform targeted MLH1 promoter methylation reflex. Separate predictive meaning and hereditary cause. Tumor methylation strongly favors sporadic silencing but does not absolutely exclude Lynch syndrome.',
turn:'Predictive and hereditary interpretation',documents:'Clinical documents',
reflexInfo:'Targeted MLH1 methylation reflex after documented MLH1/PMS2 loss and negative prior BRAF p.V600E. Screening results already available.',
repeatInfo:'A valid prior result is available; no repeat needed without a new clinical question.',
colonInfo:'CRC DNA NGS; MSI capability not documented in catalogue; cannot replace targeted MLH1 promoter methylation.',
recommended:'Targeted reflex recommended',low:'Not required / low value',optional:'Optional / context',
priorMmrLabel:'MMR IHC (prior)',priorMsiLabel:'MSI (prior)',priorBrafLabel:'BRAF (prior)',methylLabel:'MLH1 promoter methylation (own reflex)',ownMmrLabel:'Own MMR IHC',ownMsiLabel:'Own MSI assay',ownBrafLabel:'Own BRAF V600E result',colonLabel:'Colon DNA NGS',extraLabel:'Additional diagnostic tests'
}};
const words=()=>W[de()?'de':'en'];
const methylIds=['mlh1_methylation','methylation_mlh1'];
P.register(CASE,(c,d,lang)=>{const w=W[lang==='de'?'de':'en'];c.title=w.title;c.short=w.title;if(c.v15)c.v15.title=w.title;
const intake=c.story.find(s=>s.id==='intake'),hist=c.story.find(s=>s.id==='history'),mat=c.story.find(s=>s.id==='material');
if(intake?.items?.[2])intake.items[2][1]=w.order;if(hist?.items?.[2])hist.items[2][1]=w.priorMmr+' '+w.priorMsi+' '+w.priorBraf;
if(hist?.items?.[3])hist.items[3][1]=lang==='de'?'Negatives BRAF-p.V600E-Ergebnis ist kein positiver Lynch-Nachweis.':'Negative BRAF p.V600E is not positive proof of Lynch syndrome.';
if(mat?.items?.[2])mat.items[2][1]=w.priorBraf;
if(c.result_sections){[w.repeatMmr,w.repeatMsi,w.repeatBraf,w.methyl].forEach((v,i)=>{if(c.result_sections[i])c.result_sections[i].result=v;});}
if(c.always_findings?.[1])c.always_findings[1][1]=w.priorBraf;
c.complete_interpretation=w.ther+' '+w.complete;c.partial_interpretation=w.ther+' '+w.partial;c.optimal_summary=w.summary;
if(c.mtb_checks){const b=c.mtb_checks.find(x=>x[0]==='braf');if(b)b[1]=lang==='de'?'BRAF p.V600E negativ nicht als Lynch-Beweis interpretieren':'Do not interpret negative BRAF p.V600E as proof of Lynch';const n=c.mtb_checks.find(x=>x[0]==='bad');if(n)n[1]=lang==='de'?'Falschaussage: BRAF p.V600E negativ + MLH1/PMS2-Verlust = Lynch gesichert':'False: negative BRAF p.V600E + MLH1/PMS2 loss proves Lynch';}
if(d){d.opening_scene=w.opening;d.case_briefing=w.opening;if(d.twist){d.twist.title=w.turn;d.twist.content=w.summary;}if(d.instructor_notes)d.instructor_notes.model_answer=w.summary;
const m=d.reasoning_gate_upgrade?.find(g=>g.id==='methyl');if(m)m.prompt=lang==='de'?'Angenommen, die MLH1-Promotormethylierung ist deutlich positiv. Was folgt?':'Suppose MLH1 promoter methylation is clearly positive. What follows?';
const b=d.reasoning_gate_upgrade?.find(g=>g.id==='braf_wt');if(b)b.prompt=lang==='de'?'Was bedeutet ein negatives BRAF-p.V600E-Ergebnis bei MLH1/PMS2-Verlust?':'What does negative BRAF p.V600E mean with MLH1/PMS2 loss?';
const cc=d.context_cards?.[2];if(cc)cc.content=w.priorBraf;}
});P.refresh(CASE);
const evidence=new WeakMap(),data=()=>state.report&&evidence.get(state.report);
function observe(){const sel=new Set(state.selected),ok=totals().sections<=10,methyl=ok&&methylIds.some(x=>sel.has(x)),mmr=ok&&sel.has('mmr_ihc'),msi=ok&&(sel.has('msi_pcr_ngs')||sel.has('broad_pan_panel')),braf=ok&&['braf_v600e_crc','braf_pcr','colon_ngs_panel','broad_pan_panel'].some(x=>sel.has(x)),colon=ok&&sel.has('colon_ngs_panel'),extra=ok&&[...sel].some(x=>!['he_review','mmr_ihc','msi_pcr_ngs','braf_v600e_crc','braf_pcr',...methylIds].includes(x));return{ok,methyl,mmr,msi,braf,colon,extra,complete:methyl};}
const missing=missingTests;missingTests=function(){if(!active())return missing.apply(this,arguments);return observe().methyl?[]:['mlh1_methylation'];};
const stat=methodStatus;methodStatus=function(id){if(!active())return stat.apply(this,arguments);const w=words();if(methylIds.includes(id))return{kind: id==='methylation_mlh1'&&methylIds.every(x=>state.selected.has(x))?'low_value':'recommended',label:id==='methylation_mlh1'&&methylIds.every(x=>state.selected.has(x))?w.low:w.recommended};if(id==='he_review'||id==='germline_referral')return{kind:'optional',label:w.optional};if(['mmr_ihc','msi_pcr_ngs','braf_v600e_crc','braf_pcr','colon_ngs_panel','broad_pan_panel','ras_panel_crc'].includes(id))return{kind:'low_value',label:w.low};return stat.apply(this,arguments);};
const rule=v15RuleRec;v15RuleRec=function(){const r=rule.apply(this,arguments);if((arguments[0]||activeCase)?.id!==CASE)return r;return {...r,recommended:methylIds,reflex_or_conditional:methylIds,low_value_examples:[...new Set([...(r.low_value_examples||[]),'mmr_ihc','msi_pcr_ngs','braf_v600e_crc','colon_ngs_panel','broad_pan_panel','ras_panel_crc'])]};};
const score=patientScore;patientScore=function(){if(!active())return score.apply(this,arguments);const c=activeCase,e=observe();try{activeCase={...c,required_groups:c.required_groups.filter(g=>g.id==='mlh1').map(g=>({...g,tests:e.ok?[...methylIds]:[]}))};return score.apply(this,arguments);}finally{activeCase=c;}};
const build=buildReport;buildReport=function(){if(!active())return build.apply(this,arguments);const original=activeCase,w=words(),e=observe();let r;try{activeCase=P.case(CASE)||original;r=build.apply(this,arguments);}finally{activeCase=original;}
r.kind=e.complete?'complete':'partial';r.findings=[[w.priorMmrLabel,w.priorMmr],[w.priorMsiLabel,w.priorMsi],[w.priorBrafLabel,w.priorBraf],['QC',w.qc]];
if(e.methyl)r.findings.push([w.methylLabel,w.methyl]);if(e.mmr)r.findings.push([w.ownMmrLabel,w.repeatMmr]);if(e.msi)r.findings.push([w.ownMsiLabel,w.repeatMsi]);if(e.braf)r.findings.push([w.ownBrafLabel,w.repeatBraf]);if(e.colon)r.findings.push([w.colonLabel,w.colon]);if(e.extra)r.findings.push([w.extraLabel,w.other]);
r.interpretation=[w.ther,e.complete?w.complete:w.partial];if(!e.ok)r.interpretation.push(w.resource);evidence.set(r,e);return r;};
const mb=missingButton;missingButton=function(){if(active()&&data()&&!data().ok)return '';return mb.apply(this,arguments);};
function resultText(){const r=state.report,w=words();return(r?r.interpretation:[w.partial]).map(x=>'<p>'+esc(x)+'</p>').join('');}
const twist=v17TwistBlock;v17TwistBlock=function(){if(!active())return twist.apply(this,arguments);return state.report&&state.finalized?'<div class="v17-twist"><h4>'+esc(words().turn)+'</h4>'+resultText()+'</div>':'';};
const debrief=v17DebriefBlock;v17DebriefBlock=function(){if(!active())return debrief.apply(this,arguments);if(state.step==='report'||!state.finalized)return '';return '<div class="v17-debrief"><h3>Deep-Dive Debrief</h3>'+resultText()+'<p>'+esc(words().summary)+'</p></div>';};
const exportTwist=v18TwistHtml;v18TwistHtml=function(){if(!active())return exportTwist.apply(this,arguments);return state.report?'<h2>'+esc(words().turn)+'</h2>'+resultText():'';};
const optimal=optimalSummaryText;optimalSummaryText=function(){return active()?words().summary:optimal.apply(this,arguments);};
const caps={'01_order':['Anforderungsschein','Referral form'],'02_he':['HE-Vorbefund','H&E prior'],'03_mmr':['MMR-IHC-Vorbefund','MMR IHC prior'],'04_msi_prior':['MSI-H-Vorbefund','MSI-H prior'],'05_braf_prior':['BRAF-V600E-Vorbefund','BRAF V600E prior'],'06_material':['Materialprüfung','Specimen assessment'],'07_methylation':['MLH1-Methylierungsreflex','MLH1 methylation reflex'],'08_mtb':['Integrierter Tumorbefund','Integrated tumor report']},prelim={intake:['01_order'],history:['04_msi_prior','05_braf_prior'],histo:['02_he','03_mmr'],material:['06_material']};
function figures(keys){if(!keys.length)return '';const lang=de()?0:1;return '<aside class="meth55-evidence"><h4>'+esc(words().documents)+'</h4><div class="meth55-grid">'+keys.map(k=>{const title=caps[k][lang],url=FOLDER+k+'.webp';return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+url+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+url+'" alt="'+esc(title)+'"></a></figure>';}).join('')+'</div></aside>';}
const content=renderContent;renderContent=function(){let html=content.apply(this,arguments);if(!active()||typeof html!=='string')return html;const w=words(),e=data();if(state.step==='order'){for(const[id,info]of[['mlh1_methylation',w.reflexInfo],['methylation_mlh1',w.reflexInfo],['mmr_ihc',w.repeatInfo],['msi_pcr_ngs',w.repeatInfo],['braf_v600e_crc',w.repeatInfo],['colon_ngs_panel',w.colonInfo]]){const start=html.indexOf("toggleTest('"+id+"')");if(start<0)continue;const end=html.indexOf('</label>',start);if(end<0)continue;const part=html.slice(start,end).replace(/(<div class="small muted(?: method-info)?">)[\s\S]*?(<\/div>)/,'$1'+esc(info)+'$2');html=html.slice(0,start)+part+html.slice(end);}}
let keys=[...(prelim[state.step]||[])];if(state.step==='report'&&e?.methyl)keys.push('07_methylation');if(state.step==='mtb'&&state.finalized&&e?.complete)keys.push('08_mtb');
const correction=state.step==='report'&&e&&!e.ok?'<div class="warnbox"><p>'+esc(w.resource)+'</p><button class="btn primary" onclick="gotoStep(\'order\')">'+(de()?'Auftrag korrigieren':'Revise order')+'</button></div>':'';const more=figures(keys)+correction;if(!more)return html;const end=html.lastIndexOf('</section>');return end>=0?html.slice(0,end)+more+html.slice(end):html+more;};
const css=document.createElement('style');css.id='meth55-evidence-css';css.textContent='.meth55-evidence{margin:18px 0 4px;border-top:1px solid #d5e0e9;padding-top:10px}.meth55-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:14px}.meth55-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}.meth55-grid figcaption{font-weight:750;padding:9px 11px;background:white}.meth55-grid a{display:block}.meth55-grid img{display:block;width:100%;height:auto;object-fit:contain}.meth55-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}';document.head.appendChild(css);
})();

