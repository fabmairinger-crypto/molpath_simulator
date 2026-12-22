/* A6.16 dot33: RES_ETH_003 presentation only. */
(function(){
'use strict';
const ID='RES_ETH_003_v1_3',DIR='assets/res_eth_003/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===ID;
const locale=()=>{const l=document.body?.getAttribute('data-molpath-lang')||localStorage.getItem('molpath_lang')||'de';return window.MolPathLanguageRegistry?.normalize?.(l)||l};
const de=()=>locale()==='de',tr=(a,b)=>de()?a:b;
const assets={"01_protocol":["Studienprotokoll · Entwurf","Study protocol · draft"],"02_schedule":["Schedule of Assessments","Schedule of Assessments"],"03_archive":["Baseline-FFPE · Archivübersicht","Baseline FFPE · archive review"],"04_pilot":["Assay-Pilot · Materialbedarf","Assay pilot · tissue requirements"],"05_consent":["Patienteninformation · Entwurf","Participant information · draft"],"06_radiology":["Radiologische Neubewertung · Tag 14","Radiology reassessment · day 14"],"07_monitoring":["Probenpaar- und Eingriffsmonitoring","Paired sample and procedure monitoring"]};
const copy={
  "de": {
    "title": "Zusätzliche Forschungsbiopsien für Multiomics – wissenschaftliche Notwendigkeit und Proportionalität",
    "short": "Forschungsbiopsien für Multiomics…",
    "idea": "Für ein translationales Multiomics-Begleitprojekt mit prädefiniertem RNA-Readout und explorativen Zusatzmodulen sollen zusätzliche, klinisch nicht erforderliche Tumorbiopsien gewonnen werden.",
    "baseline": "Baseline-Probe teilweise aus der Routine verfügbar; Eignung für den gepaarten RNA-Endpunkt (Zeitpunkt, zwischenzeitliche Therapien, Läsion, Präanalytik und RNA-QC) ist zu prüfen. Tag-14-Biopsie rein forschungsbedingt.",
    "pico": "P: definierte Studienpopulation; E: Behandlung bis Tag 14; C: geeignete gepaarte Baseline-Probe; O: vorab definierte Änderung des biologischen RNA-Readouts, für den gepaartes Tumorgewebe tatsächlich erforderlich ist.",
    "picoFb": "Der invasive Eingriff wird an eine konkrete gepaarte Frage gekoppelt; der Vergleich allein belegt keine kausale Therapiewirkung.",
    "routine": "Vorhandenes klinisches Material nutzen, wenn es bei Entnahmezeitpunkt, intervenierender Therapie, Läsion, Präanalytik und QC für die gepaarte Frage geeignet ist; diagnostische Priorität schützen.",
    "routineFb": "Richtig: Archiv-FFPE und frisches Verlaufsmaterial sind nicht automatisch vergleichbar.",
    "mandatoryFb": "Eine verpflichtende Forschungsbiopsie kann bei ausreichender wissenschaftlicher Notwendigkeit, vertretbarem Risiko, unabhängiger ethischer Bewertung und freier informierter Einwilligung in die Studie vertretbar sein. Entbehrliche Zusatzmodule rechtfertigen dies hier nicht pauschal.",
    "consent": "Forschungszweck, fehlenden erwarteten individuellen Nutzen, zusätzliche Risiken und Freiwilligkeit verständlich trennen; verpflichtende und optionale Maßnahmen vor Studienaufnahme transparent unterscheiden.",
    "twist": "Vor der Tag-14-Biopsie zeigt die Bildgebung, dass die vorgesehene pulmonale Läsion kleiner und ungünstiger gelegen ist; die interventionelle Radiologie schätzt das Komplikationsrisiko höher ein. Eine oberflächlichere Lymphknotenläsion erscheint für RNA potenziell geeignet, erlaubt aber möglicherweise weniger Material für Single-Cell. Ein Läsionswechsel kann insbesondere die TME-Signatur beeinflussen und muss für den gepaarten Endpunkt wissenschaftlich und technisch geprüft werden. Fehlt eine vertretbare geeignete Läsion, ist die Forschungsbiopsie auszulassen.",
    "summary": "Nicht 'Biopsie ja/nein' allein, sondern wissenschaftliche Notwendigkeit und Proportionalität entscheiden. Eine geeignete gepaarte Baseline-Probe aus dem Archiv kann eine neue Entnahme vermeiden; Entnahmezeitpunkt, intervenierende Therapien, Läsion, Präanalytik und RNA-QC prüfen. Der Pilot zeigt, dass zwei geeignete Stanzen den primären RNA-Readout ermöglichen; dies garantiert keine individuelle Auswertbarkeit. Eine Tag-14-Forschungsbiopsie erfordert eine vertretbare, aktuell bewertete Risikosituation, unabhängige ethische Bewertung und freiwillige informierte Einwilligung. Verpflichtende Maßnahmen sind nicht grundsätzlich unzulässig, explorative Zusatzmodule rechtfertigen hier aber keine pauschalen sechs Stanzen. Proteomik und Single-Cell sind nachrangig, soweit Restmaterial bzw. passende Präanalytik und Einwilligung vorliegen. Bei steigender Gefahr die Lymphknotenalternative auf Eignung und Einfluss des Läsionswechsels prüfen; sonst Biopsie auslassen. Probenpaare, Ausfälle, Gründe und Komplikationen erfassen, Missingness und Selektionsbias transparent berücksichtigen. Gepaarte Veränderung unter Therapie ist kein alleiniger Nachweis kausaler Wirksamkeit."
  },
  "en": {
    "title": "Additional research biopsies for multiomics – scientific necessity and proportionality",
    "short": "Research biopsies for multiomics…",
    "idea": "A translational multiomics substudy with a predefined RNA readout and exploratory ancillary modules proposes extra tumour biopsies not needed for clinical care.",
    "baseline": "Baseline tissue is sometimes available from routine diagnostics; suitability for the paired RNA endpoint must be assessed (timing, intervening treatments, lesion, preanalytics and RNA QC). The day-14 biopsy is solely for research.",
    "pico": "P: defined study population; E: treatment through day 14; C: suitable paired baseline sample; O: predefined change in a biological RNA readout requiring paired tumour tissue.",
    "picoFb": "Links the invasive procedure to a specific paired question; the comparison alone does not establish a causal treatment effect.",
    "routine": "Use existing clinical tissue if timing, intervening treatments, lesion, preanalytics and QC are suitable for the paired question; protect diagnostic priority.",
    "routineFb": "Correct: archival FFPE and fresh follow-up material are not automatically comparable.",
    "mandatoryFb": "A mandatory research biopsy may be ethically acceptable with sufficient scientific necessity, acceptable risk, independent ethics review and voluntary informed consent to participation. Dispensable ancillary modules do not justify this indiscriminately.",
    "consent": "Clearly distinguish research purpose, lack of expected individual benefit, additional risks and voluntariness; disclose mandatory and optional procedures before enrolment.",
    "twist": "Before the day-14 biopsy, imaging shows that the planned pulmonary lesion has become smaller and less accessible; interventional radiology assesses a higher complication risk. A more superficial lymph-node lesion appears potentially suitable for RNA but may provide less material for single-cell analysis. A change of lesion can affect the TME signature in particular and requires scientific and technical assessment for the paired endpoint. If no suitable acceptable-risk lesion is available, omit the research biopsy.",
    "summary": "Assess scientific necessity and proportionality rather than simply yes/no to biopsies. Suitable paired archived baseline tissue can avoid a new biopsy; assess timing, intervening treatments, lesion, preanalytics and RNA QC. The pilot indicates two suitable cores suffice for the primary RNA readout, not guaranteed evaluability in individual samples. A day-14 research biopsy needs an acceptable and current risk assessment, independent ethics review, and voluntary informed consent. Mandatory procedures are not categorically impermissible, but exploratory modules do not justify six cores indiscriminately. Prioritize proteomics and single-cell only with suitable residual material, preanalytics and consent. If risk increases, assess the lymph-node alternative for suitability and effect of a lesion change; otherwise omit biopsy. Record sample pairs, loss, reasons and complications, addressing missingness and selection bias. Paired change during treatment does not alone establish causal efficacy."
  }
};
const projection=window.MolPathPresentationA6;
projection.register(ID,(c,d,l)=>{
 const t=copy[l]||copy.en;
 if(c){
  c.title=t.title;c.short=t.short;if(c.v15)c.v15.title=t.title;
  if(c.research_intro)c.research_intro.Projektidee=t.idea;
  if(c.research_context)c.research_context.Biopsien=t.baseline;
  c.optimal_summary=t.summary;
  for(const [list,id,key,fb] of [['pico_options','paired_tissue','pico','picoFb'],['design_options','routine_first','routine','routineFb'],['design_options','mandatory_no_choice',null,'mandatoryFb'],['method_options','consent_clear','consent',null]]){
   const a=c[list]?.find(x=>x.id===id);if(a){if(key)a.label=t[key];if(fb)a.feedback=t[fb]}
  }
 }
 if(!d)return;
 if(d.twist)d.twist.content=t.twist;
 if(d.instructor_notes)d.instructor_notes.model_answer=t.summary;
});
projection.refresh(ID);
const prevTwist=v17TwistBlock;
v17TwistBlock=function(){if(active()&&!(state.finalized||state.research?.finalized)&&state.step!=='feedback')return '<div class="v18-twist-placeholder">'+esc(tr('Die radiologische Neubewertung folgt nach der Analyseentscheidung.','Radiology reassessment follows the analysis decision.'))+'</div>';if(active()&&state.step==='feedback'&&!(state.finalized||state.research?.finalized||isInstructor()))return '';return prevTwist.apply(this,arguments)};
function asset(keys,heading){
 return '<aside class="labpre-a616-evidence reseth3-a616-evidence"><h4>'+esc(heading)+'</h4><div class="labpre-a616-grid">'+keys.map(key=>{const [a,b]=assets[key],title=esc(tr(a,b)),src=DIR+key+'.webp';return '<figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="1600" height="970" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure>'}).join('')+'</div></aside>';
}
const prior=renderContent;
renderContent=function(){
 let html=prior.apply(this,arguments);
 if(!active()||typeof html!=='string')return html;
 const step=state.step,final=state.finalized||state.research?.finalized;
 let extra='';
 if(step==='project_idea')extra=asset(['01_protocol'],tr('Protokollentwurf','Draft protocol'));
 else if(step==='context')extra=asset(['02_schedule','03_archive','04_pilot'],tr('Probenschema, Archivmaterial und Assay-Pilot','Sampling schedule, archived tissue and assay pilot'));
 else if(step==='methods'&&(!isAssessment()||final))extra=asset(['05_consent'],tr('Patienteninformation im Entwurf','Draft participant information'));
 else if(step==='analysis'&&(!isAssessment()||final))extra=asset(['07_monitoring'],tr('Monitoringformular','Monitoring form'));
 else if(step==='feedback'&&(final||isInstructor()))extra=asset(isAssessment()?['05_consent','07_monitoring','06_radiology']:['06_radiology'],tr('Radiologische Neubewertung an Tag 14','Radiology reassessment on day 14'));
 if(!extra)return html;
 const end=html.lastIndexOf('</section>');return end<0?html+extra:html.slice(0,end)+extra+html.slice(end);
};
})();

