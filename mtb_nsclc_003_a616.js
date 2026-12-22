/* A6.16 dot40: MTB_NSCLC_003. Case-local presentation and evidence-bound report. */
(function(){
'use strict';
const CASE='MTB_NSCLC_003_v1_3', FOLDER='assets/mtb_nsclc_003/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===CASE;
const P=window.MolPathPresentationA6;
const de=()=> (window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de')==='de';
const W={de:{
 order:'Molekulare Abklärung zur Therapieplanung. Externer DNA-NGS-Vorbefund anbei.',
 prior:'Externes DNA-NGS ohne relevante DNA-Alteration in den erfassten EGFR-, KRAS-, BRAF-, MET- und ERBB2-Regionen; keine belastbar dokumentierte breite Fusionserfassung. Eine MET-Exon-14-Skipping-Aussage ist daraus allein nicht ableitbar.',
 prelim:'Tumorzellanteil ausreichend. RNA-Vorprüfung grenzwertig bis ausreichend; endgültige RNA-QC nur bei durchgeführtem RNA-Assay.',
 dna:'Kein relevanter SNV-/Indel-Treiber in den untersuchten Regionen nachweisbar. Keine belastbare Aussage zum vollständigen Fusionsstatus oder zu MET-Exon-14-Skipping allein aufgrund des DNA-Negativbefunds.',
 rna:'RNA nach QC verwertbar. KIF5B::RET-Fusion nachweisbar, exprimiert und in-frame.',
 fish:'Gezielte FISH setzt ein Zielgen voraus. Ohne Zielgen ist kein spezifischer positiver Befund ableitbar; die breite Fusionsfrage bleibt offen.',
 fishConfirmed:'Gerichtete RET-Break-apart-FISH nach RNA-Hinweis: RET-Rearrangement nachgewiesen. Die FISH bestimmt den Fusionspartner nicht.',
 complete:'Therapierelevante KIF5B::RET-Fusion im RNA-Assay nachgewiesen. Der externe DNA-Befund schließt sie nicht aus. RET-gerichtete Therapieoption (Selpercatinib) im klinischen und Zulassungskontext im MTB bewerten.',
 partial:'Teilbefund: Die breite Fusionsfrage bleibt offen. Keine vollständige Treibernegativität attestieren.',
 goal:'Therapierelevanz tatsächlich nachgewiesener Fusion einordnen; bei offenem Status keine Treibernegativität behaupten',
 timing:'Das reguläre MTB an Tag 5 liegt vor dem Ergebnis der RNA-Analyse (regulär 6 Arbeitstage; kombiniertes Panel 9). Dringlichkeit koordinieren, zunächst Zwischenbefund, finale Einordnung nach Ergebnis.',
 noMaterial:'Materialgrenze: Die Anforderung überschreitet die acht verfügbaren Schnitte. Kein vollständiger Lauf aus diesem Material ableitbar; Auftrag priorisieren oder weiteres Material klären.',
 summary:'Methodenteil des externen DNA-Befunds prüfen; offene Fusionsfrage mit einer ausreichend breiten RNA-basierten Analyse klären. Gezielte FISH bei konkreter Hypothese oder nach RNA-Nachweis. Klinische Frist separat berücksichtigen.',
 noResult:'Fusionsstatus nicht ausreichend geklärt. Ein breites RNA-Panel wäre die passende Ergänzung; eine positive Fusion wird ohne tatsächlichen RNA-Nachweis nicht als Befund vorweggenommen.',
 turn:'Methodengrenze und Befund', documents:'Klinische Unterlagen', qcPre:'QC-Vorprüfung', qc:'RNA-QC',
 rnaQc:'RNA knapp, nach QC für den gewählten RNA-Fusionsassay verwertbar.'
},en:{
 order:'Molecular work-up for treatment planning. External DNA-NGS report enclosed.',
 prior:'External DNA-NGS: no relevant DNA alteration within tested regions of EGFR, KRAS, BRAF, MET or ERBB2. Broad fusion coverage is not documented; DNA negativity alone does not establish absence of MET exon 14 skipping.',
 prelim:'Tumor content adequate. Preliminary RNA assessment borderline to adequate; final RNA QC requires an actual RNA assay.',
 dna:'No relevant SNV/indel driver in the assayed regions. This DNA-negative result alone does not establish complete fusion negativity or absence of MET exon 14 skipping.',
 rna:'RNA usable after QC. Expressed, in-frame KIF5B::RET fusion detected.',
 fish:'Targeted FISH requires a specified target gene. No specific positive finding can be inferred without a target; broad fusion status remains open.',
 fishConfirmed:'Directed RET break-apart FISH after the RNA finding: RET rearrangement detected. FISH does not establish the fusion partner.',
 complete:'Therapeutically relevant KIF5B::RET fusion detected by RNA assay. The external DNA report does not exclude it. Consider RET-targeted treatment (selpercatinib) in the MTB in the clinical and regulatory context.',
 partial:'Partial report: broad fusion status remains open. Do not claim complete driver negativity.',
 goal:'Interpret therapeutic relevance of an actually detected fusion; do not claim driver negativity while status remains open',
 timing:'The planned MTB on day 5 precedes routine RNA results (6 working days; combined panel 9). Coordinate urgency, give an interim report, and review the final result when available.',
 noMaterial:'Material limit: the order exceeds eight available sections. A complete run cannot be inferred; prioritize testing or clarify additional material.',
 summary:'Review the external DNA assay scope and resolve the open fusion question using a sufficiently broad RNA assay. Targeted FISH requires a specific hypothesis or RNA finding. Address the clinical deadline separately.',
 noResult:'Fusion status remains unresolved. Broad RNA testing would be the appropriate addition; do not report a positive fusion without actual RNA evidence.',turn:'Assay limitations and findings',documents:'Clinical documents',qcPre:'Preliminary QC',qc:'RNA QC',rnaQc:'RNA limited but usable after QC for the selected fusion assay.'
}};
const words=()=>W[de()?'de':'en'];
const RNA=['fusion_rna_ngs','rna_fusion_panel','broad_pan_panel'];
const sec=(c,id)=>c.result_sections?.find(s=>s.test_any?.includes(id));
P.register(CASE,(c,d,lang)=>{
 const w=W[lang==='de'?'de':'en'];
 if(lang==='de')c.title=c.title.replace('jungem Nie-Raucher','junger Nie-Raucherin');
 const intake=c.story.find(s=>s.id==='intake'),history=c.story.find(s=>s.id==='history');
 if(intake?.items?.[2])intake.items[2][1]=w.order;
 if(history?.items?.[2])history.items[2][1]=w.prior;
 if(sec(c,'dna_lung_panel'))sec(c,'dna_lung_panel').result=w.dna;
 if(sec(c,'fusion_rna_ngs'))sec(c,'fusion_rna_ngs').result=w.rna;
 if(sec(c,'fusion_fish'))sec(c,'fusion_fish').result=w.fish;
 if(c.always_findings?.[0])c.always_findings[0]=[w.qcPre,w.prelim];
 c.complete_interpretation=w.complete;c.partial_interpretation=w.partial;
 const check=c.mtb_checks?.find(x=>x[0]==='fusion');if(check)check[1]=w.goal;
 c.optimal_summary=w.summary;
 if(d?.pre_results?.[2])d.pre_results[2].content=w.prelim;
 if(d?.context_cards?.[2])d.context_cards[2].content=w.prelim+(lang==='de'?' Acht Schnitte, Leberbiopsie mit 35–40 % Tumor.':' Eight sections; liver biopsy with 35–40% tumor.');
});
P.refresh(CASE);
const evidence=new WeakMap();
const data=()=>state.report&&evidence.get(state.report);
const build=buildReport;
buildReport=function(){
 if(!active())return build.apply(this,arguments);
 const original=activeCase;let r;const selected=new Set(state.selected);const w=words();
 try{activeCase=P.case(CASE)||original;r=build.apply(this,arguments);}finally{activeCase=original;}
 const feasible=r.totals.sections<=8;
 const rna=feasible&&RNA.some(x=>selected.has(x)); const fish=rna&&selected.has('fusion_fish');
 if(!feasible){r.kind='partial';r.findings=[[w.qcPre,w.prelim]];r.interpretation=[w.noMaterial,w.partial];r.warnings.push(['warn',w.noMaterial]);}
 else{
  if(fish){const i=activeCase.result_sections.findIndex(s=>s.test_any?.includes('fusion_fish')); const label=activeCase.result_sections[i].label; const row=r.findings.find(f=>f[0]===label); if(row)row[1]=w.fishConfirmed;}
  if(rna){r.findings.push([w.qc,w.rnaQc]);r.interpretation=[w.complete,w.timing];if(fish)r.interpretation.push(de()?'Die gezielte FISH erfolgt nach dem RNA-Hinweis; eine zusätzliche sequenzielle Laufzeit ist einzuplanen.':'Directed FISH follows the RNA finding; allow additional sequential turnaround time.');}
  else r.interpretation=[w.partial,w.timing];
 }
 evidence.set(r,{rna,fish,feasible});return r;
};
// A selected method is not a returned finding. Do not present model-case results
// in the live report, incomplete MTB, or the exported report. The instructor's
// model answer is clearly distinct from observed findings.
const twist=v17TwistBlock;
v17TwistBlock=function(d,compact){if(!active())return twist.apply(this,arguments);if(!state.report||!state.finalized)return '';return caseTurn();};
function caseTurn(){const w=words(),e=data();return '<div class="v17-twist"><h4>'+esc(w.turn)+'</h4><p>'+esc(e?.rna?w.complete:w.noResult)+'</p>'+(e?.fish?'<p>'+esc(w.fishConfirmed)+'</p>':'')+'<p>'+esc(w.timing)+'</p></div>';}
const debrief=v17DebriefBlock;
v17DebriefBlock=function(){if(!active())return debrief.apply(this,arguments);if(state.step==='report'||!state.finalized)return '';return '<div class="v17-debrief"><h3>Deep-Dive Debrief</h3>'+caseTurn()+'<p>'+esc(words().summary)+'</p></div>';};
const exportTwist=v18TwistHtml;
v18TwistHtml=function(){if(!active())return exportTwist.apply(this,arguments);return state.report?'<h2>'+esc(words().turn)+'</h2>'+caseTurn():'';};
const optimal=optimalSummaryText;
optimalSummaryText=function(){return active()?words().summary:optimal.apply(this,arguments);};
const captions={
 '01_order':['Anforderungsschein','Referral form'],'02_ct':['CT-Vorbefund','CT images'],'03_external_dna':['Externer DNA-NGS-Vorbefund','External DNA-NGS report'],'04_ihc':['HE und Immunhistochemie','H&E and immunohistochemistry'],'05_material':['Materialprüfung','Specimen assessment'],'06_rna_qc':['RNA-QC','RNA QC'],'07_fusion':['RNA-Fusionsbefund','RNA fusion result'],'08_fish':['Gezielte RET-FISH','Targeted RET FISH'],'09_lis':['Integrierter Befund','Integrated report']};
const prelim={intake:['01_order'],history:['02_ct','03_external_dna'],histo:['04_ihc'],material:['05_material']};
function figures(keys){if(!keys.length)return '';const lang=de()?0:1;return '<aside class="nsclc40-evidence"><h4>'+esc(words().documents)+'</h4><div class="nsclc40-grid">'+keys.map(k=>{const title=captions[k][lang],url=FOLDER+k+'.webp';return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+url+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+url+'" alt="'+esc(title)+'"></a></figure>';}).join('')+'</div></aside>';}
const content=renderContent;
renderContent=function(){let html=content.apply(this,arguments);if(!active()||typeof html!=='string')return html;let keys=[...(prelim[state.step]||[])];const e=data();if(state.step==='report'&&e?.rna){keys.push('06_rna_qc','07_fusion');if(e.fish)keys.push('08_fish');}if(state.step==='mtb'&&state.finalized&&state.report?.kind==='complete'&&e?.rna)keys.push('09_lis');const correction=(state.step==='report'&&e&&!e.feasible)?'<div class="warnbox"><p>'+esc(words().noMaterial)+'</p><button class="btn primary" onclick="gotoStep(\'order\')">'+(de()?'Auftrag korrigieren':'Revise order')+'</button></div>':'';const more=figures(keys)+correction;if(!more)return html;const end=html.lastIndexOf('</section>');return end>=0?html.slice(0,end)+more+html.slice(end):html+more;};
const css=document.createElement('style');css.id='nsclc40-evidence-css';css.textContent='.nsclc40-evidence{margin:18px 0 4px;border-top:1px solid #d5e0e9;padding-top:10px}.nsclc40-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:14px}.nsclc40-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}.nsclc40-grid figcaption{font-weight:750;padding:9px 11px;background:white}.nsclc40-grid a{display:block}.nsclc40-grid img{display:block;width:100%;height:auto;object-fit:contain}.nsclc40-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}';document.head.appendChild(css);
})();
