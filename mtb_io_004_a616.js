/* A6.16 dot52: MTB_IO_004 only. Endometrial MLH1 reflex, separate germline pathway. */
(function(){
'use strict';
const CASE='MTB_IO_004_v1_3',FOLDER='assets/mtb_io_004/',P=window.MolPathPresentationA6;
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===CASE;
const de=()=>(window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de')==='de';
const W={de:{
order:'MMR/MSI? Molekulare Zusatzdiagnostik zur Therapieplanung.',
material:'FFPE-Resektat des Primärtumors (ca. 60 % Tumor, DNA gut) und aktuelle Metastasenbiopsie. Die MMR-/MSI-/MLH1-Reflexdiagnostik erfolgt am repräsentativen Primärtumor; an der Metastase nur Herkunft dokumentiert.',
opening:'Rezidiviertes endometrioides Endometriumkarzinom, pulmonale Metastasen und auffällige Familienanamnese. Der Außenbefund nennt lediglich „MSI verdächtig“. Welches MMR-Muster liegt tatsächlich vor und welcher entitätsspezifische Reflex ist sinnvoll?',
prior:'Außenbefund „MSI verdächtig“, ohne dokumentierte MMR-IHC oder MLH1-Methylierung; kein gesicherter MSI-H-Status.',
qc:'Primärtumor ca. 60 % Tumor, DNA gut geeignet. Eigene Befunde beziehen sich auf das FFPE-Primärresektat; kein identischer MMR/MSI-Befund der Metastase unterstellt.',
mmr:'dMMR am Primärtumor: MLH1/PMS2-Verlust in Tumorzellkernen bei erhaltenen internen Kontrollen; MSH2/MSH6 erhalten.',
msi:'MSI-H – hohe Mikrosatelliteninstabilität im eigenen validierten molekularen Assay am Primärtumor.',
methyl:'Keine MLH1-Promotormethylierung im validierten Reflexassay am Primärtumor nach MLH1/PMS2-Verlust nachweisbar.',
ref:'Humangenetische Beratung und getrennte Keimbahndiagnostik aus geeigneter Normalprobe empfohlen. Kein Keimbahnergebnis erhoben.',
family:'Aufgrund der auffälligen Familienanamnese humangenetische Beratung bereits unabhängig vom Abschluss der Tumortestung empfehlen.',
lynch:'MLH1/PMS2-Verlust ohne nachweisbare MLH1-Promotormethylierung erhöht den Lynch-Verdacht; keine gesicherte Keimbahndiagnose. Auch doppelt somatische Ursachen kommen infrage.',
methylPending:'MLH1/PMS2-Verlust muss vor Freigabe des bedingt mitbestellten Methylierungsreflexes belegt sein; ohne MMR-IHC kein Reflexresultat.',
noMmr:'MMR-Proteinmuster nicht untersucht.',noMsi:'Molekularer MSI-Status nicht erhoben.',noMethyl:'MLH1-Methylierungsreflex ausstehend; hereditäre Ursache ungeklärt.',
braf:'BRAF-V600E ist beim Endometriumkarzinom kein adäquater Ersatz für MLH1-Promotormethylierung; kein BRAF-Ergebnis im Lehrfall dokumentiert.',
colon:'Colon-DNA-NGS ist nicht als MSI-fähig dokumentiert; kein zusätzlicher Variantenbefund im Lehrfall.',
resource:'Simulierte Materialreserve überschritten; Auftrag korrigieren, keine vollständige Analytik freigeben.',
other:'Für diese Zusatzuntersuchung liegt kein Ergebnis im Lehrfall vor; keine molekulare Negativität unterstellen.',
complete:'Tumorbefund am Primärresektat vollständig: MLH1/PMS2-Verlust (dMMR), MSI-H und keine MLH1-Promotormethylierung nachweisbar. Die therapeutische und hereditäre Konsequenz getrennt kommunizieren.',
partial:'Teilbefund: nur tatsächlich erhobene Tumorbefunde berichten; Proteinmuster, molekularer MSI-Status und hereditäre Abklärung getrennt.',
therapy:'Der nachgewiesene dMMR- bzw. MSI-H-Tumorbefund ist prädiktiv relevant. Bei fortgeschrittenem/rezidiviertem Endometriumkarzinom kommen Pembrolizumab oder Dostarlimab mit Carboplatin/Paclitaxel in der Erstlinie bei Eignung infrage; bei dMMR/MSI-H nach platinbasierter Therapie entsprechende zugelassene Monotherapieoptionen. Vortherapie und klinische Eignung hier nicht vollständig dokumentiert; keine automatische konkrete Linie. Lynch-Abklärung muss die Therapiekommunikation nicht verzögern.',
summary:'Aktuelle Frage mit MMR-IHC und validierter MSI-Analyse am repräsentativen Primärtumor klären. Bei MLH1/PMS2-Verlust konditional MLH1-Promotormethylierung, nicht BRAF. Unmethylierten Befund als Lynch-Verdacht einordnen, separate Beratung/Normalprobe empfehlen; IO-Relevanz unabhängig kommunizieren.',
turn:'Therapiebiomarker und Lynch-Reflex',documents:'Klinische Unterlagen',
reflexInfo:'Konditionaler Reflex nach gesichertem MLH1/PMS2-Verlust (vorab bedingt mitbestellbar). Kein Ergebnis ohne erfüllte Voraussetzung.',
germInfo:'Humangenetische Beratung/Keimbahnabklärung empfehlen; kein Tumorassay und kein Keimbahnergebnis.',
recommended:'Fallbezogen empfohlen',reflexKind:'Konditionaler Reflex',low:'Niedrige Priorität',misleading:'Entitätsfremder Reflex',optional:'Optional / Kontext',
priorLabel:'Außenbefund',mmrLabel:'MMR-IHC Primärtumor',msiLabel:'MSI Primärtumor',methylLabel:'MLH1-Methylierung Primärtumor',refLabel:'Humangenetische Weiterleitung',brafLabel:'BRAF-Reflex',colonLabel:'Colon-DNA-NGS'
},en:{
order:'MMR/MSI? Additional molecular testing for treatment planning.',
material:'FFPE primary resection (approx. 60% tumor, suitable DNA) and current metastasis biopsy. MMR/MSI/MLH1 reflex testing uses the representative primary; only origin is documented in the metastasis.',
opening:'Recurrent endometrioid endometrial carcinoma with pulmonary metastases and concerning family history. External report states only “MSI suspicious”. Which MMR pattern is actually present and which entity-specific reflex is appropriate?',
prior:'External report “MSI suspicious”, no documented MMR IHC or MLH1 methylation; MSI-H not established.',
qc:'Primary tumor approx. 60%, DNA suitable. Own results refer to FFPE primary resection; no identical MMR/MSI result inferred for the metastasis.',
mmr:'dMMR in primary: loss of MLH1/PMS2 in tumor nuclei with preserved internal controls; MSH2/MSH6 retained.',
msi:'MSI-H – high microsatellite instability in the own validated molecular assay on primary tumor.',
methyl:'No MLH1 promoter methylation detected in validated primary tumor reflex assay following MLH1/PMS2 loss.',
ref:'Genetic counseling and separate germline testing using suitable normal sample recommended. No germline result obtained.',
family:'Recommend genetic counseling based on family history regardless of completion of tumor testing.',
lynch:'MLH1/PMS2 loss without detectable MLH1 promoter methylation raises suspicion for Lynch syndrome; not a confirmed germline diagnosis. Double somatic causes also possible.',
methylPending:'MLH1/PMS2 loss must be established before releasing a conditionally preordered methylation reflex; no reflex result without MMR IHC.',
noMmr:'MMR protein pattern not examined.',noMsi:'Molecular MSI status not assessed.',noMethyl:'MLH1 methylation reflex pending; hereditary etiology unresolved.',
braf:'BRAF V600E is not a suitable substitute for MLH1 promoter methylation in endometrial carcinoma; no BRAF result documented in this teaching case.',
colon:'Colon DNA NGS not documented as MSI-capable; no additional variant findings documented in this case.',
resource:'Simulated tissue reserve exceeded; revise order, no complete analytical release.',
other:'No result documented for this additional assay in the teaching case; no inferred molecular negativity.',
complete:'Primary tumor workup complete: MLH1/PMS2 loss (dMMR), MSI-H and no detectable MLH1 promoter methylation. Communicate therapeutic and hereditary implications separately.',
partial:'Partial report: report only actual tumor findings, separating protein pattern, molecular MSI status and hereditary assessment.',
therapy:'Documented tumor dMMR or MSI-H is predictively relevant. In advanced/recurrent endometrial carcinoma pembrolizumab or dostarlimab with carboplatin/paclitaxel are first-line options if eligible; in dMMR/MSI-H following platinum therapy appropriate authorized monotherapy options. Prior treatment and clinical eligibility not fully documented; no automatic line assignment. Lynch workup need not delay biomarker communication.',
summary:'Resolve current question with MMR IHC and validated MSI on representative primary. If MLH1/PMS2 loss, conditional MLH1 promoter methylation, not BRAF. Interpret unmethylated result as Lynch suspicion, recommend separate counseling/normal sample; communicate IO relevance independently.',
turn:'Therapy biomarker and Lynch reflex',documents:'Clinical documents',
reflexInfo:'Conditional reflex after established MLH1/PMS2 loss (can be preordered conditionally). No result without fulfilled prerequisite.',
germInfo:'Recommend genetic counseling/germline assessment; not a tumor test and no germline result.',
recommended:'Case-specific recommendation',reflexKind:'Conditional reflex',low:'Low priority',misleading:'Wrong entity reflex',optional:'Optional / contextual',
priorLabel:'External report',mmrLabel:'Primary MMR IHC',msiLabel:'Primary MSI',methylLabel:'Primary MLH1 methylation',refLabel:'Genetic counseling referral',brafLabel:'BRAF reflex',colonLabel:'Colon DNA NGS'
}};
const words=()=>W[de()?'de':'en'];
P.register(CASE,(c,d,lang)=>{const w=W[lang==='de'?'de':'en'];const intake=c.story.find(s=>s.id==='intake'),mat=c.story.find(s=>s.id==='material');if(intake?.items?.[2])intake.items[2][1]=w.order;if(mat?.items?.[0])mat.items[0][1]=w.material;
 if(c.result_sections){const results=[w.mmr,w.msi,w.methyl];c.result_sections.forEach((s,i)=>{if(results[i])s.result=results[i];});}
 c.complete_interpretation=w.complete+' '+w.therapy+' '+w.lynch;c.partial_interpretation=w.partial;c.optimal_summary=w.summary;
 if(d){d.opening_scene=w.opening;d.case_briefing=w.opening;if(d.twist){d.twist.title=w.turn;d.twist.content=w.summary;}if(d.instructor_notes)d.instructor_notes.model_answer=w.summary+' '+w.therapy;
 const c0=d.context_cards?.[0];if(c0)c0.content=lang==='de'?'dMMR/MSI-H kann therapie- und hereditär relevant sein.':'dMMR/MSI-H can have therapeutic and hereditary relevance.';const c1=d.context_cards?.[1];if(c1)c1.content=lang==='de'?'MMR-Verlustmuster noch zu bestimmen.':'MMR loss pattern not yet determined.';
 for(const [id,prompt] of [['pair_pattern',lang==='de'?'Angenommen, die MMR-IHC zeigt MLH1/PMS2-Verlust. Welcher Reflex ist im Endometriumkarzinom passend?':'Suppose MMR IHC shows MLH1/PMS2 loss. Which reflex is appropriate in endometrial cancer?'],['methyl_negative',lang==='de'?'Angenommen, MLH1/PMS2-Verlust und MSI-H liegen vor, Methylierung ist nicht nachweisbar. Was folgt?':'Suppose MLH1/PMS2 loss and MSI-H are found but methylation is not detected. What follows?']]){const g=d.reasoning_gate_upgrade?.find(x=>x.id===id);if(g)g.prompt=prompt;}
 }
});P.refresh(CASE);
const evidence=new WeakMap(),data=()=>state.report&&evidence.get(state.report);
const total=totals;totals=function(){const t=total.apply(this,arguments);if(!active())return t;const mmr=state.selected.has('mmr_ihc'),m=state.selected.has('methylation_mlh1')?4:state.selected.has('mlh1_methylation')?3:0;return mmr&&m?{...t,tat:Math.max(t.tat,2+m+(t.followup_days||0))}:t;};
function observe(){const t=totals(),ok=t.sections<=16,sel=new Set(state.selected),has=x=>ok&&sel.has(x),mmr=has('mmr_ihc'),msi=has('msi_pcr_ngs')||has('broad_pan_panel'),ordered=sel.has('mlh1_methylation')||sel.has('methylation_mlh1'),methyl=mmr&&ordered;return {ok,mmr,msi,ordered,methyl,ref:sel.has('germline_referral'),braf:has('braf_v600e_crc')||has('braf_pcr'),colon:has('colon_ngs_panel'),other:has('pdl1')||has('tmb_ngs')||has('broad_pan_panel'),complete:mmr&&msi&&methyl};}
const missing=missingTests;missingTests=function(){if(!active())return missing.apply(this,arguments);let e=observe(),out=[];if(!e.mmr)out.push('mmr_ihc');if(!e.msi)out.push('msi_pcr_ngs');if(!e.methyl&&!e.ordered)out.push('mlh1_methylation');return out;};
const score=patientScore;patientScore=function(){if(!active())return score.apply(this,arguments);const c=activeCase,e=observe();try{activeCase={...c,required_groups:c.required_groups.map(g=>({...g,tests:!e.ok?[]:g.id==='msi'?['msi_pcr_ngs','broad_pan_panel']:g.id==='mlh1'&&!e.mmr?[]:[...g.tests]}))};return score.apply(this,arguments);}finally{activeCase=c;}};
const stat=methodStatus;methodStatus=function(id){if(!active())return stat.apply(this,arguments);const w=words();if(['mmr_ihc','msi_pcr_ngs','germline_referral'].includes(id))return{kind:'recommended',label:w.recommended};if(['mlh1_methylation','methylation_mlh1'].includes(id))return{kind:'reflex',label:w.reflexKind};if(['braf_v600e_crc','braf_pcr'].includes(id))return{kind:'misleading',label:w.misleading};if(['colon_ngs_panel','broad_pan_panel','pdl1','tmb_ngs'].includes(id))return{kind:'low_value',label:w.low};return stat.apply(this,arguments);};
const rule=v15RuleRec;v15RuleRec=function(){const r=rule.apply(this,arguments);if((arguments[0]||activeCase)?.id!==CASE)return r;return {...r,recommended:['mmr_ihc','msi_pcr_ngs','mlh1_methylation','germline_referral'],reflex_or_conditional:['mlh1_methylation','methylation_mlh1'],low_value_examples:[...new Set([...(r.low_value_examples||[]),'colon_ngs_panel'])]};};
const build=buildReport;buildReport=function(){if(!active())return build.apply(this,arguments);const original=activeCase,w=words(),e=observe();let r;try{activeCase=P.case(CASE)||original;r=build.apply(this,arguments);}finally{activeCase=original;}
 r.kind=e.complete?'complete':'partial';r.findings=[[w.priorLabel,w.prior],['QC',w.qc]];
 if(e.mmr)r.findings.push([w.mmrLabel,w.mmr]);if(e.msi)r.findings.push([w.msiLabel,w.msi]);if(e.methyl)r.findings.push([w.methylLabel,w.methyl]);if(e.ref)r.findings.push([w.refLabel,w.ref]);if(e.braf)r.findings.push([w.brafLabel,w.braf]);if(e.colon)r.findings.push([w.colonLabel,w.colon]);if(e.other)r.findings.push(['Zusatzdiagnostik / Additional tests',w.other]);
 r.interpretation=[e.complete?w.complete:w.partial];if(!e.ok)r.interpretation.push(w.resource);if(!e.mmr)r.interpretation.push(w.noMmr);if(!e.msi)r.interpretation.push(w.noMsi);if(e.ordered&&!e.mmr)r.interpretation.push(w.methylPending);else if(!e.methyl)r.interpretation.push(w.noMethyl);
 if(e.mmr||e.msi)r.interpretation.push(w.therapy);if(e.methyl)r.interpretation.push(w.lynch);if(!e.ref)r.interpretation.push(w.family);evidence.set(r,e);return r;};
const mb=missingButton;missingButton=function(){if(active()&&data()&&!data().ok)return '';return mb.apply(this,arguments);};
function resultText(){const r=state.report,w=words();return (r?r.interpretation:[w.partial]).map(x=>'<p>'+esc(x)+'</p>').join('');}
const twist=v17TwistBlock;v17TwistBlock=function(){if(!active())return twist.apply(this,arguments);return state.report&&state.finalized?'<div class="v17-twist"><h4>'+esc(words().turn)+'</h4>'+resultText()+'</div>':'';};
const debrief=v17DebriefBlock;v17DebriefBlock=function(){if(!active())return debrief.apply(this,arguments);if(state.step==='report'||!state.finalized)return '';return '<div class="v17-debrief"><h3>Deep-Dive Debrief</h3>'+resultText()+'<p>'+esc(words().summary)+'</p></div>';};
const exportTwist=v18TwistHtml;v18TwistHtml=function(){if(!active())return exportTwist.apply(this,arguments);return state.report?'<h2>'+esc(words().turn)+'</h2>'+resultText():'';};
const optimal=optimalSummaryText;optimalSummaryText=function(){return active()?words().summary:optimal.apply(this,arguments);};
const caps={'01_order':['Anforderungsschein','Referral form'],'02_ct':['CT Thorax','Chest CT'],'03_he':['HE Primärtumor','Primary H&E'],'04_material':['Materialprüfung','Specimen assessment'],'05_family':['Familienanamnese','Family history'],'06_mmr':['MMR-IHC Verlustmuster','MMR IHC loss pattern'],'07_msi':['MSI-H-Befund','MSI-H result'],'08_methylation':['MLH1-Methylierungsreflex','MLH1 methylation reflex'],'09_mtb':['Integrierter MTB-/Lynch-Befund','Integrated MTB/Lynch report']},prelim={intake:['01_order'],history:['02_ct','05_family'],histo:['03_he'],material:['04_material']};
function figures(keys){if(!keys.length)return '';const lang=de()?0:1;return '<aside class="io52-evidence"><h4>'+esc(words().documents)+'</h4><div class="io52-grid">'+keys.map(k=>{const title=caps[k][lang],url=FOLDER+k+'.webp';return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+url+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+url+'" alt="'+esc(title)+'"></a></figure>';}).join('')+'</div></aside>';}
const content=renderContent;renderContent=function(){let html=content.apply(this,arguments);if(!active()||typeof html!=='string')return html;const w=words(),e=data();if(state.step==='order'){for(const [id,info] of [['mlh1_methylation',w.reflexInfo],['methylation_mlh1',w.reflexInfo],['germline_referral',w.germInfo],['braf_v600e_crc',w.braf],['colon_ngs_panel',w.colon]]){const start=html.indexOf("toggleTest('"+id+"')");if(start<0)continue;const end=html.indexOf('</label>',start);if(end<0)continue;const part=html.slice(start,end).replace(/(<div class="small muted(?: method-info)?">)[\s\S]*?(<\/div>)/,'$1'+esc(info)+'$2');html=html.slice(0,start)+part+html.slice(end);}}
 let keys=[...(prelim[state.step]||[])];if(state.step==='report'&&e?.ok){if(e.mmr)keys.push('06_mmr');if(e.msi)keys.push('07_msi');if(e.methyl)keys.push('08_methylation');}if(state.step==='mtb'&&state.finalized&&e?.complete)keys.push('09_mtb');
 const correction=state.step==='report'&&e&&!e.ok?'<div class="warnbox"><p>'+esc(w.resource)+'</p><button class="btn primary" onclick="gotoStep(\'order\')">'+(de()?'Auftrag korrigieren':'Revise order')+'</button></div>':'';const more=figures(keys)+correction;if(!more)return html;const end=html.lastIndexOf('</section>');return end>=0?html.slice(0,end)+more+html.slice(end):html+more;};
const css=document.createElement('style');css.id='io52-evidence-css';css.textContent='.io52-evidence{margin:18px 0 4px;border-top:1px solid #d5e0e9;padding-top:10px}.io52-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:14px}.io52-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}.io52-grid figcaption{font-weight:750;padding:9px 11px;background:white}.io52-grid a{display:block}.io52-grid img{display:block;width:100%;height:auto;object-fit:contain}.io52-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}';document.head.appendChild(css);
})();
