/* A6.16 dot29: RES_MOD_001 presentation only. */
(function(){
'use strict';
const ID='RES_MOD_001_v1_3',DIR='assets/res_mod_001/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===ID;
const locale=()=>{const l=document.body?.getAttribute('data-molpath-lang')||localStorage.getItem('molpath_lang')||'de';return window.MolPathLanguageRegistry?.normalize?.(l)||l};
const de=()=>locale()==='de',tr=(a,b)=>de()?a:b;
const assets={"01_dose_pilot":["OV-17 · Dosis-Wirkungs-Befund","OV-17 · dose-response finding"],"02_ov17_qc":["Zellkulturakte · OV-17","Cell culture record · OV-17"],"03_model_inventory":["Modellinventar","Model inventory"],"04_design":["Modellmatrix und Kontrollen","Model matrix and controls"],"05_analysis":["Analyseplan · Modellkontrast","Analysis plan · model contrast"],"06_isogenic":["Isogener Dosis-Wirkungs-Vergleich","Isogenic dose-response comparison"],"07_target":["Mechanistische Ergebnissynthese","Mechanistic result synthesis"]};
const copy={
  "de": {
    "opening": "Im Labmeeting liegt eine saubere Dosis-Wirkungs-Kurve auf dem Bildschirm. Substanz X reduziert das Viabilitätssignal einer Ovarialkarzinom-Zelllinie sehr deutlich. Der Doktorand möchte daraus die Kernaussage 'BRCA1-defiziente HGSOC sind besonders sensitiv' formulieren. Auf die Nachfrage nach dem BRCA1-/HR-Status der Linie folgt Stille: Die Linie ist HR-kompetent.",
    "qc": "Authentifizierung, Mykoplasmenstatus, Passage und Baseline-Wachstum sichern; Ausgangszellzahl und Vehikelkontrollen erfassen.",
    "dose": "Dosis-Wirkungs-Kurven im mechanistisch sinnvollen Konzentrationsbereich mit passenden Zeitpunkten und Vehikelkontrollen.",
    "target": "Mechanistischer/Target-engagement-Readout zusätzlich zur Viabilität; bei Bedarf Zytostase und Zelltod orthogonal unterscheiden.",
    "targetFb": "Eine Abnahme des Viabilitätssignals ist kein direkter Nachweis von Zelltod oder Target-engagement.",
    "growth": "Effektgrößen und Unsicherheit berichten; Ausgangszellzahl und Vehikelwachstum berücksichtigen, bei geeigneten Daten wachstumsratenkorrigierte (GR-)Metriken prüfen.",
    "high": "Effekte oberhalb des geplanten mechanistischen Konzentrationsbereichs gesondert kennzeichnen und Spezifität prüfen.",
    "highFb": "Ein HR-unabhängiger Hochdosiseffekt belegt nicht automatisch Off-Target-Toxizität; sein Mechanismus bleibt offen.",
    "twist": "Im isogenen Paar wirkt Substanz X tatsächlich stärker im BRCA1-defizienten Zustand – aber nur moderat und bereits bei niedrigeren Dosen. Der extreme OV-17-Effekt bleibt bei hohen Dosen bestehen, unabhängig vom HR-Status. Ein Target-Readout unterstützt den moderaten spezifischen Effekt, nicht den spektakulären Hochdosiseffekt. Die genaue molekulare Ursache des Hochdosiseffekts ist nicht etabliert.",
    "why": "Der attraktivste Phänotyp war nicht die beste mechanistische Evidenz. Erst der passende Vergleich trennt die BRCA1-bezogene Vulnerabilität von einem nicht als BRCA1-spezifisch belegten Hochdosiseffekt. Viabilitätsreduktion allein belegt keine Zytotoxizität.",
    "result": "Isogenes Paar und unabhängige passende Modelle zeigen einen reproduzierbaren BRCA1-bezogenen Sensitivitätsunterschied mit mechanistischem Readout. OV-17 bleibt als zusätzlicher, nicht BRCA1-spezifisch belegter Effekt dokumentiert.",
    "summary": "OV-17 ist eine HR-kompetente Ovarialkarzinom-Linie; der Viabilitätsbefund bestätigt weder HGSOC-Modellpassung noch BRCA1-spezifische Sensitivität. Entität, BRCA-/HR-Funktion, Identität (STR), Passage, Mykoplasmen und Baseline-Wachstum vorab charakterisieren. Isogenes BRCA1-defizient/restauriert-Paar und unabhängige passende HGSOC-Modelle mit Vehikel und Dosisreihen vergleichen. Ausgangszellzahl und Vehikelwachstum berücksichtigen, bei geeigneten Daten wachstumsratenkorrigierte GR-Metriken einsetzen. Viabilität nicht mit Zelltod gleichsetzen; bei Bedarf Zytostase/Zelltod orthogonal trennen. Mechanistischen/Target-Readout ergänzen. Behandlung × BRCA1-Status als Kontrast mit biologischen Replikaten, Effektgröße und Unsicherheit über Modelle prüfen. Der moderate BRCA1-bezogene Effekt im niedrigeren Dosisbereich wird durch den Target-Readout gestützt; der starke HR-unabhängige Hochdosiseffekt ist nicht BRCA1-spezifisch, aber Off-Target-Toxizität ist nicht bewiesen. Keine Generalisierung auf alle HRD-Kontexte oder klinische Wirksamkeit; patientennahe Validierung folgt nach kontrollierter Replikation."
  },
  "en": {
    "opening": "A clean dose-response curve is displayed at the lab meeting. Compound X markedly reduces the viability signal of an ovarian cancer cell line. The doctoral researcher wants to conclude that BRCA1-deficient HGSOC is particularly sensitive. Asked about the BRCA1/HR status, the room falls silent: the line is HR competent.",
    "qc": "Secure authentication, mycoplasma status, passage and baseline growth; record starting cell number and vehicle controls.",
    "dose": "Dose-response curves within a mechanistically meaningful concentration range, with suitable timepoints and vehicle controls.",
    "target": "Mechanistic/target-engagement readout alongside viability; distinguish cytostasis from cell death using orthogonal assays when needed.",
    "targetFb": "Reduced viability signal does not directly demonstrate cell death or target engagement.",
    "growth": "Report effect sizes and uncertainty; account for initial cell number and vehicle growth, and assess growth-rate-corrected (GR) metrics if suitable data are available.",
    "high": "Flag effects beyond the planned mechanistic concentration range separately and assess specificity.",
    "highFb": "An HR-independent high-dose effect does not automatically prove off-target toxicity; its mechanism remains unresolved.",
    "twist": "In the isogenic pair, compound X has a moderately greater effect in the BRCA1-deficient state at lower doses. The extreme OV-17 effect persists at high doses regardless of HR status. A target readout supports the moderate specific effect, not the striking high-dose effect. The precise molecular cause of the latter is not established.",
    "why": "The strongest phenotype was not the best mechanistic evidence. An appropriate comparison separates BRCA1-related vulnerability from a high-dose effect not shown to be BRCA1-specific. Reduced viability alone does not establish cytotoxicity.",
    "result": "The isogenic pair and independent suitable models show a reproducible BRCA1-related sensitivity difference with a mechanistic readout. OV-17 remains documented as an additional effect not shown to be BRCA1-specific.",
    "summary": "OV-17 is an HR-competent ovarian cancer line; its viability finding confirms neither HGSOC model suitability nor BRCA1-specific sensitivity. Characterise entity, BRCA/HR function, identity (STR), passage, mycoplasma status and baseline growth before experiments. Compare isogenic BRCA1-deficient/restored pairs and independent suitable HGSOC models with vehicle and dose series. Account for starting cell number and vehicle growth; use growth-rate-corrected GR metrics where appropriate. Do not equate viability with cell death; distinguish cytostasis and death orthogonally when needed. Add a mechanistic/target-engagement readout. Test the treatment × BRCA1 status contrast with biological replicates and report effect sizes and uncertainty across models. The moderate BRCA1-related lower-dose effect is supported by the target readout; the strong HR-independent high-dose effect is not BRCA1-specific, but off-target toxicity is not proven. Do not generalise to every HRD context or clinical efficacy; patient-near validation follows controlled replication."
  }
};
const projection=window.MolPathPresentationA6;
projection.register(ID,(c,d,l)=>{
 const t=copy[l]||copy.en;
 if(c){
  c.optimal_summary=t.summary;
  for(const [list,id,key,fb] of [['design_options','identity_qc','qc',null],['method_options','dose_response','dose',null],['method_options','target_readout','target','targetFb'],['analysis_options','effect_ci','growth',null],['analysis_options','concentration_flag','high','highFb']]){
   const a=c[list]?.find(x=>x.id===id);if(a){a.label=t[key];if(fb)a.feedback=t[fb]}
  }
 }
 if(!d)return;
 d.opening_scene=t.opening;
 if(d.twist){d.twist.content=t.twist;d.twist.why_critical=t.why}
 const optimal=d.result_packages?.find(x=>x.id==='optimal');if(optimal)optimal.result=t.result;
 if(d.instructor_notes)d.instructor_notes.model_answer=t.summary;
});
projection.refresh(ID);
const prevTwist=v17TwistBlock;
v17TwistBlock=function(){if(active()&&!(state.finalized||state.research?.finalized)&&state.step!=='feedback')return '<div class="v18-twist-placeholder">'+esc(tr('Isogener Vergleich und Target-Readout folgen nach der Analyseentscheidung.','Isogenic comparison and target readout follow the analysis decision.'))+'</div>';if(active()&&state.step==='feedback'&&!(state.finalized||state.research?.finalized||isInstructor()))return '';return prevTwist.apply(this,arguments)};
function asset(keys,heading){
 return '<aside class="labpre-a616-evidence resmod1-a616-evidence"><h4>'+esc(heading)+'</h4><div class="labpre-a616-grid">'+keys.map(key=>{const [a,b]=assets[key],title=esc(tr(a,b)),src=DIR+key+'.webp';return '<figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="1600" height="970" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure>'}).join('')+'</div></aside>';
}
const prior=renderContent;
renderContent=function(){
 let html=prior.apply(this,arguments);
 if(!active()||typeof html!=='string')return html;
 const step=state.step,final=state.finalized||state.research?.finalized;
 let extra='';
 if(step==='project_idea')extra=asset(['01_dose_pilot'],tr('Pilotbefund','Pilot finding'));
 else if(step==='context')extra=asset(['02_ov17_qc','03_model_inventory'],tr('Zellkulturakte und Modellinventar','Cell culture record and model inventory'));
 else if(step==='design'&&(!isAssessment()||final))extra=asset(['04_design'],tr('Entwurf der Modellmatrix','Draft model matrix'));
 else if(step==='analysis'&&(!isAssessment()||final))extra=asset(['05_analysis'],tr('Entwurf des Analyseplans','Draft analysis plan'));
 else if(step==='feedback'&&(final||isInstructor()))extra=asset(isAssessment()?['04_design','05_analysis','06_isogenic','07_target']:['06_isogenic','07_target'],tr('Isogener Vergleich und mechanistischer Befund','Isogenic comparison and mechanistic finding'));
 if(!extra)return html;
 const end=html.lastIndexOf('</section>');return end<0?html+extra:html.slice(0,end)+extra+html.slice(end);
};
})();

