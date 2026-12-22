/* A6.16 dot44: MTB_CHOL_001 only; separate DNA, IDH and partner-resolving RNA evidence. */
(function(){
'use strict';
const CASE='MTB_CHOL_001_v1_3', FOLDER='assets/mtb_chol_001/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===CASE;
const P=window.MolPathPresentationA6;
const de=()=> (window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de')==='de';
const W={de:{
 order:'Molekulare Untersuchung zur weiteren Therapieplanung. DNA-NGS-Vorbefund anbei.',core:'DNA-Profil und valide Fusionsdiagnostik',
 objective:'CCA-spezifische DNA- und RNA-Analytik passend zu Alterationsklassen und Therapiefrage auswählen.',
 opening:'Im hepatobiliären MTB liegt ein alter Molekularbefund mit der Überschrift „kein targetierbarer Befund“. Die 59-jährige Patientin mit intrahepatischem Cholangiokarzinom ist nach Erstlinientherapie progredient. Das damalige kleine DNA-only-Panel erfasste SNV/Indels; strukturelle Alterationen wurden nicht valide breit untersucht. Die nächste Therapielinie soll auf Grundlage einer entitätsspezifischen Profilierung geplant werden.',
 context:'IDH-Alterationen werden im CCA als molekulare Targetfrage eingeordnet. Neuroonkologische IDH-Surrogat-IHC und Methylierungsdiagnostik beantworten diese Frage nicht.',
 decision:'Planen Sie eine CCA-spezifische molekulare Abklärung für die nächste Therapielinie und begrenzen Sie die Befundaussagen auf validiert erfasste Alterationsklassen.',
 qc:'Tumoranteil ausreichend; DNA gut, RNA-Vorprüfung ausreichend. Endgültige Auswertbarkeit abhängig von der tatsächlich durchgeführten Analytik und Schnittreserve.',
 dna:'Keine relevanten IDH1/2-, BRAF-V600- oder ERBB2-Hotspot-Alterationen in den untersuchten DNA-Regionen nachweisbar. Keine Aussage zu HER2-Amplifikation/Proteinexpression oder nicht ausreichend erfassten Fusionen.',
 idh:'Keine relevante IDH1/2-Alteration in den untersuchten Regionen nachweisbar. Keine Aussage zu BRAF, ERBB2 oder FGFR2-Fusionen aus dieser isolierten Analyse.',
 fusion:'FGFR2::BICC1-RNA-Fusion nachgewiesen (partnerauflösender RNA-Assay). FISH allein könnte den Fusionspartner nicht bestimmen.',
 rnaQc:'RNA für die tatsächlich durchgeführte Fusionsanalyse auswertbar.',
 target:'FGFR2::BICC1-Fusion therapeutisch relevant. Pemigatinib und Futibatinib sind in der EU bei lokal fortgeschrittenem oder metastasiertem CCA mit FGFR2-Fusion/Rearrangement nach Progress unter mindestens einer vorausgegangenen systemischen Therapielinie zugelassen; im MTB bewerten.',
 complete:'FGFR2::BICC1-RNA-Fusion nachgewiesen; keine relevanten IDH1/2-, BRAF-V600- oder ERBB2-Hotspot-Alterationen in den untersuchten DNA-Regionen. Der frühere DNA-only-Negativbefund schloss strukturelle Alterationen nicht aus.',
 partial:'Teilbefund: Die Aussage ist auf die tatsächlich durchgeführten Untersuchungen begrenzt.',
 noDna:'Das eigene breitere CCA-DNA-Profil fehlt; aus der Fusionsdiagnostik oder isolierten IDH-Analyse keine Aussagen zu weiteren DNA-Markern ableiten.',
 noFusion:'FGFR2-Fusionsstatus offen; kein umfassender Ausschluss targetierbarer Alterationen.',
 idhContext:'Ivosidenib ist bei zuvor behandeltem lokal fortgeschrittenem oder metastasiertem CCA mit IDH1-R132-Mutation zugelassen, nicht bei beliebigen IDH2-Alterationen.',
 summary:'CCA-spezifisches DNA-Profil mit validierter struktureller FGFR2-Diagnostik kombinieren oder ein für beides validiertes DNA/RNA-Pan-Panel verwenden. DNA-only-Negativbefund methodisch begrenzen. Genotypspezifische Therapieoptionen und weitere Alterationsklassen nur nach tatsächlichem Befund im MTB einordnen.',
 material:'Die Anforderung überschreitet die zehn verfügbaren Schnitte. Kein vollständiger Lauf aus diesem Material ableitbar; Auftrag korrigieren oder weitere Materialgewinnung klären.',
 panNote:'Das in diesem Fall validierte kombinierte DNA/RNA-Pan-Panel erfasst beide Kernanforderungen (8 Schnitte, 9 Arbeitstage). Die fokussierte Kombination ist günstiger und schneller.',
 fgfrInfo:'In diesem Fall als validierter partnerauflösender RNA-Assay konfiguriert. Eine FISH allein weist keinen Fusionspartner nach.',
 dnaInfo:'DNA-SNV/Indel-Profil; strukturelle Fusionen separat mit validiertem RNA-Assay oder geeignetem kombinierten Panel beurteilen.',
 panInfo:'Kombiniertes, für die CCA-Kernanforderungen einschließlich FGFR2-RNA-Fusionen validiertes Panel; höherer Aufwand.',
 documents:'Klinische Unterlagen',qcLabel:'Material-QC',dnaLabel:'CCA-DNA-Profil',idhLabel:'Gezielte IDH1/2-Testung',fusionLabel:'FGFR2-RNA-Fusionsdiagnostik',rnaQcLabel:'RNA-QC',turn:'Assaygrenzen und Befund',
 instructor:'Musterpfad: CCA-DNA-Profil plus partnerauflösende FGFR2-RNA-Analyse (oder validiertes kombiniertes DNA/RNA-Pan-Panel). Bei abgeschlossenem Assay: FGFR2::BICC1, therapieentscheidend; IDH1/2, BRAF V600 und ERBB2-Hotspots ohne relevanten Nachweis in den untersuchten Regionen. FGFR-Inhibition als zugelassene Folgelinienoption einordnen.'
},en:{
 order:'Molecular testing for further treatment planning. DNA-NGS prior report enclosed.',core:'DNA profiling and validated fusion testing',
 objective:'Select CCA-specific DNA and RNA analysis appropriate to alteration classes and therapeutic question.',
 opening:'An old molecular report in the hepatobiliary MTB states “no targetable finding”. The 59-year-old patient with intrahepatic cholangiocarcinoma has progressed after first-line therapy. The prior small DNA-only panel focused on SNVs/indels; structural alteration coverage was not adequately validated. The next treatment line requires entity-specific profiling.',
 context:'In CCA, IDH alterations are molecular target questions. Neuro-oncological surrogate IHC and methylation testing do not answer that question.',
 decision:'Plan CCA-specific molecular profiling for the next treatment line and restrict conclusions to validated alteration classes actually tested.',
 qc:'Tumor content adequate; DNA good, preliminary RNA QC adequate. Final evaluability depends on actually performed analysis and remaining sections.',
 dna:'No relevant IDH1/2, BRAF V600 or ERBB2 hotspot alterations detected in assayed DNA regions. No inference concerning HER2 amplification/protein expression or inadequately covered fusions.',
 idh:'No relevant IDH1/2 alteration detected in assayed regions. This isolated assay provides no BRAF, ERBB2 or FGFR2 fusion result.',
 fusion:'FGFR2::BICC1 RNA fusion detected (partner-resolving RNA assay). FISH alone cannot establish the fusion partner.',
 rnaQc:'RNA evaluable for the actually performed fusion assay.',
 target:'FGFR2::BICC1 fusion is therapeutically relevant. Pemigatinib and futibatinib are EU-authorized for locally advanced or metastatic CCA with FGFR2 fusion/rearrangement progressing after at least one prior systemic therapy; discuss in the MTB.',
 complete:'FGFR2::BICC1 RNA fusion detected; no relevant IDH1/2, BRAF V600 or ERBB2 hotspot alterations in assayed DNA regions. The prior DNA-only negative result did not exclude structural alterations.',
 partial:'Partial report: interpretation is limited to the actually performed tests.',
 noDna:'The own broader CCA DNA profile is missing; fusion testing or isolated IDH analysis does not provide other DNA marker results.',
 noFusion:'FGFR2 fusion status unresolved; no comprehensive exclusion of targetable alterations.',
 idhContext:'Ivosidenib is authorized in previously treated locally advanced or metastatic CCA with an IDH1 R132 mutation, not arbitrary IDH2 alterations.',
 summary:'Use CCA-specific DNA profiling plus validated structural FGFR2 analysis or a combined DNA/RNA pan-panel validated for both. Restrict DNA-only negative conclusions to assay scope. Discuss genotype-specific therapy and other alteration classes only when actual results are available.',
 material:'The order exceeds the ten available sections. A complete run cannot be inferred; revise the order or clarify additional material.',
 panNote:'The combined DNA/RNA pan-panel validated in this case meets both core requirements (8 sections, 9 working days). Focused combination is cheaper and faster.',
 fgfrInfo:'Configured here as a validated partner-resolving RNA assay. FISH alone does not determine the fusion partner.',
 dnaInfo:'DNA SNV/indel profile; assess structural fusions separately by validated RNA assay or suitable combined panel.',
 panInfo:'Combined panel validated for the CCA core requirements including FGFR2 RNA fusions; higher resource use.',
 documents:'Clinical documents',qcLabel:'Material QC',dnaLabel:'CCA DNA profile',idhLabel:'Targeted IDH1/2 testing',fusionLabel:'FGFR2 RNA fusion testing',rnaQcLabel:'RNA QC',turn:'Assay limits and findings',
 instructor:'Model pathway: CCA DNA profile plus partner-resolving FGFR2 RNA assay (or validated combined DNA/RNA pan-panel). If completed: FGFR2::BICC1; IDH1/2, BRAF V600 and ERBB2 hotspots without relevant findings within assayed regions. FGFR inhibition is an authorized subsequent-line treatment option.'
}};
const words=()=>W[de()?'de':'en'];
P.register(CASE,(c,d,lang)=>{
 const w=W[lang==='de'?'de':'en'];const intake=c.story.find(s=>s.id==='intake');if(intake?.items?.[2])intake.items[2][1]=w.order;
 c.core_decision=w.core;if(c.learning_objectives?.[1])c.learning_objectives[1]=w.objective;if(c.v15){c.v15.core_decision=w.core;if(c.v15.learning_objectives?.[1])c.v15.learning_objectives[1]=w.objective;}const m=P.meta(CASE);if(m){m.core_decision=w.core;if(m.learning_objectives?.[1])m.learning_objectives[1]=w.objective;}
 if(c.result_sections?.[0])c.result_sections[0].result=w.dna;if(c.result_sections?.[1])c.result_sections[1].result=w.fusion;
 if(c.always_findings?.[0])c.always_findings[0]=[w.qcLabel,w.qc];c.complete_interpretation=w.complete;c.partial_interpretation=w.partial;c.optimal_summary=w.summary;
 if(d){d.opening_scene=w.opening;d.decision_task=w.decision;if(d.context_cards?.[3]){d.context_cards[3].title=lang==='de'?'Entitätsspezifische IDH-Analytik':'Entity-specific IDH testing';d.context_cards[3].content=w.context;}
  if(d.twist){d.twist.title=w.turn;d.twist.content=lang==='de'?'Die Interpretation hängt vom tatsächlich abgeschlossenen DNA- und RNA-Assay ab.':'Interpretation depends on the actually completed DNA and RNA assays.';}
  if(d.instructor_notes)d.instructor_notes.model_answer=w.instructor;
 }
});P.refresh(CASE);
const evidence=new WeakMap();const data=()=>state.report&&evidence.get(state.report);
// Pan-panel alternative meets BOTH groups, without altering the canonical case,
// selected IDs, material, time or cost. Apply the original score formula to this
// detached group view, and deny core credit if material is insufficient.
function groupView(){const c=activeCase,feasible=totals().sections<=10;return {...c,required_groups:c.required_groups.map(g=>({...g,tests:feasible?[...g.tests,'broad_pan_panel']:[]}))};}
const miss=missingTests;
missingTests=function(){if(!active())return miss.apply(this,arguments);if(totals().sections>10)return ['chol_panel','fgfr2_fusion'];if(state.selected.has('broad_pan_panel'))return [];return miss.apply(this,arguments);};
const score=patientScore;patientScore=function(){if(!active())return score.apply(this,arguments);const c=activeCase;try{activeCase=groupView();return score.apply(this,arguments);}finally{activeCase=c;}};
const status=methodStatus;methodStatus=function(id){if(active()&&id==='broad_pan_panel')return {kind:'optional',label:de()?'vollständige Alternative':'complete alternative'};return status.apply(this,arguments);};
const rule=v15RuleRec;v15RuleRec=function(){const r=rule.apply(this,arguments);if((arguments[0]||activeCase)?.id!==CASE)return r;return {...r,low_value_examples:(r.low_value_examples||[]).filter(x=>x!=='broad_pan_panel'),reflex_or_conditional:[...(r.reflex_or_conditional||[]).filter(x=>x!=='broad_pan_panel'),'broad_pan_panel']};};
const row=testRow;testRow=function(t){if(!active())return row.apply(this,arguments);const w=words(),info=t.id==='fgfr2_fusion'?w.fgfrInfo:t.id==='chol_panel'?w.dnaInfo:t.id==='broad_pan_panel'?w.panInfo:null;return row.call(this,info?{...t,info}:t);};
const build=buildReport;
buildReport=function(){
 if(!active())return build.apply(this,arguments);
 const original=activeCase,selected=new Set(state.selected),w=words();let r;
 try{activeCase=P.case(CASE)||original;r=build.apply(this,arguments);}finally{activeCase=original;}
 const feasible=r.totals.sections<=10,pan=feasible&&selected.has('broad_pan_panel'),dna=feasible&&(selected.has('chol_panel')||pan),idh=feasible&&selected.has('idh1_chol'),fusion=feasible&&(selected.has('fgfr2_fusion')||pan);
 r.findings=[[w.qcLabel,w.qc]];r.kind=dna&&fusion?'complete':'partial';
 if(!feasible){r.interpretation=[w.material,w.partial];r.warnings.push(['warn',w.material]);}
 else{
  if(dna)r.findings.push([w.dnaLabel,w.dna]);if(idh)r.findings.push([w.idhLabel,w.idh]);if(fusion)r.findings.push([w.rnaQcLabel,w.rnaQc],[w.fusionLabel,w.fusion]);
  r.interpretation=[dna&&fusion?w.complete:w.partial];if(!dna)r.interpretation.push(w.noDna);if(!fusion)r.interpretation.push(w.noFusion);if(fusion)r.interpretation.push(w.target);if(dna||idh)r.interpretation.push(w.idhContext);if(pan)r.interpretation.push(w.panNote);
 }
 evidence.set(r,{dna,idh,fusion,pan,feasible});return r;
};
const missingUi=missingButton;missingButton=function(){if(active()&&data()&&!data().feasible)return '';return missingUi.apply(this,arguments);};
function resultText(){const e=data(),w=words();if(!e)return '<p>'+esc(w.partial)+'</p>';if(!e.feasible)return '<p>'+esc(w.material)+'</p>';const out=[e.dna&&e.fusion?w.complete:w.partial];if(!e.dna)out.push(w.noDna);if(!e.fusion)out.push(w.noFusion);if(e.fusion)out.push(w.target);if(e.dna||e.idh)out.push(w.idhContext);return out.map(x=>'<p>'+esc(x)+'</p>').join('');}
const twist=v17TwistBlock;v17TwistBlock=function(){if(!active())return twist.apply(this,arguments);return state.report&&state.finalized?'<div class="v17-twist"><h4>'+esc(words().turn)+'</h4>'+resultText()+'</div>':'';};
const debrief=v17DebriefBlock;v17DebriefBlock=function(){if(!active())return debrief.apply(this,arguments);if(state.step==='report'||!state.finalized)return '';return '<div class="v17-debrief"><h3>Deep-Dive Debrief</h3>'+resultText()+'<p>'+esc(words().summary)+'</p></div>';};
const exportTwist=v18TwistHtml;v18TwistHtml=function(){if(!active())return exportTwist.apply(this,arguments);return state.report?'<h2>'+esc(words().turn)+'</h2>'+resultText():'';};
const optimal=optimalSummaryText;optimalSummaryText=function(){return active()?words().summary:optimal.apply(this,arguments);};
const captions={'01_order':['Anforderungsschein','Referral form'],'02_ct':['CT und klinischer Verlauf','CT and clinical history'],'03_external_dna':['Externer DNA-Vorbefund','External DNA prior report'],'04_histo':['HE / CK7 / HepPar-1 / Arginase-1','H&E / CK7 / HepPar-1 / Arginase-1'],'05_material':['Materialprüfung','Specimen assessment'],'06_cca_dna':['CCA-DNA-Profil','CCA DNA profile'],'07_idh':['Gezielte IDH-Analyse','Targeted IDH analysis'],'08_fusion':['FGFR2-RNA-Fusionsnachweis','FGFR2 RNA fusion result'],'09_mtb':['Integrierter MTB-Befund','Integrated MTB report']};
const prelim={intake:['01_order'],history:['02_ct','03_external_dna'],histo:['04_histo'],material:['05_material']};
function figures(keys){if(!keys.length)return '';const lang=de()?0:1;return '<aside class="chol44-evidence"><h4>'+esc(words().documents)+'</h4><div class="chol44-grid">'+keys.map(k=>{const title=captions[k][lang],url=FOLDER+k+'.webp';return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+url+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+url+'" alt="'+esc(title)+'"></a></figure>';}).join('')+'</div></aside>';}
const content=renderContent;renderContent=function(){let html=content.apply(this,arguments);if(!active()||typeof html!=='string')return html;let keys=[...(prelim[state.step]||[])];const e=data();if(state.step==='report'&&e?.feasible){if(e.dna)keys.push('06_cca_dna');if(e.idh)keys.push('07_idh');if(e.fusion)keys.push('08_fusion');}if(state.step==='mtb'&&state.finalized&&state.report?.kind==='complete'&&e?.dna&&e.fusion)keys.push('09_mtb');const correction=(state.step==='report'&&e&&!e.feasible)?'<div class="warnbox"><p>'+esc(words().material)+'</p><button class="btn primary" onclick="gotoStep(\'order\')">'+(de()?'Auftrag korrigieren':'Revise order')+'</button></div>':'';const orderNote=state.step==='order'?'<div class="'+(totals().sections>10?'warn':'info')+'box">'+esc(de()?'Tatsächlich verfügbar: 10 Schnitte. Der didaktische Budgetwert ersetzt die konkrete Materialprüfung nicht.':'Actually available: 10 sections. The educational budget does not replace the concrete material assessment.')+'</div>':'';const more=orderNote+figures(keys)+correction;if(!more)return html;const end=html.lastIndexOf('</section>');return end>=0?html.slice(0,end)+more+html.slice(end):html+more;};
const css=document.createElement('style');css.id='chol44-evidence-css';css.textContent='.chol44-evidence{margin:18px 0 4px;border-top:1px solid #d5e0e9;padding-top:10px}.chol44-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:14px}.chol44-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}.chol44-grid figcaption{font-weight:750;padding:9px 11px;background:white}.chol44-grid a{display:block}.chol44-grid img{display:block;width:100%;height:auto;object-fit:contain}.chol44-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}';document.head.appendChild(css);
})();
