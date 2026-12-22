/* A6.16 dot47: MTB_CRC_005 only; independent HER2 protein/CNV confirmation. */
(function(){
'use strict';
const CASE='MTB_CRC_005_v1_3',FOLDER='assets/mtb_crc_005/',P=window.MolPathPresentationA6;
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===CASE;
const de=()=>(window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de')==='de';
const W={de:{
order:'Molekulare Progressionsdiagnostik. Vorbefunde anbei.',
prior:'Initialer RAS/BRAF-Wildtyp, pMMR/MSS; HER2 an der Baseline nicht untersucht. Progressions-Vorinformation: weiterhin RAS/BRAF ohne relevanten Nachweis und ERBB2-CNV-Hinweis. Eigene molekulare Ergebnisse separat beurteilen.',
qc:'Lebermetastasenbiopsie L3, ca. 65 % Tumor, DNA-QC sehr gut; neun Schnitte verfügbar.',
ngs:'KRAS/NRAS und BRAF ohne relevante Mutation im untersuchten Panel; ERBB2 hochgradige Copy-number-Erhöhung.',
ras:'KRAS/NRAS Exons 2, 3 und 4: keine relevante Mutation nachweisbar.',
braf:'BRAF negativ (p.V600E nicht nachweisbar); Aussage auf die Einzeltestung begrenzt.',
ihc:'HER2 IHC 3+ (starke membranöse Proteinexpression); keine direkte Messung der ERBB2-Genkopien.',
ish:'ERBB2-Amplifikation durch ISH/FISH nachgewiesen; keine Aussage zur Proteinexpression aus ISH allein.',
mmr:'pMMR: nukleäre Expression der vier MMR-Proteine erhalten.',
msi:'MSS – mikrosatellitenstabil im eigenen validierten MSI-Assay.',
complete:'Eigene Progressionsdiagnostik bestätigt RAS/BRAF ohne relevanten Nachweis und ERBB2-Amplifikation. HER2 ist ein möglicher alternativer anti-EGFR-Resistenz- und Targetkontext; Akquisition ohne Baseline-HER2 nicht bewiesen.',
partial:'Teilbefund: eigene Progressionsdiagnostik und/oder orthogonale ERBB2-Amplifikationsbestätigung unvollständig. Vorinformation nicht mit eigenem Befund gleichsetzen.',
selection:'RAS-Wildtyp ist eine therapeutisch relevante Selektionsinformation im linksseitigen mCRC, keine Garantie dauerhafter anti-EGFR-Sensitivität. Andere Resistenzwege bleiben möglich.',
therapy:'Bei nachgewiesenem HER2 IHC 3+ HER2-gerichtete Optionen im MTB bewerten. Trastuzumab-Deruxtecan ist in der EU bei vorbehandelten inoperablen/metastasierten IHC-3+-soliden Tumoren ohne zufriedenstellende Therapieoption zugelassen; keine automatische Zweitlinienindikation.',
noIhc:'HER2-Proteinexpression nicht selbst untersucht. Bei Therapieplanung den entitätsspezifischen HER2-Status und die jeweiligen Zulassungskriterien berücksichtigen; IHC 3+ nicht aus Amplifikation ableiten.',
noIsh:'Orthogonale ERBB2-Amplifikationsbestätigung ausstehend; Proteinexpression oder NGS-CNV-Hinweis allein nicht als ISH-Ergebnis ausgeben.',
noNgs:'Eigenes Progressionspanel fehlt; Vorbefund bleibt als solcher dokumentiert.',
material:'Neun verfügbare Schnitte überschritten. Aus diesem Material kein vollständiger Lauf ableitbar; Anforderung korrigieren oder weitere Materialgewinnung klären.',
pan:'PAN-Panel benötigt acht Schnitte; mit HER2-ISH (zwei Schnitte) werden die neun verfügbaren Schnitte überschritten. Fokussiertes Colon-NGS + HER2-IHC/ISH passt (sechs Schnitte).',
budget:'Kostenrahmen 1050 Punkte überschritten; materialgerechte fokussierte Anforderung bevorzugen.',
timing:'MTB in fünf Tagen: parallele Durchführung von fokussiertem NGS (fünf Arbeitstage) und HER2-IHC/ISH (drei Arbeitstage) einplanen; bei längerer TAT Zwischeninformation.',
summary:'RAS-Wildtyp als Selektionsbefund verstehen; eigenes fokussiertes Progressionspanel und validierte HER2-Bestätigung kombinieren. Proteinexpression und Genamplifikation trennen; keine sichere Akquisition ohne Baseline behaupten.',
confirm:'HER2-Amplifikation orthogonal bestätigen; IHC-Expression separat berichten.',turn:'Selektionsmarker, Resistenz und Target',documents:'Klinische Unterlagen',
low:'Vorbefund ausreichend dokumentiert; nur bei neuer klinischer Fragestellung wiederholen.',
scope:'BRAF negativ bezüglich p.V600E; keine Aussage zu anderen BRAF-Varianten.',
combo:'Validierter CRC-spezifischer kombinierter IHC/ISH-Algorithmus (Proteinexpression und Amplifikation).',
recommended:'Fallbezogen empfohlen',optional:'Optional / Kontext',notPriority:'Niedrige Priorität',priorLabel:'Vorbefunde',ngsLabel:'Eigenes Progressionspanel',rasLabel:'Erweiterter RAS-Status',brafLabel:'BRAF p.V600E',ihcLabel:'HER2-IHC',ishLabel:'ERBB2-ISH/FISH',mmrLabel:'Eigene MMR-IHC',msiLabel:'Eigene MSI-Analyse'
},en:{
order:'Molecular testing at progression. Prior reports enclosed.',
prior:'Baseline RAS/BRAF wild type, pMMR/MSS; HER2 not assessed at baseline. Prior progression information: no relevant RAS/BRAF finding, ERBB2 CNV signal. Assess own molecular findings separately.',
qc:'Liver metastasis biopsy L3, approx. 65% tumor, excellent DNA QC; nine sections available.',
ngs:'No relevant KRAS/NRAS or BRAF mutation in assayed panel; high-level ERBB2 copy-number increase.',
ras:'KRAS/NRAS exons 2, 3 and 4: no relevant mutation detected.',
braf:'BRAF negative (p.V600E not detected); limited to the single-target assay.',
ihc:'HER2 IHC 3+ (strong membranous protein expression); not a direct gene-copy measurement.',
ish:'ERBB2 amplification detected by ISH/FISH; ISH alone does not establish protein expression.',
mmr:'pMMR: nuclear expression of all four MMR proteins retained.',
msi:'MSS – microsatellite stable in the own validated MSI assay.',
complete:'Own progression testing confirms no relevant RAS/BRAF mutation and ERBB2 amplification. HER2 is a potential alternative anti-EGFR resistance and target context; acquisition is not proven without baseline HER2.',
partial:'Partial report: own progression panel and/or orthogonal ERBB2 amplification confirmation incomplete. Distinguish prior information from own findings.',
selection:'RAS wild type is a relevant selection criterion in left-sided mCRC, not a guarantee of lasting anti-EGFR sensitivity. Other resistance mechanisms remain possible.',
therapy:'For documented HER2 IHC 3+, review HER2-directed options at the MTB. Trastuzumab deruxtecan is EU-authorized in previously treated unresectable/metastatic IHC3+ solid tumors without satisfactory treatment options; not an automatic second-line indication.',
noIhc:'HER2 protein expression not independently examined. Review entity-specific HER2 status and applicable indications; do not infer IHC 3+ from amplification.',
noIsh:'Orthogonal ERBB2 amplification confirmation pending; do not report IHC or NGS CNV signal as an ISH result.',
noNgs:'Own progression panel missing; prior report remains documented as such.',
material:'Nine available sections exceeded. No complete run can be inferred from this material; revise the order or clarify additional tissue.',
pan:'Pan panel requires eight sections; with HER2 ISH (two sections) this exceeds the nine available. Focused colon NGS plus HER2 IHC/ISH fits (six sections).',
budget:'Budget of 1050 points exceeded; prefer focused tissue-sparing orders.',
timing:'MTB in five days: schedule focused NGS (five working days) and HER2 IHC/ISH (three working days) in parallel; give interim information if delayed.',
summary:'Interpret RAS wild type as selection information; combine own focused progression panel and validated HER2 confirmation. Separate protein expression and gene amplification; no claim of acquisition without baseline.',
confirm:'Confirm HER2 amplification orthogonally and report IHC expression separately.',turn:'Selection marker, resistance and target',documents:'Clinical documents',
low:'Adequately documented prior result; repeat only for a new clinical question.',
scope:'BRAF negative for p.V600E; does not exclude other BRAF variants.',
combo:'Validated CRC-specific combined IHC/ISH algorithm (protein expression and amplification).',
recommended:'Case-specific recommendation',optional:'Optional / contextual',notPriority:'Low priority',priorLabel:'Prior results',ngsLabel:'Own progression panel',rasLabel:'Extended RAS status',brafLabel:'BRAF p.V600E',ihcLabel:'HER2 IHC',ishLabel:'ERBB2 ISH/FISH',mmrLabel:'Own MMR IHC',msiLabel:'Own MSI assay'
}};
const words=()=>W[de()?'de':'en'];
P.register(CASE,(c,d,lang)=>{const w=W[lang==='de'?'de':'en'];const intake=c.story.find(s=>s.id==='intake');if(intake?.items?.[2])intake.items[2][1]=w.order;
 if(c.result_sections){const results=[w.ngs,w.ras,w.braf,w.ish,w.ihc,lang==='de'?'Nur den tatsächlich untersuchten MMR- bzw. MSI-Status berichten.':'Report only the actually tested MMR or MSI status.'];c.result_sections.forEach((s,i)=>{if(results[i])s.result=results[i];});}
 c.complete_interpretation=w.complete+' '+w.selection;c.partial_interpretation=w.partial;c.optimal_summary=w.summary;
 if(d){if(d.twist){d.twist.title=w.turn;d.twist.content=w.confirm;}if(d.instructor_notes)d.instructor_notes.model_answer=w.summary+' '+w.therapy;}
});P.refresh(CASE);
const evidence=new WeakMap(),data=()=>state.report&&evidence.get(state.report);
function observe(){const t=totals(),ok=t.sections<=9,sel=new Set(state.selected),has=x=>ok&&sel.has(x),ngs=has('colon_ngs_panel')||has('broad_pan_panel'),ish=has('her2_crc_ihc_ish')||has('her2_fish'),ihc=has('her2_crc_ihc_ish')||has('her2_ihc');return {ok,ngs,ish,ihc,ras:ngs||has('ras_panel_crc'),braf:ngs||has('braf_v600e_crc')||has('braf_pcr'),mmr:has('mmr_ihc'),msi:has('msi_pcr_ngs')||has('broad_pan_panel'),pan:sel.has('broad_pan_panel'),points:t.points,tat:t.tat,complete:ngs&&ish};}
const missing=missingTests;missingTests=function(){if(!active())return missing.apply(this,arguments);let e=observe(),out=[];if(!e.ngs)out.push('colon_ngs_panel');if(!e.ish)out.push('her2_crc_ihc_ish');return out;};
const score=patientScore;patientScore=function(){if(!active())return score.apply(this,arguments);const c=activeCase,e=observe();try{activeCase={...c,budget:{...c.budget,sections_max:9,tat_goal:5},required_groups:c.required_groups.map(g=>({...g,tests:e.ok?[...g.tests]:[]}))};return score.apply(this,arguments);}finally{activeCase=c;}};
const warn=warnings;warnings=function(){if(!active())return warn.apply(this,arguments);const c=activeCase;try{activeCase={...c,budget:{...c.budget,sections_max:9,tat_goal:5}};return warn.apply(this,arguments);}finally{activeCase=c;}};
const stat=methodStatus;methodStatus=function(id){if(!active())return stat.apply(this,arguments);const w=words();if(['colon_ngs_panel','her2_crc_ihc_ish','her2_fish'].includes(id))return{kind:'recommended',label:w.recommended};if(['mmr_ihc','msi_pcr_ngs'].includes(id))return{kind:'low_value',label:w.notPriority};if(['her2_ihc','ras_panel_crc','braf_v600e_crc','braf_pcr','broad_pan_panel'].includes(id))return{kind:'optional',label:w.optional};return stat.apply(this,arguments);};
const rule=v15RuleRec;v15RuleRec=function(){const r=rule.apply(this,arguments);if((arguments[0]||activeCase)?.id!==CASE)return r;return {...r,recommended:['colon_ngs_panel','her2_crc_ihc_ish','her2_fish'],low_value_examples:[...new Set([...(r.low_value_examples||[]),'mmr_ihc','msi_pcr_ngs'])]};};
const build=buildReport;
buildReport=function(){if(!active())return build.apply(this,arguments);const original=activeCase,w=words(),e=observe();let r;try{activeCase=P.case(CASE)||original;r=build.apply(this,arguments);}finally{activeCase=original;}
 r.kind=e.complete?'complete':'partial'; r.findings=[[w.priorLabel,w.prior],['QC',w.qc]];
 if(e.ngs)r.findings.push([w.ngsLabel,w.ngs]);else{if(e.ras)r.findings.push([w.rasLabel,w.ras]);if(e.braf)r.findings.push([w.brafLabel,w.braf]);}
 if(e.ihc)r.findings.push([w.ihcLabel,w.ihc]);if(e.ish)r.findings.push([w.ishLabel,w.ish]);if(e.mmr)r.findings.push([w.mmrLabel,w.mmr]);if(e.msi)r.findings.push([w.msiLabel,w.msi]);
 r.interpretation=[e.complete?w.complete:w.partial,w.selection];if(!e.ok){r.interpretation.push(w.material);if(e.pan)r.interpretation.push(w.pan);}
 else{if(!e.ngs)r.interpretation.push(w.noNgs);if(!e.ish)r.interpretation.push(w.noIsh);if(!e.ihc)r.interpretation.push(w.noIhc);if(e.ihc)r.interpretation.push(w.therapy);}
 if(e.points>1050)r.interpretation.push(w.budget);if(e.tat>5)r.interpretation.push(w.timing);evidence.set(r,e);return r;};
const mb=missingButton;missingButton=function(){if(active()&&data()&&(!data().ok||data().pan&&!data().ish))return '';return mb.apply(this,arguments);};
function resultText(){const r=state.report,w=words();if(!r)return '<p>'+esc(w.partial)+'</p>';return r.interpretation.map(x=>'<p>'+esc(x)+'</p>').join('');}
const twist=v17TwistBlock;v17TwistBlock=function(){if(!active())return twist.apply(this,arguments);return state.report&&state.finalized?'<div class="v17-twist"><h4>'+esc(words().turn)+'</h4>'+resultText()+'</div>':'';};
const debrief=v17DebriefBlock;v17DebriefBlock=function(){if(!active())return debrief.apply(this,arguments);if(state.step==='report'||!state.finalized)return '';return '<div class="v17-debrief"><h3>Deep-Dive Debrief</h3>'+resultText()+'<p>'+esc(words().summary)+'</p></div>';};
const exportTwist=v18TwistHtml;v18TwistHtml=function(){if(!active())return exportTwist.apply(this,arguments);return state.report?'<h2>'+esc(words().turn)+'</h2>'+resultText():'';};
const optimal=optimalSummaryText;optimalSummaryText=function(){return active()?words().summary:optimal.apply(this,arguments);};
const caps={'01_order':['Anforderungsschein','Referral form'],'02_prior':['Initialer Molekularbefund','Baseline molecular report'],'03_ct':['CT-Verlauf Leber','Liver CT follow-up'],'04_he':['HE Lebermetastase','Liver metastasis H&E'],'05_material':['Materialprüfung L3','L3 tissue inventory'],'06_ngs':['Eigenes NGS-Profil','Own NGS profile'],'07_ihc':['HER2-IHC','HER2 IHC'],'08_fish':['ERBB2-ISH/FISH','ERBB2 ISH/FISH'],'09_mtb':['Integrierter MTB-Befund','Integrated MTB report']},prelim={intake:['01_order'],history:['02_prior','03_ct'],histo:['04_he'],material:['05_material']};
function figures(keys){if(!keys.length)return '';const lang=de()?0:1;return '<aside class="crc47-evidence"><h4>'+esc(words().documents)+'</h4><div class="crc47-grid">'+keys.map(k=>{const title=caps[k][lang],url=FOLDER+k+'.webp';return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+url+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+url+'" alt="'+esc(title)+'"></a></figure>';}).join('')+'</div></aside>';}
const content=renderContent;renderContent=function(){let html;const c=activeCase;if(active()&&state.step==='order'){try{activeCase={...c,budget:{...c.budget,sections_max:9,tat_goal:5}};html=content.apply(this,arguments);}finally{activeCase=c;}}else html=content.apply(this,arguments);if(!active()||typeof html!=='string')return html;const w=words(),e=data();if(state.step==='order'){for(const [id,info] of [['her2_crc_ihc_ish',w.combo],['braf_v600e_crc',w.scope],['mmr_ihc',w.low],['msi_pcr_ngs',w.low],['broad_pan_panel',w.pan]]){const start=html.indexOf("toggleTest('"+id+"')");if(start<0)continue;const end=html.indexOf('</label>',start);if(end<0)continue;const part=html.slice(start,end).replace(/(<div class="small muted(?: method-info)?">)[\s\S]*?(<\/div>)/,'$1'+esc(info)+'$2');html=html.slice(0,start)+part+html.slice(end);}}
 let keys=[...(prelim[state.step]||[])];if(state.step==='report'&&e?.ok){if(e.ngs)keys.push('06_ngs');if(e.ihc)keys.push('07_ihc');if(e.ish)keys.push('08_fish');}if(state.step==='mtb'&&state.finalized&&e?.complete&&e.ihc)keys.push('09_mtb');
 const correction=state.step==='report'&&e&&(!e.ok||e.pan&&!e.ish)?'<div class="warnbox"><p>'+esc(e.ok?w.pan:w.material)+'</p><button class="btn primary" onclick="gotoStep(\'order\')">'+(de()?'Auftrag korrigieren':'Revise order')+'</button></div>':'';
 const more=figures(keys)+correction;if(!more)return html;const end=html.lastIndexOf('</section>');return end>=0?html.slice(0,end)+more+html.slice(end):html+more;};
const css=document.createElement('style');css.id='crc47-evidence-css';css.textContent='.crc47-evidence{margin:18px 0 4px;border-top:1px solid #d5e0e9;padding-top:10px}.crc47-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:14px}.crc47-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}.crc47-grid figcaption{font-weight:750;padding:9px 11px;background:white}.crc47-grid a{display:block}.crc47-grid img{display:block;width:100%;height:auto;object-fit:contain}.crc47-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}';document.head.appendChild(css);
})();
