/* A6.16 dot20: LAB_DIGI_001 presentation only. */
(function(){
'use strict';
const ID='LAB_DIGI_001_v1_3',DIR='assets/lab_digi_001/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===ID;
const locale=()=>{const l=document.body?.getAttribute('data-molpath-lang')||localStorage.getItem('molpath_lang')||'de';return window.MolPathLanguageRegistry?.normalize?.(l)||l};
const de=()=>locale()==='de',tr=(a,b)=>de()?a:b;
const assets={'01_uebersicht':['WSI · Übersichtsausschnitt und Regionen','WSI · overview excerpt and regions'],'02_detail':['Scan 01 · Zielareal und Randbereich','Scan 01 · target and peripheral regions'],'03_rescan':['Originalscan und Rescan · gleiche Koordinaten','Original scan and rescan · identical coordinates'],'04_glas':['Rescan und Originalglas · direkte Beurteilung','Rescan and glass slide · direct assessment'],'05_markierung':['Makrodissektionsmarkierung · QC-Vermerk','Macrodissection marking · QC record']};
const copy={
 de:{summary:'Die digitale Tumormarkierung pausieren und lokale Bildqualität für die konkrete Aufgabe beurteilen. Rescan derselben Region und Originalglas vergleichen. Im vorliegenden Fall zeigt das Glas eine lokale Schnittverdickung/Falte; das Areal ist direkt dennoch sicher abgrenzbar. Die vorläufige WSI-Schätzung von ca. 35 % ist nicht belastbar; der Tumorzellgehalt wird mikroskopisch auf ca. 15 % korrigiert. Markierung auf das entsprechende Extraktionsmaterial übertragen und Eignung anhand des lokal validierten Assays, seiner Sensitivität und der Fragestellung separat prüfen. 15 % sind weder eine universelle Freigabe- noch Ausschlussgrenze. WSI-Limitation und Ersatzbeurteilung dokumentieren; bei systematischer Auffälligkeit Scanner-/Prozess-QC prüfen.',
 release:'Originalglas direkt beurteilen und bei ausreichender Detailtreue Tumorzellgehalt und Markierung dort bestimmen; andernfalls geeigneten neuen Schnitt bzw. Ersatzpfad klären. Digitales Qualitätsproblem dokumentieren.',
 rationale:'Reproduzierbare lokale Unschärfe kann präparatbedingt sein. Das Originalglas ist nur dann ein geeigneter Ersatz, wenn das Zielareal dort sicher beurteilt werden kann. Fehlende Bildinformation darf nicht algorithmisch oder rechnerisch ergänzt werden.',
 corrective:'Rescan oder direkte Glasbeurteilung für das Zielareal durchführen; bei weiterhin unzureichender visueller Grundlage geeignete neue Schnitt-/Ersatzpräparation prüfen.',
 good:'Makrodissektion wird anhand der direkten Glasbeurteilung sicher markiert. Tumorzellgehalt: ca. 15 % statt der nicht belastbaren WSI-Schätzung von ca. 35 %. Die Eignung für das konkrete lokal validierte Verfahren wird separat geprüft; die WSI-Limitation wird dokumentiert.'},
 en:{summary:'Pause digital tumour marking and assess local quality for the intended task. Compare a rescan of the same region and the glass slide. In this example, the glass slide shows local section thickening/folding, but the area can still be delineated directly. The initial WSI estimate of approximately 35% is unreliable; direct microscopy revises tumour cellularity to approximately 15%. Transfer the marking to the corresponding extraction material and assess suitability separately against the locally validated assay, its sensitivity and the clinical question. 15% is not a universal release or exclusion threshold. Document the WSI limitation and alternative assessment; check scanner/process QC if a systematic issue is suspected.',
 release:'Examine the glass slide directly and use it to assess tumour cellularity and marking if the required detail is adequate; otherwise clarify a suitable new section or alternative pathway. Document the digital quality problem.',
 rationale:'Reproducible local blur may be preparation-related. Glass assessment is a suitable alternative only if the target area can be assessed reliably. Missing information must not be invented by an algorithm or calculation.',
 corrective:'Perform a rescan or direct glass assessment of the target; if still inadequate, consider a suitable new section or alternative preparation.',
 good:'The macrodissection area is safely marked using direct glass assessment. Tumour cellularity is approximately 15% rather than the unreliable WSI estimate of approximately 35%. Suitability for the locally validated assay is assessed separately and the WSI limitation is documented.'}
};
const projection=window.MolPathPresentationA6;
projection.register(ID,(c,d,l)=>{
 const t=copy[l]||copy.en;
 if(c){c.optimal_summary=t.summary;const a=c.capa_components?.find(x=>x.id==='corrective');if(a)a.label=t.corrective}
 if(!d)return;
 const q=d.reasoning_gate_upgrade?.find(x=>x.id==='release');
 if(q){const a=q.options?.find(x=>x.id==='glass');if(a)a.label=t.release;q.rationale=t.rationale}
 if(d.instructor_notes)d.instructor_notes.model_answer=t.summary;
 const result=d.result_packages?.find(x=>x.id==='task_qc');if(result)result.result=t.good;
});
projection.refresh(ID);
const prevTwist=v17TwistBlock;
v17TwistBlock=function(){if(active()&&!state.finalized&&['run_overview','qc_event','reasoning','decision'].includes(state.step))return '<div class="v18-twist-placeholder">'+esc(tr('Rescan-Vergleich und direkte Glasbeurteilung folgen im Fallverlauf.','The rescan comparison and direct glass assessment follow later in the case.'))+'</div>';return prevTwist.apply(this,arguments)};
function asset(key,heading,notice=''){
 const [a,b]=assets[key],title=esc(tr(a,b)),src=DIR+key+'.webp';
 return '<aside class="labpre-a616-evidence labdigi1-a616-evidence"><h4>'+esc(heading)+'</h4>'+(notice?'<p class="small muted">'+esc(notice)+'</p>':'')+'<div class="labpre-a616-grid"><figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="1600" height="970" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure></div></aside>';
}
const prior=renderContent;
renderContent=function(){
 let html=prior.apply(this,arguments);
 if(!active()||typeof html!=='string')return html;
 const step=state.step,head=tr('Bildgrundlage zur Tumormarkierung','Image evidence for tumour marking');
 let extra='';
 if(step==='run_overview')extra=asset('01_uebersicht',head);
 else if(step==='qc_event')extra=asset('02_detail',head);
 else if(step==='reasoning'){
  extra=asset('03_rescan',tr('Befund zu Frage 3 · Rescan','Evidence for question 3 · rescan'));
  const gates=[...html.matchAll(/<div class="gate-question">/g)];
  if(gates.length>=3){const i=gates[2].index;return html.slice(0,i)+extra+html.slice(i)}
  const i=html.indexOf('<div class="gate-actions">');if(i>=0)return html.slice(0,i)+extra+html.slice(i);
 }else if(step==='decision')return html.replace('<h3>Run freigeben oder sperren?</h3>','<h3>'+esc(tr('Welche Bildgrundlage nutzen Sie für die Markierung?','Which image should guide tumour marking?'))+'</h3>');
 else if(step==='root_cause')extra=asset('04_glas',tr('Direkte Glasbeurteilung','Direct glass assessment'));
 else if(step==='capa')extra=asset('05_markierung',tr('Dokumentation der Ersatzbeurteilung','Documentation of alternative assessment'));
 else if(step==='audit'&&!state.finalized)extra=asset('05_markierung',tr('Rückverfolgbarkeit der verwendeten Grundlage','Traceability of the assessment basis'));
 if(!extra)return html;
 const end=html.lastIndexOf('</section>');return end<0?html+extra:html.slice(0,end)+extra+html.slice(end);
};
})();
