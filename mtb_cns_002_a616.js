/* A6.16 dot54: MTB_CNS_002 only. Separate IDH sequencing and methylome evidence. */
(function(){
'use strict';
const CASE='MTB_CNS_002_v1_3',FOLDER='assets/mtb_cns_002/',P=window.MolPathPresentationA6;
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===CASE;
const de=()=>(window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de')==='de';
const W={de:{
title:'Diffus infiltrierendes Gliom bei negativer IDH1-R132H-IHC',
order:'Ergänzende molekulare Klassifikation.',
opening:'36-jähriger Patient mit linksfrontalem diffus infiltrierendem Gliom, negativer R132H-IHC, ATRX-Verlust, p53-Akkumulation und fehlender 1p/19q-Kodeletion. Welche Zusatzdiagnostik klärt die Entität und wie ist das Methylom zu gewichten?',
prior:'Vorbefund: R132H-IHC negativ, ATRX-Verlust bei erhaltener interner Kontrolle, p53-Akkumulation; keine 1p/19q-Kodeletion nachweisbar. Keine Nekrosen oder mikrovaskuläre Proliferation.',
qc:'FFPE-Resektat F6, ca. 70 % Tumor, DNA geeignet.',
idh:'IDH1 p.R132C (p.Arg132Cys), pathogen, nachgewiesen. Die R132H-spezifische IHC war analytisch korrekt negativ; sie erfasst diese Variante nicht.',
meth:'Genomeweites Methylom mit hochkonfidenter Zuordnung zur IDH-mutierten Astrozytomfamilie und ausgeprägtem G-CIMP-artigem Hypermethylierungsmuster. Kein spezifischer numerischer Score oder Subklasse dokumentiert.',
bis:'Fokale Bisulfit-PCR: Ein lokaler Methylierungsmarker ist messbar, aber kein Ersatz für genomeweite Klassifikation; konkreter Markerstatus nicht dokumentiert.',
other:'Kein zusätzlicher konkreter Varianten- oder Markerbefund für diese Untersuchung im Lehrfall dokumentiert.',
grade:'CNS WHO-Grad aus den dokumentierten Befunden nicht abschließend bestimmbar: Mitoseaktivität und CDKN2A/B-Status nicht hinreichend dokumentiert. Das allgemeine G-CIMP-Muster allein legt keinen Grad fest.',
entity:'Integrierte Entitätszuordnung: Astrozytom, IDH-mutiert, bei nachgewiesener IDH1-Mutation, ATRX-Verlust und fehlender 1p/19q-Kodeletion.',
both:'Das erhobene Methylierungsprofil ist mit der integrierten Entität vereinbar. Beide diagnostischen Ebenen sind für diese Lehrfrage abgearbeitet.',
idhOnly:'Die Entitätszuordnung ist bereits möglich. Methylom nicht erhoben; für die konkrete Lehrfrage bleibt die epigenetische Ebene offen. Ein Classifier ist klinisch bei bereits eindeutiger integrierter Klassifikation nicht zwingend.',
methOnly:'Die Methylomzuordnung stützt die astrozytäre Differenzialdiagnose, belegt aber nicht direkt den IDH-Genstatus. IDH1/2-Sequenzierung weiterhin erforderlich.',
neither:'IDH-Status ungeklärt: Negative R132H-IHC allein schließt eine nicht-kanonische IDH1/2-Mutation nicht aus.',
noMeth:'Genomeweites Methylom nicht untersucht.',
resource:'Simulierte Materialreserve überschritten; Auftrag korrigieren, keine Analytik freigeben.',
summary:'R132H-IHC als mutationsspezifisches Screening verstehen; bei passendem Kontext IDH1/2 sequenzieren. Für die zusätzliche epigenetische Lehrfrage genomeweiten Classifier verwenden. Histologie, definierende Genmarker und Methylom integrieren; WHO-Grad ohne ausreichende Gradmarker offenlassen.',
turn:'Integrierte Entitätszuordnung',documents:'Klinische Unterlagen',
idhInfo:'R132H-IHC bereits negativ; jetzt IDH1/2-Sequenzierung zur Erfassung nicht-kanonischer Varianten.',
methInfo:'Genomeweite Klassifikation als ergänzende Lehrfrage; kein Ersatz für IDH-Sequenzierung. Bei eindeutigem Gen- und Morphologiebefund nicht immer klinisch nötig.',
bisInfo:'Nur lokale Methylierungsinformation; kein Ersatz für genomeweiten CNS-Classifier.',
mgmtInfo:'Prädiktive Fragestellung im Temozolomid-Kontext, keine Klärung des IDH-Genstatus oder der Entität.',
panelInfo:'Ergänzende molekulare Grad-/Klassifikationsmarker; die IDH1/2-Abdeckung ist im Katalog nicht dokumentiert.',
recommended:'Empfohlen / Lehrfrage',low:'Nicht zielführend',optional:'Optional / weitere Fragestellung',
priorLabel:'Morphologie und IHC (Vorbefund)',idhLabel:'IDH1/2-Sequenzierung',methLabel:'CNS-Methylierungsclassifier',bisLabel:'Fokale Bisulfit-PCR',extraLabel:'Zusatzdiagnostik'
},en:{
title:'Diffuse infiltrating glioma with negative IDH1 R132H IHC',
order:'Additional molecular classification.',
opening:'36-year-old patient with left frontal diffuse infiltrating glioma, negative R132H IHC, ATRX loss, p53 accumulation and no 1p/19q codeletion. Which additional tests establish the entity and how should the methylome be weighted?',
prior:'Prior findings: negative R132H IHC, ATRX loss with retained internal control, p53 accumulation; no 1p/19q codeletion detected. No necrosis or microvascular proliferation.',
qc:'FFPE resection F6, approx. 70% tumor, suitable DNA.',
idh:'Pathogenic IDH1 p.R132C (p.Arg132Cys) detected. R132H-specific IHC was analytically correctly negative; this antibody does not detect this variant.',
meth:'Genome-wide methylation profile with high-confidence assignment to IDH-mutant astrocytoma family and prominent G-CIMP-like hypermethylation. No specific numerical score or subclass documented.',
bis:'Focal bisulfite PCR: a local methylation marker is measurable but is no substitute for genome-wide classification; specific marker status not documented.',
other:'No additional specific variant or marker result documented for this assay in the teaching case.',
grade:'CNS WHO grade cannot be finalized from the documented findings: mitotic activity and CDKN2A/B status are insufficiently documented. The general G-CIMP pattern does not establish grade.',
entity:'Integrated entity assignment: astrocytoma, IDH-mutant, with documented IDH1 mutation, ATRX loss and no 1p/19q codeletion.',
both:'The obtained methylome supports the integrated entity. Both diagnostic levels of this teaching task have been addressed.',
idhOnly:'Entity assignment is already possible. Methylome not performed; the epigenetic part of this teaching task remains open. A classifier is not always clinically required when integrated classification is already clear.',
methOnly:'Methylome assignment supports the astrocytic differential diagnosis but does not directly establish IDH gene status. IDH1/2 sequencing is still required.',
neither:'IDH status unresolved: negative R132H IHC alone does not exclude a noncanonical IDH1/2 mutation.',
noMeth:'Genome-wide methylome not examined.',
resource:'Simulated tissue reserve exceeded; revise order, no analytical release.',
summary:'Understand R132H IHC as variant-specific screening; sequence IDH1/2 in appropriate context. Use the genome-wide classifier for the additional epigenetic teaching question. Integrate histology, defining genetic markers and methylome; leave grade open without adequate grading markers.',
turn:'Integrated entity assignment',documents:'Clinical documents',
idhInfo:'R132H IHC already negative; sequence IDH1/2 for noncanonical variants.',
methInfo:'Genome-wide classification as additional teaching task; not a substitute for IDH sequencing. Not always clinically needed if genotype and morphology are conclusive.',
bisInfo:'Only local methylation information; cannot replace a genome-wide CNS classifier.',
mgmtInfo:'Predictive question in temozolomide context, not IDH gene status or entity assignment.',
panelInfo:'Additional molecular grading/classification markers; IDH1/2 coverage not documented in the catalogue.',
recommended:'Recommended / teaching task',low:'Low value',optional:'Optional / other question',
priorLabel:'Morphology and IHC (prior)',idhLabel:'IDH1/2 sequencing',methLabel:'CNS methylation classifier',bisLabel:'Focal bisulfite PCR',extraLabel:'Additional diagnostic tests'
}};
const words=()=>W[de()?'de':'en'];
P.register(CASE,(c,d,lang)=>{const w=W[lang==='de'?'de':'en'];
 c.title=w.title;c.short=w.title;if(c.v15)c.v15.title=w.title;
 const i=c.story.find(s=>s.id==='intake');if(i?.items?.[2])i.items[2][1]=w.order;
 if(c.always_findings?.[0])c.always_findings[0][1]=w.prior;
 if(c.result_sections){[w.idh,w.meth,w.bis,w.other].forEach((v,i)=>{if(c.result_sections[i])c.result_sections[i].result=v;});}
 c.complete_interpretation=w.entity+' '+w.both+' '+w.grade;c.partial_interpretation=w.neither;c.optimal_summary=w.summary;
 if(d){d.opening_scene=w.opening;d.case_briefing=w.opening;if(d.twist){d.twist.title=w.turn;d.twist.content=w.summary;}
 if(d.instructor_notes)d.instructor_notes.model_answer=w.summary+' '+w.grade;
 const g=d.reasoning_gate_upgrade?.find(g=>g.id==='twist_idh');if(g){g.prompt=lang==='de'?'Angenommen, die Sequenzierung weist eine pathogene nicht-kanonische IDH1-Mutation nach. Was folgt?':'Suppose sequencing detects a pathogenic noncanonical IDH1 mutation. What follows?';const o=g.options?.find(o=>o.id==='reclass');if(o)o.label=lang==='de'?'Der Tumor ist IDH-mutiert. Die R132H-IHC ist korrekt negativ, erfasst aber die andere Variante nicht.':'The tumor is IDH-mutant. R132H IHC is correctly negative but does not detect the other variant.';g.rationale=lang==='de'?'Mutationsspezifisches Screening und umfassender Genstatus sind zu unterscheiden.':'Distinguish variant-specific screening from gene status.';}
 }
});P.refresh(CASE);
const evidence=new WeakMap(),data=()=>state.report&&evidence.get(state.report);
function observe(){const sel=new Set(state.selected),ok=totals().sections<=16,idh=ok&&sel.has('idh1_ihc_seq'),meth=ok&&sel.has('cns_methylation_classifier'),bis=ok&&sel.has('bisulfite_pcr'),extra=ok&&[...sel].some(x=>!['idh1_ihc_seq','cns_methylation_classifier','bisulfite_pcr','he_review'].includes(x));return{ok,idh,meth,bis,extra,complete:idh&&meth};}
const missing=missingTests;missingTests=function(){if(!active())return missing.apply(this,arguments);let e=observe(),out=[];if(!e.idh)out.push('idh1_ihc_seq');return out;};
const stat=methodStatus;methodStatus=function(id){if(!active())return stat.apply(this,arguments);const w=words();if(['idh1_ihc_seq','cns_methylation_classifier'].includes(id))return{kind:'recommended',label:w.recommended};if(['he_review','glioma_ngs_panel','mgmt_methylation'].includes(id))return{kind:'optional',label:w.optional};if(['bisulfite_pcr','broad_pan_panel','tmb_msi_neuro'].includes(id))return{kind:'low_value',label:w.low};return stat.apply(this,arguments);};
const rule=v15RuleRec;v15RuleRec=function(){const r=rule.apply(this,arguments);if((arguments[0]||activeCase)?.id!==CASE)return r;return {...r,recommended:['idh1_ihc_seq','cns_methylation_classifier'],reflex_or_conditional:[],low_value_examples:[...new Set([...(r.low_value_examples||[]),'bisulfite_pcr','broad_pan_panel'])]};};
const build=buildReport;buildReport=function(){if(!active())return build.apply(this,arguments);const original=activeCase,w=words(),e=observe();let r;try{activeCase=P.case(CASE)||original;r=build.apply(this,arguments);}finally{activeCase=original;}
 r.kind=e.complete?'complete':'partial';r.findings=[[w.priorLabel,w.prior],['QC',w.qc]];
 if(e.idh)r.findings.push([w.idhLabel,w.idh]);if(e.meth)r.findings.push([w.methLabel,w.meth]);if(e.bis)r.findings.push([w.bisLabel,w.bis]);if(e.extra)r.findings.push([w.extraLabel,w.other]);
 r.interpretation=[];if(!e.ok)r.interpretation.push(w.resource);else if(e.idh)r.interpretation.push(w.entity,e.meth?w.both:w.idhOnly,w.grade);else r.interpretation.push(e.meth?w.methOnly:w.neither);
 if(!e.meth&&!e.idh)r.interpretation.push(w.noMeth);evidence.set(r,e);return r;};
const score=patientScore;patientScore=function(){if(!active()||observe().ok)return score.apply(this,arguments);const c=activeCase;try{activeCase={...c,required_groups:c.required_groups.map(g=>({...g,tests:[]}))};return score.apply(this,arguments);}finally{activeCase=c;}};
const mb=missingButton;missingButton=function(){if(active()&&data()&&!data().ok)return '';return mb.apply(this,arguments);};
function resultText(){const r=state.report,w=words();return(r?r.interpretation:[w.neither]).map(x=>'<p>'+esc(x)+'</p>').join('');}
const twist=v17TwistBlock;v17TwistBlock=function(){if(!active())return twist.apply(this,arguments);return state.report&&state.finalized?'<div class="v17-twist"><h4>'+esc(words().turn)+'</h4>'+resultText()+'</div>':'';};
const debrief=v17DebriefBlock;v17DebriefBlock=function(){if(!active())return debrief.apply(this,arguments);if(state.step==='report'||!state.finalized)return '';return '<div class="v17-debrief"><h3>Deep-Dive Debrief</h3>'+resultText()+'<p>'+esc(words().summary)+'</p></div>';};
const exportTwist=v18TwistHtml;v18TwistHtml=function(){if(!active())return exportTwist.apply(this,arguments);return state.report?'<h2>'+esc(words().turn)+'</h2>'+resultText():'';};
const optimal=optimalSummaryText;optimalSummaryText=function(){return active()?words().summary:optimal.apply(this,arguments);};
const caps={'01_order':['Anforderungsschein','Referral form'],'02_mri':['MRT-Vorbefund','MRI prior'],'03_he':['HE-Vorbefund','H&E prior'],'04_ihc':['IHC-Vorbefund','IHC prior'],'05_material':['Materialprüfung','Specimen assessment'],'06_idh':['IDH-Sequenzierung','IDH sequencing'],'07_classifier':['Methylierungsclassifier','Methylation classifier'],'08_mtb':['Integrierter neuropathologischer Befund','Integrated neuropathology report']},prelim={intake:['01_order'],history:['02_mri'],histo:['03_he','04_ihc'],material:['05_material']};
function figures(keys){if(!keys.length)return '';const lang=de()?0:1;return '<aside class="cns54-evidence"><h4>'+esc(words().documents)+'</h4><div class="cns54-grid">'+keys.map(k=>{const title=caps[k][lang],url=FOLDER+k+'.webp';return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+url+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+url+'" alt="'+esc(title)+'"></a></figure>';}).join('')+'</div></aside>';}
const content=renderContent;renderContent=function(){let html=content.apply(this,arguments);if(!active()||typeof html!=='string')return html;const w=words(),e=data();if(state.step==='order'){for(const[id,info]of[['idh1_ihc_seq',w.idhInfo],['cns_methylation_classifier',w.methInfo],['bisulfite_pcr',w.bisInfo],['mgmt_methylation',w.mgmtInfo],['glioma_ngs_panel',w.panelInfo]]){const start=html.indexOf("toggleTest('"+id+"')");if(start<0)continue;const end=html.indexOf('</label>',start);if(end<0)continue;const part=html.slice(start,end).replace(/(<div class="small muted(?: method-info)?">)[\s\S]*?(<\/div>)/,'$1'+esc(info)+'$2');html=html.slice(0,start)+part+html.slice(end);}}
 let keys=[...(prelim[state.step]||[])];if(state.step==='report'&&e?.ok){if(e.idh)keys.push('06_idh');if(e.meth)keys.push('07_classifier');}if(state.step==='mtb'&&state.finalized&&e?.complete)keys.push('08_mtb');
 const correction=state.step==='report'&&e&&!e.ok?'<div class="warnbox"><p>'+esc(w.resource)+'</p><button class="btn primary" onclick="gotoStep(\'order\')">'+(de()?'Auftrag korrigieren':'Revise order')+'</button></div>':'';const more=figures(keys)+correction;if(!more)return html;const end=html.lastIndexOf('</section>');return end>=0?html.slice(0,end)+more+html.slice(end):html+more;};
const css=document.createElement('style');css.id='cns54-evidence-css';css.textContent='.cns54-evidence{margin:18px 0 4px;border-top:1px solid #d5e0e9;padding-top:10px}.cns54-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:14px}.cns54-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}.cns54-grid figcaption{font-weight:750;padding:9px 11px;background:white}.cns54-grid a{display:block}.cns54-grid img{display:block;width:100%;height:auto;object-fit:contain}.cns54-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}';document.head.appendChild(css);
})();

