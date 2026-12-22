/* A6.16 dot21: LAB_DIGI_002 presentation only. */
(function(){
'use strict';
const ID='LAB_DIGI_002_v1_3',DIR='assets/lab_digi_002/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===ID;
const locale=()=>{const l=document.body?.getAttribute('data-molpath-lang')||localStorage.getItem('molpath_lang')||'de';return window.MolPathLanguageRegistry?.normalize?.(l)||l};
const de=()=>locale()==='de',tr=(a,b)=>de()?a:b;
const assets={'01_ihc':['PD-L1-IHC · Übersicht ohne Overlay','PD-L1 IHC · overview without overlay'],'02_pilot':['Pilot-Auswertung · KI 55 % vs. manuell ca. 20 %','Pilot analysis · AI 55% vs manual approx. 20%'],'03_overlay':['Review-Overlay · entzündungsreiche Areale','Review overlay · inflammation-rich areas'],'04_reviewliste':['Retrospektive Pilotfälle · Review-Auszug','Retrospective pilot cases · review excerpt'],'05_verifikation':['Lokaler Verifikationsplan · Entwurf','Local verification plan · draft'],'06_change_control':['Freigabe- und Änderungskontrolle · Entwurf','Release and change control · draft']};
const copy={
 de:{
 decision:'KI-Wert ausschließlich als Signal für die Diskordanzprüfung im Pilot nutzen, den aktuellen Fall unabhängig fachlich beurteilen (bei Bedarf qualifizierte Zweitbeurteilung) und erst nach dokumentierter lokaler End-to-End-Leistungsprüfung und Freigabe den Algorithmus klinisch einsetzen.',
 gate:'Als Diskordanzsignal im Pilot behandeln; den aktuellen Fall unabhängig fachlich beurteilen und bei Bedarf qualifizierte Zweitbeurteilung veranlassen. Keine klinische Übernahme des unvalidierten KI-Werts.',
 rationale:'Reproduzierbarkeit und Herstellerangaben ersetzen die lokale Leistungsprüfung nicht. Die relevante Diskordanz erfordert einen unabhängigen fachlichen Befundpfad; der Pilotwert ist keine klinische Befundgrundlage.',
 summary:'KI 55 % nicht klinisch übernehmen oder mit der manuellen Einschätzung mitteln. Aktuellen TPS unabhängig fachlich klären und bei Bedarf qualifizierte Zweitbeurteilung durchführen. TPS ist der Anteil vitaler Tumorzellen mit überzeugender partieller oder kompletter Membranfärbung an allen vitalen Tumorzellen; Nicht-Tumorzellen und rein zytoplasmatische Färbung zählen nicht als positive Tumorzellen. Fehlklassifikation PD-L1-positiver Nicht-Tumorzellen im entzündungsreichen Randbereich ist ein reproduzierbares Fehlermuster. Vor klinischer Nutzung den lokalen End-to-End-Workflow inklusive repräsentativer und cutoffnaher Fälle, schwieriger Morphologien, vorab definierter Akzeptanzkriterien, Versionen, Diskordanzweg und fachlicher Freigabe prüfen. Updates risikobasiert bewerten und Leistung überwachen.'},
 en:{
 decision:'Use the AI score only as a pilot discrepancy signal; assess the current case independently through a qualified pathologist (second review when needed). Introduce the algorithm clinically only after documented local end-to-end performance verification and approval.',
 gate:'Treat the pilot result as a discrepancy signal; assess the current case independently through a qualified pathologist, with second review if needed. Do not clinically adopt the unverified AI score.',
 rationale:'Reproducibility and vendor claims do not replace local performance verification. The clinically relevant discrepancy requires an independent professional assessment; the pilot result is not a basis for clinical reporting.',
 summary:'Do not clinically adopt the AI score of 55% or average it with the manual estimate. Resolve the current TPS independently through qualified pathology review, with second review if needed. TPS is the proportion of viable tumour cells with convincing partial or complete membranous staining among all viable tumour cells; non-tumour cells and cytoplasmic-only staining do not count as positive tumour cells. Misclassification of PD-L1-positive non-tumour cells in the inflamed periphery is a recurring failure mode. Before clinical use, verify the local end-to-end workflow with representative and cutoff-adjacent cases, difficult morphology, predefined acceptance criteria, traceable versions, discrepancy review and professional approval. Assess updates according to risk and monitor performance.'}
};
const projection=window.MolPathPresentationA6;
projection.register(ID,(c,d,l)=>{
 const t=copy[l]||copy.en;
 if(c){c.optimal_summary=t.summary;const a=c.decision_options?.find(x=>x.id==='assist_validate');if(a)a.label=t.decision}
 if(!d)return;
 const q=d.reasoning_gate_upgrade?.find(x=>x.id==='current');
 if(q){const a=q.options?.find(x=>x.id==='assist');if(a)a.label=t.gate;q.rationale=t.rationale}
 if(d.instructor_notes)d.instructor_notes.model_answer=t.summary;
});
projection.refresh(ID);
const prevTwist=v17TwistBlock;
v17TwistBlock=function(){if(active()&&!state.finalized&&['run_overview','qc_event','reasoning','decision'].includes(state.step))return '<div class="v18-twist-placeholder">'+esc(tr('Das Overlay-Review und der retrospektive Vergleich folgen im Fallverlauf.','Overlay review and retrospective comparison follow later in the case.'))+'</div>';return prevTwist.apply(this,arguments)};
function asset(keys,heading){
 return '<aside class="labpre-a616-evidence labdigi2-a616-evidence"><h4>'+esc(heading)+'</h4><div class="labpre-a616-grid">'+keys.map(key=>{const [a,b]=assets[key],title=esc(tr(a,b)),src=DIR+key+'.webp';return '<figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="1600" height="970" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure>'}).join('')+'</div></aside>';
}
const prior=renderContent;
renderContent=function(){
 let html=prior.apply(this,arguments);
 if(!active()||typeof html!=='string')return html;
 const step=state.step;
 let extra='';
 if(step==='run_overview')extra=asset(['01_ihc'],tr('Präparat · PD-L1-IHC','Specimen · PD-L1 IHC'));
 else if(step==='qc_event')extra=asset(['02_pilot'],tr('Befunddiskordanz im Pilotbetrieb','Reporting discrepancy in pilot operation'));
 else if(step==='decision')return html.replace('<h3>Run freigeben oder sperren?</h3>','<h3>'+esc(tr('Wie gehen Sie mit der KI-Manuell-Diskordanz um?','How do you handle the AI/manual discrepancy?'))+'</h3>');
 else if(step==='root_cause')extra=asset(['03_overlay','04_reviewliste'],tr('Diskordanzreview und wiederkehrendes Fehlermuster','Discrepancy review and recurring failure mode'));
 else if(step==='capa')extra=asset(['05_verifikation'],tr('Lokale End-to-End-Verifikation · Entwurf','Local end-to-end verification · draft'));
 else if(step==='audit'&&!state.finalized)extra=asset(['06_change_control'],tr('Freigabe und Change-Control · Entwurf','Release and change control · draft'));
 if(!extra)return html;
 const end=html.lastIndexOf('</section>');return end<0?html+extra:html.slice(0,end)+extra+html.slice(end);
};
})();
