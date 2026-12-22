/* A6.16 dot32: RES_VAL_002 presentation only. */
(function(){
'use strict';
const ID='RES_VAL_002_v1_3',DIR='assets/res_val_002/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===ID;
const locale=()=>{const l=document.body?.getAttribute('data-molpath-lang')||localStorage.getItem('molpath_lang')||'de';return window.MolPathLanguageRegistry?.normalize?.(l)||l};
const de=()=>locale()==='de',tr=(a,b)=>de()?a:b;
const assets={"01_preclinical":["Präklinischer Ergebnisreport","Preclinical result report"],"02_tma":["FFPE-TMA und Materialübersicht","FFPE TMA and material inventory"],"03_scoring":["AXL-IHC · Kompartiment-/Scoringplan","AXL IHC · compartment/scoring plan"],"04_analysis":["Prävalenz- und Selektionsfunnel","Prevalence and selection funnel"],"05_axl_ihc":["AXL-IHC · Kompartimentvergleich","AXL IHC · compartment comparison"],"06_prevalence":["Prävalenz und RNA-Konkordanz","Prevalence and RNA concordance"],"07_pdo_function":["Patientennahe Funktionsprüfung","Patient-near functional assessment"]};
const copy={
  "de": {
    "cohort": "Unselektierte/transparent definierte Patientenkohorte für Prävalenz und Kompartiment; Core-QC, auswertbare Fälle und Heterogenität berücksichtigen.",
    "scoring": "Tumorzelluläre und stromal/myeloidassoziierte Expression getrennt erfassen; Zelltypzuordnung ggf. durch Morphologie und geeignete Co-Marker bestätigen.",
    "ihc": "AXL-IHC mit kompartimentspezifischer Auswertung, vorab definiertem AXL-high-Score/Cut-off, Assay-/Core-QC und ggf. Ganzschnittprüfung.",
    "ihcFb": "AXL-IHC misst Proteinexpression, nicht automatisch Aktivität. Zelltypzuordnung ggf. orthogonal absichern.",
    "pdo": "Prospektiv AXL-high PDOs/Ex-vivo-Modelle nach vorab definierter Gewebeklassifikation gewinnen; Vehikel- und Einzelwirkstoffkontrollen mit der Kombination prüfen.",
    "matched": "AXL-low patientennahe Modelle als biologische Vergleichsgruppe; unabhängige Modelle und Etablierungsselektion berücksichtigen.",
    "prev": "Prävalenz von tumorzellulärem AXL-high pro auswertbarem Fall mit exaktem Zähler/Nenner und Konfidenzintervall (mit realen Fallzahlen) berichten; Core-Ausfälle und Heterogenität berücksichtigen.",
    "prevFb": "Im Originalfall ist nur eine Größenordnung von etwa 10 % angegeben; kein exakter Zähler, auswertbarer Nenner oder Konfidenzintervall ableitbar.",
    "claim": "Translationsclaim an Prävalenz und patientennahe Funktionsdaten anpassen; keine klinische Wirksamkeit oder validierte prädiktive Aussage daraus ableiten.",
    "twist": "Die TMA zeigt häufig schwache bis moderate AXL-Signale im Stroma/myeloiden Kompartiment, aber nur etwa 10 % der Tumoren sind eindeutig stark tumorzellulär AXL-high. Exakter Zähler, auswertbarer Nenner und Konfidenzintervall sind nicht angegeben. Bulk-RNA korreliert nur mäßig mit tumorzellulärer IHC; die realisierte Paarzahl bzw. ein exakter Korrelationskoeffizient fehlen. Zwei prospektiv gewonnene AXL-high PDOs reproduzieren die Sensitivierung, AXL-low PDOs nicht (Anzahl nicht angegeben). Das ist eine erste funktionelle Replikation, kein klinisch validierter prädiktiver Biomarker oder Wirksamkeitsnachweis.",
    "summary": "Drei vorselektierte AXL-high Tumorzellmodelle zeigen Sensitivierung, zwei AXL-low-Kontrollen deutlich weniger; ein selektiertes Xenograft bestätigt den Kombinationseffekt. Das belegt keine Prävalenz beim Menschen. Unselektierte TMA mit 180 Tumoren und RNA-Material für 30 Fälle nutzen. AXL-IHC mit vorab fixierter Score-/Cut-off-Regel und Assay-/Core-QC; Prävalenz pro auswertbarem Patienten/Fall statt Core bestimmen, Core-Verlust, Heterogenität und ggf. Ganzschnittprüfung berücksichtigen. Tumorzell- und Stromasignal getrennt erfassen, Zelltyp bei Bedarf durch Co-Marker absichern. Expression ist nicht gleich Aktivität. Die etwa 10 % stark tumorzellulär AXL-high sind eine Näherung; ohne exakten Zähler/Nenner kein belastbares Konfidenzintervall. Bulk-RNA im gepaarten Subset mit Unsicherheit und Gewebekomposition vergleichen. Prospektiv AXL-high/low patientennahe Modelle nach der vorab definierten Gewebeklassifikation gewinnen, Selektionsfunnel und Etablierungs-QC dokumentieren. Mit Vehikel, Einzelkomponenten und Kombination in unabhängigen Modellen prüfen. Die zwei positiven PDOs und nicht reproduzierende AXL-low PDOs stützen eine kleine Untergruppen-Hypothese, beweisen weder Synergie, Target-Kausalität noch klinisch prädiktive Wirksamkeit. Den Claim begrenzen und unabhängig sowie später klinisch validieren."
  },
  "en": {
    "cohort": "Use an unselected/transparently defined patient cohort for prevalence and compartment assessment; account for core QC, evaluable cases and heterogeneity.",
    "scoring": "Assess tumour-cell and stromal/myeloid-associated expression separately; confirm cell type with morphology and suitable co-markers when needed.",
    "ihc": "Compartment-specific AXL IHC with a predefined AXL-high score/cut-off, assay/core QC and whole-section assessment when needed.",
    "ihcFb": "AXL IHC measures protein expression, not automatically activation; corroborate cell identity orthogonally where necessary.",
    "pdo": "Prospectively obtain AXL-high PDOs/ex vivo models using the predefined tissue classification; compare vehicle and individual agents with the combination.",
    "matched": "Include AXL-low patient-near models as biological comparators; consider independent models and establishment selection.",
    "prev": "Report tumour-cell AXL-high prevalence per evaluable case with exact numerator/denominator and CI based on actual counts; account for core loss and heterogeneity.",
    "prevFb": "The case gives an approximate 10%; exact numerator, evaluable denominator and confidence interval cannot be derived.",
    "claim": "Align translational claims with prevalence and patient-near functional data; do not infer clinical efficacy or validated predictive performance.",
    "twist": "The TMA often shows weak to moderate stromal/myeloid-associated AXL staining, but only around 10% of tumours are clearly strongly tumour-cell AXL-high. Exact numerator, evaluable denominator and confidence interval are not provided. Bulk RNA correlates only moderately with tumour-cell IHC; the realised number of pairs and exact correlation coefficient are unknown. Two prospectively obtained AXL-high PDOs reproduce sensitisation; AXL-low PDOs do not (number unspecified). This is initial functional replication, not a clinically validated predictive biomarker or efficacy demonstration.",
    "summary": "Three preselected AXL-high cell models show sensitisation, two AXL-low controls considerably less; a selected xenograft confirms the combination effect. This does not establish human prevalence. Use the unselected TMA of 180 tumours and RNA material available in 30 cases. Predefine AXL IHC score/cut-off and assay/core QC; estimate prevalence per evaluable patient/case rather than core, considering core loss, heterogeneity and whole sections where needed. Separate tumour and stromal expression, corroborate cell type with co-markers where required. Expression is not activation. Approximately 10% strongly tumour-cell AXL-high is an estimate; no valid CI without exact numerator/denominator. Compare bulk RNA in the matched subset with uncertainty and tissue composition. Prospectively acquire AXL-high/low patient-near models using the predefined tissue classification; document selection funnel and establishment QC. Test vehicle, individual components and combination in independent models. Two positive PDOs and non-reproducing AXL-low PDOs support a narrow subgroup hypothesis, not proof of synergy, target causality or clinical predictive efficacy. Narrow the claim and validate independently and later clinically."
  }
};
const projection=window.MolPathPresentationA6;
projection.register(ID,(c,d,l)=>{
 const t=copy[l]||copy.en;
 if(c){
  c.optimal_summary=t.summary;
  for(const [list,id,key,fb] of [['design_options','unselected_tma','cohort',null],['design_options','scoring','scoring',null],['method_options','ihc','ihc','ihcFb'],['method_options','pdo_positive','pdo',null],['method_options','matched_low','matched',null],['analysis_options','prevalence_ci','prev','prevFb'],['analysis_options','claim_scale','claim',null]]){
   const a=c[list]?.find(x=>x.id===id);if(a){a.label=t[key];if(fb)a.feedback=t[fb]}
  }
 }
 if(!d)return;
 if(d.twist){d.twist.content=t.twist}
 if(d.instructor_notes)d.instructor_notes.model_answer=t.summary;
});
projection.refresh(ID);
const prevTwist=v17TwistBlock;
v17TwistBlock=function(){if(active()&&!(state.finalized||state.research?.finalized)&&state.step!=='feedback')return '<div class="v18-twist-placeholder">'+esc(tr('AXL-IHC, Prävalenz-/RNA-Befund und PDO-Funktion folgen nach der Analyseentscheidung.','AXL IHC, prevalence/RNA findings and PDO function follow the analysis decision.'))+'</div>';if(active()&&state.step==='feedback'&&!(state.finalized||state.research?.finalized||isInstructor()))return '';return prevTwist.apply(this,arguments)};
function asset(keys,heading){
 return '<aside class="labpre-a616-evidence resval2-a616-evidence"><h4>'+esc(heading)+'</h4><div class="labpre-a616-grid">'+keys.map(key=>{const [a,b]=assets[key],title=esc(tr(a,b)),src=DIR+key+'.webp';return '<figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="1600" height="970" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure>'}).join('')+'</div></aside>';
}
const prior=renderContent;
renderContent=function(){
 let html=prior.apply(this,arguments);
 if(!active()||typeof html!=='string')return html;
 const step=state.step,final=state.finalized||state.research?.finalized;
 let extra='';
 if(step==='project_idea')extra=asset(['01_preclinical'],tr('Präklinischer Befund','Preclinical findings'));
 else if(step==='context')extra=asset(['02_tma'],tr('Human-Tissue-Ressourcen','Human-tissue resources'));
 else if(step==='methods'&&(!isAssessment()||final))extra=asset(['03_scoring'],tr('IHC-Scoringplan','IHC scoring plan'));
 else if(step==='analysis'&&(!isAssessment()||final))extra=asset(['04_analysis'],tr('Entwurf des Analyseplans','Draft analysis plan'));
 else if(step==='feedback'&&(final||isInstructor()))extra=asset(isAssessment()?['03_scoring','04_analysis','05_axl_ihc','06_prevalence','07_pdo_function']:['05_axl_ihc','06_prevalence','07_pdo_function'],tr('IHC, Prävalenz und patientennahe Funktion','IHC, prevalence and patient-near function'));
 if(!extra)return html;
 const end=html.lastIndexOf('</section>');return end<0?html+extra:html.slice(0,end)+extra+html.slice(end);
};
})();

