/* A6.16 dot19: LAB_LLM_001 presentation only. */
(function(){
'use strict';
const ID='LAB_LLM_001_v1_3',DIR='assets/lab_llm_001/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===ID;
const locale=()=>{const l=document.body?.getAttribute('data-molpath-lang')||localStorage.getItem('molpath_lang')||'de';return window.MolPathLanguageRegistry?.normalize?.(l)||l};
const de=()=>locale()==='de',tr=(a,b)=>de()?a:b;
const assets={
 '01_sop':['SOP-Entwurf · nicht freigegeben','SOP draft · not approved',1131,1520],
 '02_validierung':['Lokale Validierung · Auszug','Local validation · excerpt',1131,1397],
 '03_review':['Fachlicher Review · Prüfliste','Technical review · checklist',1131,1425],
 '04_dms':['DMS-Versions- und Freigabehistorie','DMS version and approval history',1600,893],
 '05_freigabevermerk':['Prüf- und Freigabevermerk · offen','Review and approval record · pending',1131,1435]
};
const copy={
 de:{
  data:'Keine echten Patientenbefunde in ein nicht freigegebenes externes Tool eingeben. Nur freigegebene, datenschutzkonforme Datenflüsse bzw. tatsächlich anonyme oder synthetische, zur Nutzung zulässige Inhalte verwenden. Namen zu entfernen genügt nicht.',
  dataRationale:'Datenklasse, Vertraulichkeit, Zweck, Toolfreigabe und tatsächlicher Datenfluss müssen berücksichtigt werden. Ein entfernter Name macht einen Befund nicht automatisch anonym oder zur Weitergabe geeignet.',
  patient:'Laut Mitarbeiter bisher keine echten Patientendaten eingegeben; tatsächliche Eingaben und Datenfluss noch nicht unabhängig geprüft.',
  dataReview:'Tatsächliche Eingaben, Datenklassen und Toolfreigabe prüfen; bei Hinweisen auf unzulässige Weitergabe den vorgesehenen Datenschutz-/QM-Prozess auslösen.',
  summary:'Der Entwurf bleibt ungeprüft und nicht freigegeben. Die falsche 1-%-Aussage wird verworfen. Für die relevanten validierten SNVs liegt die analytische Nachweisgrenze des lokalen Assays bei 5 % VAF unter den definierten QC-Bedingungen. Dies ist keine Garantie, bei einem negativen Befund Varianten kategorisch auszuschließen. Norm-/Literaturreferenzen werden in autorisierten Quellen geprüft und unbelegte Angaben entfernt. Die Auskunft des Mitarbeiters zu den Eingaben ist zu überprüfen; vertrauliche oder patientenbezogene Daten dürfen nicht unzulässig in externe Dienste übermittelt werden. Erst fachlicher Quellencheck und kontrollierter Review-/Freigabeprozess ermöglichen eine wirksame SOP. Der Status „zur Freigabe“ ist keine Freigabe.'
 },
 en:{
  data:'Do not enter real patient reports into an unapproved external tool. Use approved, compliant data flows or genuinely anonymous or synthetic material permitted for the purpose. Removing names alone is insufficient.',
  dataRationale:'Consider data class, confidentiality, purpose, tool approval and actual data flow. Removing a name does not automatically make a report anonymous or eligible for disclosure.',
  patient:'According to the staff member, no real patient data have been entered so far; actual inputs and data flow have not been independently reviewed.',
  dataReview:'Review actual inputs, data classes and tool approval; if there is evidence of inappropriate disclosure, initiate the applicable privacy/QM process.',
  summary:'The draft remains unreviewed and unapproved. Reject the incorrect 1% claim. For the relevant validated SNVs, the local assay has an analytical limit of detection of 5% VAF under the defined QC conditions. This does not guarantee categorical exclusion of variants when a result is negative. Verify standard and literature references in authorised sources and remove unsupported statements. The staff member’s account of their inputs requires checking; confidential or patient data must not be improperly transferred to external services. Only technical source review and controlled approval can make the text an effective SOP. Queued for approval is not approved.'
 }
};
const projection=window.MolPathPresentationA6;
projection.register(ID,(c,d,l)=>{
 const t=copy[l]||copy.en;
 if(c){c.optimal_summary=t.summary;const dr=c.capa_components?.find(x=>x.id==='data_review');if(dr)dr.label=t.dataReview}
 if(!d)return;
 const p=d.pre_results?.[3];if(p){p.value=t.patient;p.content=t.patient}
 const q=d.reasoning_gate_upgrade?.find(x=>x.id==='data');
 if(q){const a=q.options?.find(x=>x.id==='do_not_upload');if(a)a.label=t.data;q.rationale=t.dataRationale}
 if(d.instructor_notes)d.instructor_notes.model_answer=t.summary;
});
projection.refresh(ID);
const prevTwist=v17TwistBlock;
v17TwistBlock=function(){if(active()&&!state.finalized&&['run_overview','qc_event','reasoning','decision'].includes(state.step))return '<div class="v18-twist-placeholder">'+esc(tr('Die Dokumentenhistorie wird bei der Ursachenanalyse geprüft.','The document history is reviewed during root cause analysis.'))+'</div>';return prevTwist.apply(this,arguments)};
function asset(key,heading,notice=''){
 const [a,b,w,h]=assets[key],title=esc(tr(a,b)),src=DIR+key+'.webp';
 return '<aside class="labpre-a616-evidence labllm1-a616-evidence"><h4>'+esc(heading)+'</h4>'+(notice?'<p class="small muted">'+esc(notice)+'</p>':'')+'<div class="labpre-a616-grid"><figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="'+w+'" height="'+h+'" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure></div></aside>';
}
const prior=renderContent;
renderContent=function(){
 let html=prior.apply(this,arguments);
 if(!active()||typeof html!=='string')return html;
 const step=state.step,head=tr('Unterlagen zum SOP-Review','SOP review documents');
 let extra='';
 if(step==='run_overview')extra=asset('01_sop',head,tr('Ungeprüfter synthetischer Lehrentwurf; nicht zur klinischen Anwendung.','Unreviewed synthetic training draft; not for clinical use.'));
 else if(step==='qc_event')extra=asset('02_validierung',head);
 else if(step==='reasoning'){
  extra=asset('03_review',head);
  const i=html.indexOf('<div class="gate-question">');if(i>=0)return html.slice(0,i)+extra+html.slice(i);
 }else if(step==='decision')return html.replace('<h3>Run freigeben oder sperren?</h3>','<h3>'+esc(tr('Wie gehen Sie mit dem SOP-Entwurf um?','How should the SOP draft be handled?'))+'</h3>');
 else if(step==='root_cause')extra=asset('04_dms',tr('Dokumentenhistorie','Document history'));
 else if(step==='capa')extra=asset('05_freigabevermerk',tr('Fachlicher Review und Dokumentenlenkung','Technical review and document control'),tr('Prüf- und Freigabevermerk noch offen.','Review and approval record still open.'));
 else if(step==='audit'&&!state.finalized)extra=asset('05_freigabevermerk',head);
 if(!extra)return html;
 const end=html.lastIndexOf('</section>');return end<0?html+extra:html.slice(0,end)+extra+html.slice(end);
};
})();
