/* A6.16 dot22: LAB_DATA_001 presentation only. */
(function(){
'use strict';
const ID='LAB_DATA_001_v1_3',DIR='assets/lab_data_001/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===ID;
const locale=()=>{const l=document.body?.getAttribute('data-molpath-lang')||localStorage.getItem('molpath_lang')||'de';return window.MolPathLanguageRegistry?.normalize?.(l)||l};
const de=()=>locale()==='de',tr=(a,b)=>de()?a:b;
const assets={'01_export':['Originalexport · NGS_Projekt_final.xlsx','Original export · NGS_Projekt_final.xlsx'],'02_rechte':['Ordnerrechte · Leseberechtigung der Arbeitsgruppe','Folder permissions · workgroup read access'],'03_lookup':['Ausgeblendetes Lookup · nach Einblendung','Hidden Lookup · revealed during review'],'04_versionen':['Versionshistorie · Altversion mit Identifikatoren','Version history · identifiers in an earlier version'],'05_arbeitsdaten':['Minimierte Projektarbeitsversion · Auszug','Minimised project working dataset · excerpt'],'06_vorfall':['IT-/QM-Vorfallvermerk · Erstbewertung offen','IT/QM incident record · initial assessment open']};
const copy={
 de:{
 decision:'Zugriff und Weitergabe sofort auf Need-to-know begrenzen, vorhandene Kopien und Versionen erfassen, Datenschutzvorfall parallel bewerten lassen, Projektdatensatz auf erforderliche Variablen reduzieren und Zuordnungsschlüssel getrennt kontrollieren.',
 first:'Zugriff begrenzen und vorhandene Kopien/Weitergaben erfassen; parallel den zuständigen Datenschutzprozess zur Vorfallbewertung anstoßen.',
 rationale:'Eindämmung verhindert zusätzliche Verbreitung. Zu breite Rechte zeigen mögliche Einsicht, nicht automatisch tatsächliche Zugriffe. Parallel sind Umfang und Risiko des Vorfalls zu klären.',
 pseudo:'Pseudonymisierte Gesundheitsdaten bleiben personenbezogene Daten. Datenminimierung, Schlüsseltrennung und Zugriffskontrolle ersetzen keine Rechtsgrundlage für das konkrete Projekt.',
 constraint:'Kontrollierte Pseudonymisierung kann für das Projekt geeignet sein; die rechtliche Grundlage und Zweckbindung der Verarbeitung müssen separat geprüft sein.',
 contain:'Zugriff und unkontrollierte Weitergabe sofort begrenzen; Datenschutzvorfallbewertung über die zuständigen Stellen parallel anstoßen.',
 inventory:'Betroffene Dateien, Kopien, Versionen, Zugriffswege und verfügbare Nachweise dokumentieren; Beweissicherung und erforderliche Aufbewahrung vor einer Bereinigung beachten.',
 summary:'Zugriff und Weitergabe sofort begrenzen. Parallel den zuständigen Datenschutzprozess mit Verantwortlichem und Datenschutzbeauftragten einbeziehen: tatsächlichen Umfang, verfügbare Zugriffsprotokolle, Risiko und gegebenenfalls Melde- und Informationspflichten prüfen. Berechtigungen allein belegen keine tatsächliche Einsicht. Projektzweck und tragfähige Rechtsgrundlage separat klären; pseudonymisierte Gesundheitsdaten bleiben personenbezogene Daten. Nur notwendige Variablen verwenden, Projekt-IDs und getrennt beschränkt zugänglichen Zuordnungsschlüssel vorsehen. Lookup, AutoSave-Altversionen, versteckte Inhalte, Metadaten, Kopien und Sync-/Backup-Pfade erfassen; notwendige Beweissicherung und Aufbewahrung berücksichtigen, nicht pauschal löschen. Autorisierte Projektversion und standardisierten Exportprozess definieren; Wirksamkeit kontrollieren und Vorfall dokumentiert abschließen.'},
 en:{
 decision:'Immediately restrict access and onward sharing to need-to-know, identify existing copies and versions, initiate privacy incident assessment in parallel, minimise the project dataset and separately control the linkage key.',
 first:'Restrict access and inventory existing copies and sharing; initiate the appropriate privacy incident assessment in parallel.',
 rationale:'Containment prevents further dissemination. Excessive permissions demonstrate potential access, not necessarily actual access. Clarify the incident scope and risk in parallel.',
 pseudo:'Pseudonymised health data remain personal data. Data minimisation, separate keys and access control do not replace a lawful basis for the particular project.',
 constraint:'Controlled pseudonymisation may be appropriate for the project; the legal basis and purpose limitation must be assessed separately.',
 contain:'Immediately restrict access and uncontrolled onward sharing; initiate privacy incident assessment via the responsible functions in parallel.',
 inventory:'Document affected files, copies, versions, access paths and available evidence; preserve necessary evidence and retention requirements before remediation.',
 summary:'Immediately restrict access and onward sharing. In parallel involve the responsible controller and data protection officer: assess actual scope, available access logs, risk, and notification or communication duties if applicable. Permissions alone do not prove actual access. Clarify the project purpose and lawful basis separately; pseudonymised health data remain personal data. Use necessary variables only, with project IDs and a separately restricted linkage key. Inventory Lookup, earlier AutoSave versions, hidden content, metadata, copies and sync/backup paths; preserve required evidence and retention rather than deleting indiscriminately. Define an authorised working version and standard export process, check effectiveness and document incident closure.'}
};
const projection=window.MolPathPresentationA6;
projection.register(ID,(c,d,l)=>{
 const t=copy[l]||copy.en;
 if(c){
  c.optimal_summary=t.summary;
  const a=c.decision_options?.find(x=>x.id==='contain_minimize');if(a)a.label=t.decision;
  for(const key of ['contain','inventory']){const a=c.capa_components?.find(x=>x.id===key);if(a)a.label=t[key]}
 }
 if(!d)return;
 const q=d.reasoning_gate_upgrade?.find(x=>x.id==='first');if(q){const a=q.options?.find(x=>x.id==='contain');if(a)a.label=t.first;q.rationale=t.rationale}
 const p=d.reasoning_gate_upgrade?.find(x=>x.id==='pseudo');if(p)p.rationale=t.pseudo;
 if(Array.isArray(d.material_or_resource_constraints)&&d.material_or_resource_constraints.length>=2)d.material_or_resource_constraints[1]=t.constraint;
 if(d.instructor_notes)d.instructor_notes.model_answer=t.summary;
});
projection.refresh(ID);
const prevTwist=v17TwistBlock;
v17TwistBlock=function(){if(active()&&!state.finalized&&['run_overview','qc_event','reasoning','decision'].includes(state.step))return '<div class="v18-twist-placeholder">'+esc(tr('Datei- und Versionsprüfung folgen im Fallverlauf.','File and version review follow later in the case.'))+'</div>';return prevTwist.apply(this,arguments)};
function asset(keys,heading){
 return '<aside class="labpre-a616-evidence labdata1-a616-evidence"><h4>'+esc(heading)+'</h4><div class="labpre-a616-grid">'+keys.map(key=>{const [a,b]=assets[key],title=esc(tr(a,b)),src=DIR+key+'.webp';return '<figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="1600" height="970" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure>'}).join('')+'</div></aside>';
}
const prior=renderContent;
renderContent=function(){
 let html=prior.apply(this,arguments);
 if(!active()||typeof html!=='string')return html;
 const step=state.step;
 let extra='';
 if(step==='run_overview')extra=asset(['01_export'],tr('Routineexport im Projektordner','Routine export in project folder'));
 else if(step==='qc_event')extra=asset(['02_rechte'],tr('Zugriffskreis und Berechtigungen','Access scope and permissions'));
 else if(step==='decision')return html.replace('<h3>Run freigeben oder sperren?</h3>','<h3>'+esc(tr('Wie gehen Sie mit dem Projekt-Datenexport um?','How do you handle the project data export?'))+'</h3>');
 else if(step==='root_cause')extra=asset(['03_lookup','04_versionen'],tr('Versteckte Daten und Versionshistorie','Hidden data and version history'));
 else if(step==='capa')extra=asset(['05_arbeitsdaten'],tr('Minimierter Arbeitsdatensatz · Entwurf','Minimised working dataset · draft'));
 else if(step==='audit'&&!state.finalized)extra=asset(['06_vorfall'],tr('Datenschutzvorfall · Erstbewertung','Privacy incident · initial assessment'));
 if(!extra)return html;
 const end=html.lastIndexOf('</section>');return end<0?html+extra:html.slice(0,end)+extra+html.slice(end);
};
})();
