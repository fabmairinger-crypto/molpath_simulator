/* A6.16 dot39: RES_TEAM_001 presentation only. */
(function(){
'use strict';
const ID='RES_TEAM_001_v1_3',DIR='assets/res_team_001/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===ID;
const locale=()=>{const l=document.body?.getAttribute('data-molpath-lang')||localStorage.getItem('molpath_lang')||'de';return window.MolPathLanguageRegistry?.normalize?.(l)||l};
const de=()=>locale()==='de',tr=(a,b)=>de()?a:b;
const assets={"01_order":["Klinische Projektanfrage","Clinical project request"],"02_cohort":["Potenzielle Kohorte · Übersicht","Potential cohort overview"],"03_clinical":["Clinical Sheet · Altbestand","Clinical sheet · legacy format"],"04_pathology":["Pretreatment-FFPE · H&E-Materialprüfung","Pretreatment FFPE · H&E material review"],"05_lab":["RNA-Seq / zielgerichtetes Panel · Methodenreview","RNA-seq / targeted panel · method review"],"06_dictionary":["Handover · Data Dictionary","Handover · data dictionary"],"07_audit":["Expositionsaudit · Altbestand","Exposure audit · legacy cohort"],"08_plan":["End-to-End-Plan · Decision Log","End-to-end plan · decision log"]};
const copy={
  "de": {
    "clinic": "'Resistenz' wird uneinheitlich für primären Progress, kurze PFS und Progress nach initialem Ansprechen verwendet. Diese Phänotypen sind nicht gleichzusetzen; Exposition, Indexdatum, Response-/Progressdefinition, Messzeitpunkte und ggf. Bestätigung müssen vorab operationalisiert werden.",
    "pico": "P: metastasiertes NSCLC mit geeigneter Pretreatment-FFPE-Probe und definierter Erstlinienexposition; I: vorab definierte molekulare Signatur; C: primär resistente vs. durable Responder nach prädefinierter regimenbezogener klinischer Definition; O: klinischer Endpunkt mit Bewertungszeitpunkt und getrennte technische Auswertbarkeit.",
    "picoFb": "Gut: Kohorte, Material, Exposition und Outcome sind definiert. Bei Chemo-ICI lässt sich ohne geeigneten Vergleich keine isolierte ICI-Resistenz aus dem Kombinationsoutcome ableiten.",
    "phenotype": "Klinische Resistenz-/Responder-Definition, ausreichende Therapieexposition, Indexdatum, Bewertungszeitpunkte und ggf. Progressbestätigung vor Probenauswahl operationalisieren.",
    "pilot": "Vor weiterer Vollskalierung einen kleinen End-to-End-Pilot mit maximal 12 Fällen durch die gesamte Übersetzungskette führen; Schnittstellen statt Signifikanz oder Wirksamkeit testen.",
    "conf": "Therapiekombination, Linie, Steroiddosis/-indikation/-zeitpunkt, PD-L1 und Messzeitpunkte als potenzielle Confounder, Stratifizierer bzw. Unterschiede in der Outcome-Erhebung vorab berücksichtigen.",
    "twist": "Bei der nachträglichen klinischen Prüfung des bereits zuvor gemessenen Altbestands zeigt sich: 22 der 80 Patienten erhielten Chemo-ICI statt ICI-Monotherapie, 9 relevante Steroiddosen zu Therapiebeginn; Bildgebungsintervalle variieren stark. In der alten Tabelle stand bei allen nur 'ICI=yes'. Die Überlappung der 22 und 9 ist unbekannt. Das ist kein Ergebnis des vorgeschlagenen 12-Fall-Piloten.",
    "summary": "Weitere Vollskalierung stoppen. Gemeinsame primäre klinische Fragestellung mit regimenbezogener Resistenzdefinition, Exposition, Indexdatum, Response-/Progresskriterien und Bewertungsfenstern (ggf. Bestätigung) festlegen. Primärprogress, kurze PFS und erworbene Resistenz nicht unkritisch gleichsetzen; Chemo-ICI-Outcome belegt keine isolierte ICI-Resistenz. 92 potenzielle Fälle, 14 dekalzifizierte Knochenbiopsien, 11 unklare Pretreatment-Zeitpunkte: Überlappung und tatsächliche Auswertbarkeit offen, keine automatische Exklusion. Pathologie prüft Tumoranteil, Entnahmezeit, Lokalisation, Dekalzifikation/Materialeignung und diagnostische Reserve. Labor wählt ein zur Hypothese und Materiallage geeignetes RNA-Seq-/Panelverfahren mit dokumentierter QC. Projekt-/Sample-/Extraktions-ID, Handover-Mindestfelder, Data Dictionary, Verantwortlichkeiten und Decision Log verbindlich verknüpfen. Cohort Flow, technische Fails und klinische Missingness getrennt prüfen. Aus Altbestand 80 gemessene Patienten, 22 Chemo-ICI, 9 relevante Steroiddosen, variable Bildgebung; Gruppenüberlappung unbekannt, keine exakte finale Kohorte. Exposition und Endpunkte harmonisieren, ggf. engere Primärkohorte bzw. vorab definierte Stratifizierung; Steroiddosis, Zeitpunkt und Indikation berücksichtigen. Keine ergebnisgeleitete Endpunktverschiebung. Maximal 12 Fälle im neuen End-to-End-Pilot für Schnittstellen, nicht Hypothesenbeweis; erst danach über weitere Skalierung entscheiden."
  },
  "en": {
    "clinic": "'Resistance' inconsistently denotes primary progression, short PFS or progression after initial response. These phenotypes are not interchangeable; prespecify exposure, index date, response/progression definition, assessment timepoints and confirmation where appropriate.",
    "pico": "P: metastatic NSCLC with eligible pretreatment FFPE and defined first-line exposure; I: prespecified molecular signature; C: primary resistance versus durable response under a predefined regimen-specific clinical definition; O: prespecified clinical outcome with assessment time and separate technical evaluability.",
    "picoFb": "Good: cohort, material, exposure and outcome are defined. Combination chemo-ICI outcomes do not establish isolated ICI resistance without an appropriate comparison.",
    "phenotype": "Operationalise clinical resistance/response definition, adequate exposure, index date, assessment timepoints and progression confirmation where appropriate before sample selection.",
    "pilot": "Before further scaling, run a small end-to-end pilot with at most 12 cases through the entire translation chain; evaluate interfaces, not significance or efficacy.",
    "conf": "Prespecify treatment combination, line, steroid dose/indication/timing, PD-L1 and assessment timepoints as possible confounders, stratifiers or differences in outcome ascertainment.",
    "twist": "Retrospective clinical review of previously measured legacy cases shows: 22 of 80 patients received chemo-ICI rather than ICI monotherapy, 9 received relevant steroid doses at treatment initiation, and imaging intervals varied substantially. All had only 'ICI=yes' in the previous table. Overlap between the 22 and 9 is unknown. This is not a result of the proposed 12-case pilot.",
    "summary": "Stop further scaling. Define a shared primary clinical question with regimen-specific resistance phenotype, exposure, index date, response/progression criteria and assessment windows (confirmation where appropriate). Do not conflate primary progression, short PFS and acquired resistance; chemo-ICI outcome does not establish isolated ICI resistance. Among 92 potential cases, 14 decalcified bone biopsies and 11 unclear pretreatment timepoints have unknown overlap and evaluability; no automatic exclusion. Pathology checks tumour content, timing, site, decalcification/material suitability and diagnostic reserve. Laboratory selects a hypothesis- and material-appropriate RNA-seq/panel method with documented QC. Link project/sample/extraction ID, handover minimum fields, data dictionary, accountable roles and decision log. Audit cohort flow, technical failures and clinical missingness separately. Legacy cohort: 80 measured patients, 22 chemo-ICI, 9 relevant steroid doses, variable imaging; overlap unknown, no exact final cohort. Harmonise exposures/outcomes, consider narrower primary population or prespecified stratification; assess steroid dose, timing and indication. No outcome-driven endpoint drift. New end-to-end pilot with at most 12 cases assesses interfaces, not proof of the signature; decide scaling afterwards."
  }
};
const projection=window.MolPathPresentationA6;
projection.register(ID,(c,d,l)=>{
 const t=copy[l]||copy.en;
 if(c){
  if(c.research_context)c.research_context.Klinik=t.clinic;
  c.optimal_summary=t.summary;
  for(const [list,id,key,fb] of [['pico_options','shared_question','pico','picoFb'],['design_options','phenotype','phenotype',null],['method_options','feasibility_pilot','pilot',null],['analysis_options','confounders','conf',null]]){
   const a=c[list]?.find(x=>x.id===id);if(a){a.label=t[key];if(fb)a.feedback=t[fb]}
  }
 }
 if(!d)return;
 if(d.twist)d.twist.content=t.twist;
 if(d.instructor_notes)d.instructor_notes.model_answer=t.summary;
});
projection.refresh(ID);
const prevTwist=v17TwistBlock;
v17TwistBlock=function(){if(active()&&!(state.finalized||state.research?.finalized)&&state.step!=='feedback')return '<div class="v18-twist-placeholder">'+esc(tr('Der Expositionsaudit des Altbestands folgt nach der Analyseentscheidung.','The legacy exposure audit follows the analysis decision.'))+'</div>';if(active()&&state.step==='feedback'&&!(state.finalized||state.research?.finalized||isInstructor()))return '';return prevTwist.apply(this,arguments)};
function asset(keys,heading){
 return '<aside class="labpre-a616-evidence resteam1-a616-evidence"><h4>'+esc(heading)+'</h4><div class="labpre-a616-grid">'+keys.map(key=>{const [a,b]=assets[key],title=esc(tr(a,b)),src=DIR+key+'.webp';return '<figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="1600" height="970" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure>'}).join('')+'</div></aside>';
}
const prior=renderContent;
renderContent=function(){
 let html=prior.apply(this,arguments);
 if(!active()||typeof html!=='string')return html;
 const step=state.step,final=state.finalized||state.research?.finalized;
 let extra='';
 if(step==='project_idea')extra=asset(['01_order'],tr('Klinische Projektanfrage','Clinical project request'));
 else if(step==='context')extra=asset(['02_cohort','03_clinical','04_pathology'],tr('Potenzielle Fälle, klinische Daten und Material','Potential cases, clinical data and material'));
 else if(step==='design'&&(!isAssessment()||final))extra=asset(['06_dictionary'],tr('Data Dictionary · Vorlage','Data dictionary · template'));
 else if(step==='methods'&&(!isAssessment()||final))extra=asset(['05_lab'],tr('Methodenabstimmung','Method review'));
 else if(step==='feedback'&&(final||isInstructor()))extra=asset(isAssessment()?['06_dictionary','05_lab','07_audit','08_plan']:['07_audit','08_plan'],tr('Expositionsaudit und End-to-End-Plan','Exposure audit and end-to-end plan'));
 if(!extra)return html;
 const end=html.lastIndexOf('</section>');return end<0?html+extra:html.slice(0,end)+extra+html.slice(end);
};
})();

