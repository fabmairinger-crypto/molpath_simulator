/* A6.16 dot35: RES_AI_001 presentation only. */
(function(){
'use strict';
const ID='RES_AI_001_v1_3',DIR='assets/res_ai_001/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===ID;
const locale=()=>{const l=document.body?.getAttribute('data-molpath-lang')||localStorage.getItem('molpath_lang')||'de';return window.MolPathLanguageRegistry?.normalize?.(l)||l};
const de=()=>locale()==='de',tr=(a,b)=>de()?a:b;
const assets={"01_review":["Projektreview · interne AUC","Project review · internal AUC"],"02_cohort":["Kohortenprovenienz / Scanner","Cohort provenance / scanners"],"03_split":["Patient-Level Split / Audit","Patient-level split / audit"],"04_performance":["Interne Evaluation und Confounder-Baseline","Internal evaluation and confounder baseline"],"05_lock":["Externe Evaluation · Lock-Checkliste","External evaluation · lock checklist"],"06_heatmap":["H&E-WSI · Heatmap-Audit","H&E WSI · heatmap audit"],"07_external":["Bereinigtes Modell · externe Evaluation","Corrected model · external evaluation"],"08_gonogo":["Prospektive Evaluation · Go/No-Go","Prospective evaluation · go/no-go"]};
const copy={
  "de": {
    "training": "920 CRC-WSI/Resektate; MSI-H-Prävalenz rund 17 %. Rund 88 % aller MSI-H-Fälle kommen aus Zentrum A; Zentrum B überwiegend MSS. Keine exakten Zellzahlen oder zentrumsspezifischen Prävalenzen angegeben.",
    "hyp": "Für eine begrenzte translationale Evaluation muss MSI-Prädiktion innerhalb relevanter Domänen funktionieren und in einer strikt unabhängigen externen Kohorte mit Threshold-, Subgruppen- und Kalibrationsanalyse bestätigt werden. Ein Screening-/Triage-Modell ersetzt die indizierte MSI-/MMR-Diagnostik nicht.",
    "pico": "P: unabhängig rekrutierte CRC-Fälle aus anderen Zeiträumen/Zentren/Scannern; I: eingefrorenes MSI-WSI-Modell mit vorab definiertem Preprocessing und Schwellenwert; C: prädefinierter molekularer MSI-Referenzstatus; O: Diskrimination, Sensitivität/Spezifität und Kalibration insgesamt sowie in relevanten Subgruppen.",
    "heat": "Heatmaps/Fehlklassifikationen pathologisch und technisch prüfen; Hinweise auf Artefaktlernen durch gezielte Kontrollanalysen untersuchen. Heatmaps allein belegen keine Kausalität.",
    "heatFb": "Richtig: Modellattribution zeigt mögliche Shortcuts, nicht automatisch den Mechanismus oder die klinische Sicherheit.",
    "external": "Modell, Preprocessing, Analyseplan und Intended-use-Schwellenwert vor der unabhängigen externen Evaluation einfrieren.",
    "twist": "Beim Heatmap-Audit häufen sich hohe MSI-Scores an Bereichen mit scanner-/zentrumsspezifischem Randartefakt und bestimmten Farbprofilen. Das ist ein Hinweis auf Shortcut-Lernen, kein Beweis kausaler Modellmechanismen. Nach Bereinigung dieser Merkmale sinkt die interne AUC auf 0,84, während die Site-Holdout-Performance leicht steigt (kein numerischer Wert). Auf der eingefrorenen unabhängigen externen Multisite-Kohorte erreicht die bereinigte Version AUC 0,81 mit stabileren Subgruppenwerten; exakte Subgruppenwerte, externe Sensitivität/Spezifität, KI und Kalibrationsdaten sind nicht angegeben.",
    "critical": "Das spektakuläre interne Ergebnis war durch Domänenkopplung gefährdet. Die Entwicklung nach Artefaktbereinigung stützt robustere Generalisierung, aber interne und externe AUC aus unterschiedlichen Evaluationen beweisen keine direkte Modellüberlegenheit. Externe Threshold-Leistung, Kalibration und Unsicherheit bleiben zu prüfen.",
    "res": "Confounder und mögliche Artefakt-Shortcuts werden untersucht, Modell/Preprocessing/Threshold eingefroren und extern multizentrisch geprüft. Externe AUC 0,81 und stabilere Subgruppenwerte sind berichtet. Externe Sensitivität/Spezifität, Konfidenzintervalle und Kalibrationsdaten fehlen; eine bessere Kalibration ist nicht belegt.",
    "summary": "Keine klinische Pilotierung allein aufgrund interner AUC 0,94. Rund 17 % MSI-H und rund 88 % aller MSI-H-Fälle aus Zentrum A bezeichnen unterschiedliche Nenner, keine exakten Zellzahlen. 91 % Sensitivität und 87 % Spezifität beruhen auf dem intern optimierten Schwellenwert. Patient-/Slide-/Tile-Leakage separat prüfen; Center-only AUC 0,82 und A→B Holdout AUC 0,68 zeigen erhebliche Risiken für Generalisierbarkeit, trennen Scanner und Zentrum aber nicht kausal. Heatmaps und Fehlerbilder untersuchen, gezielte Kontrollanalysen für Shortcut-Hypothesen. Vor unabhängigem Multisite-Test mit verfügbarer 360-CRC-Kohorte Modell, Preprocessing, Schwellenwert, molekularen MSI-Referenzstatus und Analyseplan fixieren. Nach Bereinigung intern AUC 0,84, Site-Holdout leicht verbessert, extern AUC 0,81, stabilere Subgruppenwerte; keine exakte Vergleichsstatistik, externen Threshold-Metriken, Kalibrationsdaten oder Konfidenzintervalle. Keine belegte Überlegenheit gegenüber dem ursprünglichen Modell auf derselben externen Kohorte und keine bewiesene bessere Kalibration. Prospektive, begrenzte Evaluation erst nach angemessener Leistungs-, Kalibrations-, Subgruppen-, Sicherheits- und Ethikprüfung. Triage ersetzt keine indizierte MSI-/MMR-Diagnostik."
  },
  "en": {
    "training": "920 CRC WSI/resection specimens; approximately 17% MSI-H prevalence. Approximately 88% of all MSI-H cases originate from centre A; centre B predominantly MSS. Exact cell counts or centre-specific prevalence not given.",
    "hyp": "For bounded translational evaluation, MSI prediction must work within relevant domains and be confirmed in a strictly independent external cohort with threshold, subgroup and calibration analysis. A screening/triage model does not replace indicated MSI/MMR testing.",
    "pico": "P: independently recruited CRC cases from other time periods/sites/scanners; I: locked MSI-WSI model with predefined preprocessing and threshold; C: predefined molecular MSI reference status; O: discrimination, sensitivity/specificity and calibration overall and in relevant subgroups.",
    "heat": "Review heatmaps/misclassifications pathologically and technically; investigate potential artefact learning through targeted control analyses. Heatmaps alone do not prove causality.",
    "heatFb": "Correct: model attribution suggests possible shortcuts, not necessarily causal mechanisms or clinical safety.",
    "external": "Lock the model, preprocessing, analysis plan and intended-use threshold before independent external evaluation.",
    "twist": "The heatmap audit finds high MSI scores concentrated at a scanner/site-specific edge artefact and certain colour profiles. This suggests shortcut learning but does not establish a causal mechanism. After removing these features, internal AUC drops to 0.84 while site-held-out performance improves slightly (no numerical value). On the locked independent external multisite cohort the corrected version achieves AUC 0.81 with more stable subgroup values; exact subgroup values, external sensitivity/specificity, confidence intervals and calibration data are not provided.",
    "critical": "The spectacular internal performance was vulnerable to domain confounding. The post-cleaning development supports more robust generalisation, but internal and external AUC from different evaluations do not prove direct model superiority. External threshold performance, calibration and uncertainty still need assessment.",
    "res": "Confounders and possible artefact shortcuts are investigated; model/preprocessing/threshold are locked and evaluated externally across sites. External AUC 0.81 and more stable subgroup values are reported. External sensitivity/specificity, confidence intervals and calibration data are missing; improved calibration is not established.",
    "summary": "Do not proceed to clinical piloting on internal AUC 0.94 alone. Approximate 17% MSI-H prevalence and 88% of all MSI-H cases from centre A have different denominators, not exact cell counts. 91% sensitivity and 87% specificity use an internally optimised threshold. Audit patient/slide/tile leakage separately; centre-only AUC 0.82 and A-to-B holdout AUC 0.68 indicate generalisation risks but do not causally separate scanner and centre effects. Review heatmaps and errors; use targeted controls for shortcut hypotheses. Before independent multisite testing with the available 360-CRC cohort, fix the model, preprocessing, intended-use threshold, molecular MSI reference and analysis plan. After cleaning, internal AUC 0.84, slightly improved site holdout, external AUC 0.81, more stable subgroup values. No exact comparative statistics, external threshold metrics, calibration data or confidence intervals are given. Superiority over the original model on the same external cohort and improved calibration are not demonstrated. Plan bounded prospective evaluation only after appropriate performance, calibration, subgroup, safety and ethics review. Triage does not replace indicated MSI/MMR testing."
  }
};
const projection=window.MolPathPresentationA6;
projection.register(ID,(c,d,l)=>{
 const t=copy[l]||copy.en;
 if(c){
  if(c.research_context)c.research_context.Training=t.training;
  c.optimal_summary=t.summary;
  for(const [list,id,key,fb] of [['hypothesis_options','generalization','hyp',null],['pico_options','external_generalization','pico',null],['design_options','locked_external','external',null],['method_options','heatmaps_review','heat','heatFb']]){
   const a=c[list]?.find(x=>x.id===id);if(a){a.label=t[key];if(fb)a.feedback=t[fb]}
  }
 }
 if(!d)return;
 if(d.twist){d.twist.content=t.twist;d.twist.why_critical=t.critical}
 if(d.instructor_notes)d.instructor_notes.model_answer=t.summary;
 const good=d.result_packages?.find(x=>x.id==='optimal');if(good)good.result=t.res;
});
projection.refresh(ID);
const prevTwist=v17TwistBlock;
v17TwistBlock=function(){if(active()&&!(state.finalized||state.research?.finalized)&&state.step!=='feedback')return '<div class="v18-twist-placeholder">'+esc(tr('Heatmap-Audit und externe Evaluation folgen nach der Analyseentscheidung.','Heatmap audit and external evaluation follow the analysis decision.'))+'</div>';if(active()&&state.step==='feedback'&&!(state.finalized||state.research?.finalized||isInstructor()))return '';return prevTwist.apply(this,arguments)};
function asset(keys,heading){
 return '<aside class="labpre-a616-evidence resai1-a616-evidence"><h4>'+esc(heading)+'</h4><div class="labpre-a616-grid">'+keys.map(key=>{const [a,b]=assets[key],title=esc(tr(a,b)),src=DIR+key+'.webp';return '<figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="1600" height="970" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure>'}).join('')+'</div></aside>';
}
const prior=renderContent;
renderContent=function(){
 let html=prior.apply(this,arguments);
 if(!active()||typeof html!=='string')return html;
 const step=state.step,final=state.finalized||state.research?.finalized;
 let extra='';
 if(step==='project_idea')extra=asset(['01_review'],tr('Projektreview','Project review'));
 else if(step==='context')extra=asset(['02_cohort','03_split','04_performance'],tr('Kohorte, Split und interne Evaluation','Cohort, split and internal evaluation'));
 else if(step==='design'&&(!isAssessment()||final))extra=asset(['05_lock'],tr('Externe Evaluation – Vorbereitung','External evaluation – preparation'));
 else if(step==='feedback'&&(final||isInstructor()))extra=asset(isAssessment()?['05_lock','06_heatmap','07_external','08_gonogo']:['06_heatmap','07_external','08_gonogo'],tr('Shortcut-Audit und externe Evaluation','Shortcut audit and external evaluation'));
 if(!extra)return html;
 const end=html.lastIndexOf('</section>');return end<0?html+extra:html.slice(0,end)+extra+html.slice(end);
};
})();

