/* A6.16 dot36: RES_PM_001 presentation only. */
(function(){
'use strict';
const ID='RES_PM_001_v1_3',DIR='assets/res_pm_001/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===ID;
const locale=()=>{const l=document.body?.getAttribute('data-molpath-lang')||localStorage.getItem('molpath_lang')||'de';return window.MolPathLanguageRegistry?.normalize?.(l)||l};
const de=()=>locale()==='de',tr=(a,b)=>de()?a:b;
const assets={"01_explorer":["Projektlaufwerk · Ausgangszustand","Project drive · initial state"],"02_rstudio":["RStudio · gescheiterte Reproduktion","RStudio · failed reproduction"],"03_diff":["Vergleich der klinischen Arbeitsmappen","Clinical workbook comparison"],"04_snapshot":["Snapshot und Dateiinventar · Vorlage","Snapshot and file inventory · template"],"05_mapping":["Sample-ID Mapping · Review","Sample ID mapping · review"],"06_exclusions":["Exklusionsaudit","Exclusion audit"],"07_readme":["README · Reproduktionsplan","README · reproducibility plan"]};
const copy={
  "de": {
    "initial": "Nach vier Monaten existieren Rohdaten, bearbeitete Tabellen und erste Abbildungen. Dateien heißen unter anderem final.csv, final2.csv und wirklich_final.xlsx; ein Skript verweist auf lokale Desktop-Pfade. Niemand kann sicher sagen, welche Datei die für das Abstract vorgesehene Abbildung erzeugt hat.",
    "twist": "Beim Vergleich der beiden klinischen Tabellen zeigt sich: In clinical_final2.xlsx wurden sieben Fälle entfernt. Es gibt keinen Kommentar. Fünf davon haben fehlendes Follow-up, zwei jedoch vollständige Daten und ungünstige Verläufe. Niemand kann sicher erklären, warum sie gelöscht wurden. Die Gründe für die zwei abweichenden Spalten sind weiterhin offen.",
    "critical": "Fehlende Provenienz kann die Kohortendefinition und damit wissenschaftliche Ergebnisse verändern. Die unerklärten Exklusionen erzeugen ein ernstes Risiko für Selektionsbias; der konkrete Effekt, seine Richtung und Größe sind nicht belegt. Fehlendes Follow-up ist nicht automatisch ein Ausschlussgrund für sämtliche Analysen. Einschlussregeln, verfügbare Informationen, endpunktspezifische Missingness und gegebenenfalls Sensitivitätsanalysen prüfen.",
    "wrong": "Die neueste Tabelle wird ungeprüft übernommen. Die stillen Exklusionen bergen ein Selektionsbias-Risiko und lassen sich später nicht mehr begründen; die tatsächliche Wirkung auf Ergebnisse ist nicht untersucht.",
    "summary": "Unveränderten schreibgeschützten Snapshot im geschützten Projektbereich anlegen, keine Dateien ungeprüft löschen. Bestand von 1.184 Dateien inventarisieren, Pfade, Typen, Größe/Datum, Hashes und Quellen soweit verfügbar dokumentieren; Zeitstempel allein sind keine Provenienz. Sample-/ID-Dictionary rekonstruieren, mehrdeutige Zuordnungen nicht erraten; personenbezogene Identifikatoren in geschützter Umgebung belassen. Rohdaten, abgeleitete Daten, Code, Dokumentation und Ergebnisse trennen; relative Projektpfade, README, Laufumgebung/Versionen und Transformationen dokumentieren. Die sieben entfernten Fälle (fünf fehlendes Follow-up, zwei vollständige ungünstige Verläufe) nach vorab nachvollziehbar definierten, endpunktspezifischen Einschlussregeln neu bewerten; fehlendes Follow-up ist kein pauschaler Ausschlussgrund, ungünstiger Verlauf kein zulässiges ergebnisabhängiges Kriterium. Gründe für die zwei abweichenden Spalten separat klären; Selektionsbias-Risiko transparent machen, tatsächlichen Effekt nicht behaupten. Nicht rekonstruierbare Bearbeitungsschritte dokumentieren und aus belastbaren Inputs neu aufbauen. Für das Abstract in neun Tagen den reproduzierbaren Kernpfad in 48 Stunden priorisieren und Heatmap auf sauberem zweiten Rechner nach nachvollziehbaren Inputs und Code neu erzeugen; keine ungeprüfte Ergebnisfreigabe."
  },
  "en": {
    "initial": "After four months, raw data, edited tables and initial figures exist. Files include final.csv, final2.csv and wirklich_final.xlsx; a script refers to local desktop paths. Nobody can reliably identify which file produced the figure intended for the abstract.",
    "twist": "Comparison of the two clinical workbooks reveals that seven cases were removed from clinical_final2.xlsx. There is no comment. Five have missing follow-up; two have complete data and unfavourable courses. Nobody can reliably explain why they were removed. The reasons for differences in two columns remain unresolved.",
    "critical": "Missing provenance can alter cohort definitions and thus scientific results. The unexplained exclusions pose a serious selection-bias risk; their actual effect, direction and magnitude are not established. Missing follow-up does not automatically warrant exclusion from every analysis. Review inclusion rules, available information, endpoint-specific missingness and sensitivity analyses where appropriate.",
    "wrong": "The latest table is adopted without review. The undocumented exclusions pose a selection-bias risk and cannot later be justified; the actual impact on results has not been evaluated.",
    "summary": "Preserve an unchanged read-only snapshot within the protected project area; do not delete files before review. Inventory 1,184 files, documenting paths, type, size/date, hashes and sources where available; timestamps alone are not provenance. Reconstruct the sample/ID dictionary rather than guessing ambiguous mappings; retain personal identifiers in the protected environment. Separate raw, derived data, code, documentation and results; document relative project paths, README, environment/versions and transformations. Reassess the seven removed cases (five missing follow-up, two complete unfavourable courses) under explicit endpoint-specific inclusion rules; missing follow-up does not warrant blanket exclusion and outcome-based exclusion is unjustified. Investigate the two differing columns separately; disclose selection-bias risk without claiming its actual impact. Document non-reconstructable edits and rebuild from reliable inputs. With the abstract due in nine days, prioritise a reproducible core workflow within 48 hours and regenerate the heatmap on a clean second computer with traceable inputs and code; no unverified result release."
  }
};
const projection=window.MolPathPresentationA6;
projection.register(ID,(c,d,l)=>{
 const t=copy[l]||copy.en;
 if(c){
  if(c.research_intro)c.research_intro.Ausgangslage=t.initial;
  c.optimal_summary=t.summary;
 }
 if(!d)return;
 if(d.twist){d.twist.content=t.twist;d.twist.why_critical=t.critical}
 if(d.instructor_notes)d.instructor_notes.model_answer=t.summary;
 const bad=d.result_packages?.find(x=>x.id==='wrong');if(bad)bad.result=t.wrong;
});
projection.refresh(ID);
const prevTwist=v17TwistBlock;
v17TwistBlock=function(){if(active()&&!(state.finalized||state.research?.finalized)&&state.step!=='feedback')return '<div class="v18-twist-placeholder">'+esc(tr('Der Exklusionsaudit folgt nach der Analyseentscheidung.','The exclusion audit follows the analysis decision.'))+'</div>';if(active()&&state.step==='feedback'&&!(state.finalized||state.research?.finalized||isInstructor()))return '';return prevTwist.apply(this,arguments)};
function asset(keys,heading){
 return '<aside class="labpre-a616-evidence respm1-a616-evidence"><h4>'+esc(heading)+'</h4><div class="labpre-a616-grid">'+keys.map(key=>{const [a,b]=assets[key],title=esc(tr(a,b)),src=DIR+key+'.webp';return '<figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="1600" height="970" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure>'}).join('')+'</div></aside>';
}
const prior=renderContent;
renderContent=function(){
 let html=prior.apply(this,arguments);
 if(!active()||typeof html!=='string')return html;
 const step=state.step,final=state.finalized||state.research?.finalized;
 let extra='';
 if(step==='project_idea')extra=asset(['01_explorer','02_rstudio'],tr('Projektzustand und Reproduktionsproblem','Project state and failed reproduction'));
 else if(step==='context')extra=asset(['03_diff'],tr('Dateivergleich','File comparison'));
 else if(step==='design'&&(!isAssessment()||final))extra=asset(['04_snapshot','05_mapping'],tr('Snapshot und Sample-Mapping','Snapshot and sample mapping'));
 else if(step==='feedback'&&(final||isInstructor()))extra=asset(isAssessment()?['04_snapshot','05_mapping','06_exclusions','07_readme']:['06_exclusions','07_readme'],tr('Exklusionsaudit und Reproduktionsplan','Exclusion audit and reproducibility plan'));
 if(!extra)return html;
 const end=html.lastIndexOf('</section>');return end<0?html+extra:html.slice(0,end)+extra+html.slice(end);
};
})();

