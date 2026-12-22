/* A6.16 dot45: MTB_CRC_003 only. RAS, MMR and MSI independent; current EU first-line indication. */
(function(){
'use strict';
const CASE='MTB_CRC_003_v1_3', FOLDER='assets/mtb_crc_003/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===CASE;
const P=window.MolPathPresentationA6;
const de=()=> (window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de')==='de';
const W={de:{
 order:'Molekulare Zusatzdiagnostik zur Therapieplanung. BRAF-Vorbefund anbei.',
 prior:'BRAF p.V600E positiv im bereits vorliegenden Schnelltest-Vorbefund.',
 objective:'Rechtsseitigkeit, unabhängig erhobenen MMR/MSI-Kontext und BRAF-Befund in einer integrierten MTB-Aussage zusammenführen.',
 path:'Tatsächlich erhobene MMR-IHC- und MSI-Ergebnisse separat kommunizieren; nicht untersuchte Ebenen offenlassen.',
 check:'BRAF V600E nicht mit MSI-H gleichsetzen; nur tatsächlich erhobene MMR-/MSI-Ergebnisse separat kommunizieren',
 ras:'Keine relevante KRAS-/NRAS-Variante in den validiert untersuchten Regionen nachweisbar.',
 mmr:'pMMR: nukleäre Expression von MLH1, PMS2, MSH2 und MSH6 erhalten.',
 msi:'MSS – mikrosatellitenstabil im tatsächlich durchgeführten validierten MSI-Assay.',
 brafOwn:'BRAF p.V600E im eigenen BRAF-fähigen Assay bestätigt.',
 complete:'BRAF p.V600E, keine relevante KRAS-/NRAS-Variante in den untersuchten Regionen, pMMR und MSS. BRAF ist prognostisch ungünstig und therapeutisch relevant. Kein MSI-H/dMMR-assoziierter Immuntherapiepfad aus diesen Befunden ableitbar.',
 therapy:'Encorafenib + Cetuximab + FOLFOX ist in der EU zur Erstlinie des BRAF-V600E-mCRC zugelassen. Encorafenib + Cetuximab ohne FOLFOX ist nach vorausgegangener systemischer Therapie zugelassen. CRC-spezifische BRAF/EGFR-Strategie im klinischen Kontext bewerten, kein Melanom-BRAF/MEK-Schema.',
 partial:'Teilbefund: BRAF p.V600E ist aus dem Vorbefund bekannt; die Aussage ist auf die tatsächlich durchgeführten Untersuchungen begrenzt.',
 noRas:'Erweiterter RAS-Status nicht bestimmt.',noMmr:'MMR-Proteinexpression nicht untersucht.',noMsi:'Mikrosatellitenstatus nicht bestimmt; die Colon-DNA-NGS-Konfiguration allein ist nicht als MSI-validiert dokumentiert.',
 mlh1:'MLH1-Promotor-Methylierung: Bei erhaltener MLH1/PMS2-Expression ist dieser Reflex in der vorliegenden Konstellation nicht indiziert; kein Methylierungsergebnis im Lehrfall dokumentiert.',
 mlh1Unknown:'MLH1-Promotor-Methylierung: Reflexvoraussetzung (entsprechender MMR-Ausfall) nicht belegt; kein Methylierungsergebnis im Lehrfall dokumentiert.',
 summary:'BRAF-Vorbefund entitätsspezifisch einordnen, RAS vervollständigen und MMR-IHC sowie MSI-Analyse in diesem Lehrfall separat erheben. Bei fehlenden Ergebnissen keine Negativität unterstellen; CRC-spezifische BRAF-/EGFR-Therapie anhand der aktuellen EU-Zulassung und klinischen Situation bewerten.',
 material:'Die Anforderung überschreitet die zehn verfügbaren Schnitte. Kein vollständiger Lauf aus diesem Material ableitbar; Auftrag korrigieren oder weitere Materialgewinnung klären.',
 panNote:'Das Pan-Panel enthält MSI, benötigt jedoch acht Schnitte. Zusammen mit MMR-IHC (vier Schnitte) überschreitet es die tatsächliche Materialreserve.',
 colonInfo:'DNA-NGS für die abgedeckten Zielgene; diese Konfiguration ist nicht als MSI-validiert dokumentiert. MSI ggf. separat untersuchen.',
 turn:'MMR/MSI und die CRC-spezifische Targetlogik',documents:'Klinische Unterlagen',brafLabel:'BRAF-Vorbefund',rasLabel:'Erweiterter RAS-Status',mmrLabel:'MMR-IHC',msiLabel:'MSI-Analyse',brafOwnLabel:'Eigener BRAF-Befund',mlh1Label:'MLH1-Reflex',
 instructor:'Musterpfad: BRAF p.V600E bereits bekannt; erweiterter RAS ohne relevanten Nachweis, erhaltene MMR-Proteine und molekular MSS. Encorafenib + Cetuximab + FOLFOX ist in der EU zur Erstlinie zugelassen; Encorafenib + Cetuximab nach vorausgegangener systemischer Therapie. Keine MSI-H-Annahme aufgrund von BRAF allein.'
},en:{
 order:'Molecular testing for treatment planning. BRAF prior report enclosed.',
 prior:'BRAF p.V600E positive in the pre-existing rapid test report.',
 objective:'Integrate right-sidedness, independently obtained MMR/MSI context and BRAF result in the MTB interpretation.',
 path:'Communicate actual MMR IHC and MSI results separately; leave untested aspects unresolved.',
 check:'Do not equate BRAF V600E with MSI-H; report only actually obtained MMR/MSI results separately',
 ras:'No relevant KRAS/NRAS variant detected within validated assayed regions.',
 mmr:'pMMR: retained nuclear expression of MLH1, PMS2, MSH2 and MSH6.',
 msi:'MSS – microsatellite stable in the actually performed validated MSI assay.',
 brafOwn:'BRAF p.V600E confirmed in the own BRAF-capable assay.',
 complete:'BRAF p.V600E, no relevant KRAS/NRAS variant in assayed regions, pMMR and MSS. Adverse prognostic and therapeutically relevant BRAF context. These results do not support the MSI-H/dMMR-associated immunotherapy pathway.',
 therapy:'Encorafenib + cetuximab + FOLFOX is EU-authorized in first-line BRAF V600E mCRC. Encorafenib + cetuximab without FOLFOX is authorized after prior systemic therapy. Review CRC-specific BRAF/EGFR treatment in clinical context, not a melanoma BRAF/MEK regimen.',
 partial:'Partial report: BRAF p.V600E is known from the prior test; interpretation is limited to actually performed tests.',
 noRas:'Extended RAS status not determined.',noMmr:'MMR protein expression not examined.',noMsi:'Microsatellite status not determined; the colon DNA-NGS configuration alone is not documented as MSI-validated.',
 mlh1:'MLH1 promoter methylation: with retained MLH1/PMS2 expression, this reflex is not indicated in this constellation; no methylation result documented in the teaching case.',
 mlh1Unknown:'MLH1 promoter methylation: reflex prerequisite (relevant MMR loss) not established; no methylation result documented in the teaching case.',
 summary:'Interpret the prior BRAF result in its entity-specific context, complete RAS and obtain MMR IHC and MSI separately in this teaching case. Do not assume negativity for untested markers; evaluate CRC-specific BRAF/EGFR therapy according to current EU indications and clinical context.',
 material:'The order exceeds ten available sections. A complete run cannot be inferred; revise the order or clarify additional material.',
 panNote:'Pan-panel includes MSI but needs eight sections. Together with MMR IHC (four sections) it exceeds actual tissue reserve.',
 colonInfo:'DNA NGS for covered genes; this configuration is not documented as MSI-validated. Request MSI separately if appropriate.',
 turn:'MMR/MSI and CRC-specific target logic',documents:'Clinical documents',brafLabel:'Prior BRAF report',rasLabel:'Extended RAS status',mmrLabel:'MMR IHC',msiLabel:'MSI assay',brafOwnLabel:'Own BRAF result',mlh1Label:'MLH1 reflex',
 instructor:'Model pathway: BRAF p.V600E already known; extended RAS without relevant findings, retained MMR proteins and molecular MSS. Encorafenib + cetuximab + FOLFOX EU-authorized first-line; encorafenib + cetuximab after prior systemic treatment. Do not assume MSI-H from BRAF alone.'
}};
const words=()=>W[de()?'de':'en'];
P.register(CASE,(c,d,lang)=>{
 const w=W[lang==='de'?'de':'en'];const intake=c.story.find(s=>s.id==='intake');if(intake?.items?.[2])intake.items[2][1]=w.order;
 const keys=['ras','mmr','msi'];for(let i=0;i<keys.length;i++)if(c.result_sections?.[i])c.result_sections[i].result=w[keys[i]];
 if(c.always_findings?.[0])c.always_findings[0]=[w.brafLabel,w.prior];
 c.complete_interpretation=w.complete+' '+w.therapy;c.partial_interpretation=w.partial;c.optimal_summary=w.summary;
 const chk=c.mtb_checks?.find(x=>x[0]==='msi');if(chk)chk[1]=w.check;
 if(d){if(d.learning_objectives?.[3])d.learning_objectives[3]=w.objective;if(d.expected_path?.[3])d.expected_path[3]=w.path;
 if(d.twist){d.twist.title=w.turn;d.twist.content=lang==='de'?'Die Interpretation hängt vom tatsächlich abgeschlossenen MMR-/MSI-Assay ab.':'Interpretation depends on the actually completed MMR/MSI tests.';}
 if(d.instructor_notes)d.instructor_notes.model_answer=w.instructor;
 }
});P.refresh(CASE);
const evidence=new WeakMap();const data=()=>state.report&&evidence.get(state.report);
const rasIds=['ras_panel_crc','colon_ngs_panel','broad_pan_panel'],msiIds=['msi_pcr_ngs','broad_pan_panel'],brafIds=['braf_pcr','braf_v600e_crc','colon_ngs_panel','broad_pan_panel'];
function observed(){const feasible=totals().sections<=10;return {feasible,ras:feasible&&rasIds.some(x=>state.selected.has(x)),mmr:feasible&&state.selected.has('mmr_ihc'),msi:feasible&&msiIds.some(x=>state.selected.has(x)),ownBraf:feasible&&brafIds.some(x=>state.selected.has(x)),mlh1:feasible&&state.selected.has('mlh1_methylation'),pan:feasible&&state.selected.has('broad_pan_panel')};}
function groupView(){const c=activeCase,feasible=totals().sections<=10;return {...c,required_groups:c.required_groups.map(g=>({...g,tests:feasible?g.id==='msi'?g.tests.filter(x=>x!=='colon_ngs_panel'):[...g.tests]:[]}))};}
const miss=missingTests;missingTests=function(){if(!active())return miss.apply(this,arguments);const e=observed(),out=[];if(!e.ras)out.push('ras_panel_crc');if(!e.mmr)out.push('mmr_ihc');if(!e.msi)out.push('msi_pcr_ngs');return out;};
const score=patientScore;patientScore=function(){if(!active())return score.apply(this,arguments);const c=activeCase;try{activeCase=groupView();return score.apply(this,arguments);}finally{activeCase=c;}};
const status=methodStatus;methodStatus=function(id){if(active()&&id==='mlh1_methylation')return {kind:'low_value',label:de()?'Reflexindikation nicht belegt':'reflex indication not established'};return status.apply(this,arguments);};
const row=testRow;testRow=function(t){if(!active())return row.apply(this,arguments);const w=words(),info=t.id==='colon_ngs_panel'?w.colonInfo:t.id==='broad_pan_panel'?w.panNote:null;return row.call(this,info?{...t,info}:t);};
const build=buildReport;
buildReport=function(){
 if(!active())return build.apply(this,arguments);
 const original=activeCase,w=words(),e=observed();let r;try{activeCase=P.case(CASE)||original;r=build.apply(this,arguments);}finally{activeCase=original;}
 r.findings=[[w.brafLabel,w.prior]];r.kind=e.ras&&e.mmr&&e.msi?'complete':'partial';
 if(!e.feasible){r.interpretation=[w.material,w.partial];r.warnings.push(['warn',w.material]);}
 else{
  if(e.ownBraf)r.findings.push([w.brafOwnLabel,w.brafOwn]);if(e.ras)r.findings.push([w.rasLabel,w.ras]);if(e.mmr)r.findings.push([w.mmrLabel,w.mmr]);if(e.msi)r.findings.push([w.msiLabel,w.msi]);if(e.mlh1)r.findings.push([w.mlh1Label,e.mmr?w.mlh1:w.mlh1Unknown]);
  r.interpretation=[r.kind==='complete'?w.complete:w.partial];if(!e.ras)r.interpretation.push(w.noRas);if(!e.mmr)r.interpretation.push(w.noMmr);if(!e.msi)r.interpretation.push(w.noMsi);r.interpretation.push(w.therapy);if(e.pan&&!e.mmr)r.interpretation.push(w.panNote);
 }
 evidence.set(r,e);return r;
};
const missingUi=missingButton;missingButton=function(){if(active()&&data()&&(!data().feasible||data().pan&&!data().mmr))return '';return missingUi.apply(this,arguments);};
function resultText(){const e=data(),w=words();if(!e)return '<p>'+esc(w.partial)+'</p>';if(!e.feasible)return '<p>'+esc(w.material)+'</p>';const out=[e.ras&&e.mmr&&e.msi?w.complete:w.partial];if(!(e.ras&&e.mmr&&e.msi)){out.push(e.ras?w.ras:w.noRas,e.mmr?w.mmr:w.noMmr,e.msi?w.msi:w.noMsi);}out.push(w.therapy);return out.map(x=>'<p>'+esc(x)+'</p>').join('');}
const twist=v17TwistBlock;v17TwistBlock=function(){if(!active())return twist.apply(this,arguments);return state.report&&state.finalized?'<div class="v17-twist"><h4>'+esc(words().turn)+'</h4>'+resultText()+'</div>':'';};
const debrief=v17DebriefBlock;v17DebriefBlock=function(){if(!active())return debrief.apply(this,arguments);if(state.step==='report'||!state.finalized)return '';return '<div class="v17-debrief"><h3>Deep-Dive Debrief</h3>'+resultText()+'<p>'+esc(words().summary)+'</p></div>';};
const exportTwist=v18TwistHtml;v18TwistHtml=function(){if(!active())return exportTwist.apply(this,arguments);return state.report?'<h2>'+esc(words().turn)+'</h2>'+resultText():'';};
const optimal=optimalSummaryText;optimalSummaryText=function(){return active()?words().summary:optimal.apply(this,arguments);};
const captions={'01_order':['Anforderungsschein','Referral form'],'02_ct':['CT-Staging','CT staging'],'03_histo':['HE / CDX2 / SATB2','H&E / CDX2 / SATB2'],'04_braf_prior':['BRAF-Schnelltest-Vorbefund','Prior BRAF rapid test'],'05_material':['Materialprüfung','Specimen assessment'],'06_ras':['Erweiterter RAS-Status','Extended RAS status'],'07_mmr':['MMR-IHC','MMR IHC'],'08_msi':['MSI-Befund','MSI result'],'09_mtb':['Integrierter MTB-Befund','Integrated MTB report']};
const prelim={intake:['01_order'],history:['02_ct'],histo:['03_histo','04_braf_prior'],material:['05_material']};
function figures(keys){if(!keys.length)return '';const lang=de()?0:1;return '<aside class="crc45-evidence"><h4>'+esc(words().documents)+'</h4><div class="crc45-grid">'+keys.map(k=>{const title=captions[k][lang],url=FOLDER+k+'.webp';return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+url+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+url+'" alt="'+esc(title)+'"></a></figure>';}).join('')+'</div></aside>';}
const content=renderContent;renderContent=function(){let html=content.apply(this,arguments);if(!active()||typeof html!=='string')return html;let keys=[...(prelim[state.step]||[])];const e=data();if(state.step==='report'&&e?.feasible){if(e.ras)keys.push('06_ras');if(e.mmr)keys.push('07_mmr');if(e.msi)keys.push('08_msi');}if(state.step==='mtb'&&state.finalized&&state.report?.kind==='complete'&&e?.ras&&e.mmr&&e.msi)keys.push('09_mtb');const revise=state.step==='report'&&e&&(!e.feasible||e.pan&&!e.mmr);const correction=revise?'<div class="warnbox"><p>'+esc(e.feasible?words().panNote:words().material)+'</p><button class="btn primary" onclick="gotoStep(\'order\')">'+(de()?'Auftrag korrigieren':'Revise order')+'</button></div>':'';const more=figures(keys)+correction;if(!more)return html;const end=html.lastIndexOf('</section>');return end>=0?html.slice(0,end)+more+html.slice(end):html+more;};
const css=document.createElement('style');css.id='crc45-evidence-css';css.textContent='.crc45-evidence{margin:18px 0 4px;border-top:1px solid #d5e0e9;padding-top:10px}.crc45-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:14px}.crc45-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}.crc45-grid figcaption{font-weight:750;padding:9px 11px;background:white}.crc45-grid a{display:block}.crc45-grid img{display:block;width:100%;height:auto;object-fit:contain}.crc45-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}';document.head.appendChild(css);
})();
