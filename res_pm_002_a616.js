/* A6.16 dot37: RES_PM_002 presentation only. */
(function(){
'use strict';
const ID='RES_PM_002_v1_3',DIR='assets/res_pm_002/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===ID;
const locale=()=>{const l=document.body?.getAttribute('data-molpath-lang')||localStorage.getItem('molpath_lang')||'de';return window.MolPathLanguageRegistry?.normalize?.(l)||l};
const de=()=>locale()==='de',tr=(a,b)=>de()?a:b;
const assets={"01_review":["Reviewer-Kommentar · Revision","Reviewer comment · revision"],"02_explorer":["Analyseordner · 11 Kopien","Analysis folder · 11 copies"],"03_figure":["Figure 2 · Output-Matching","Figure 2 · output matching"],"04_diff":["Code-Diff · Exklusionen und Cutoff","Code diff · exclusions and cut-off"],"05_release":["Konfigurations-/Release-Manifest","Config/release manifest"],"06_exclusions":["Exklusionsaudit · zwei Samples","Exclusion audit · two samples"],"07_gitflow":["Git-Workflow und getrennter Prüfplan","Git workflow and separate evaluation plan"]};
const copy={
  "de": {
    "initial": "Im Revisionsverfahren fragt der Reviewer nach einer Sensitivitätsanalyse. Die eingereichte Figure 2 lässt sich nicht eindeutig einem Skript zuordnen. Dateien unterscheiden sich in Sample-Exklusionen, Cutoffs und Plot-Optionen.",
    "latestFb": "Falsch: Zeitstempel erklärt keine inhaltliche Änderung und keine Herkunft der eingereichten Ergebnisse.",
    "rerun": "Eingereichte Hauptresultate aus dem rekonstruierten, eingefrorenen Analysezustand neu erzeugen; Input, Code, Parameter, Modell und Ergebnisse abgleichen.",
    "sensitivity": "Abweichende Sample-Selektion und Cutoff-Änderung getrennt prüfen; nur fachlich begründete Analysen explizit als Sensitivitätsanalyse/Revision ausweisen, nicht still zum neuen Standard machen.",
    "opening": "Donnerstag, 17:40 Uhr. Der Reviewer verlangt eine Sensitivitätsanalyse. Im Analyseordner liegen elf Skripte; das neueste heißt analysis_final_neu_ENDGUELTIG.R. Die Postdoktorandin sagt: 'Das müsste die Version fürs Paper sein.' Der Bioinformatiker findet in einer älteren Version die Farbskala und Samplezahl der eingereichten Figure 2 wieder.",
    "brief": "Sie müssen rekonstruieren, welcher Analysezustand tatsächlich eingereicht wurde. Die neueste Datei liefert einen stärkeren Hazard-Ratio-Effekt, schließt zwei zusätzliche Samples aus und ändert einen Cutoff von 10 auf 15. Ausschluss und Cutoff sind im Code verankert; Cutoff-Bedeutung/Einheit und exakte HR sind nicht angegeben.",
    "match": "Eine ältere Skriptversion erzeugt Samplezahl, Farbskala und Layout der eingereichten Figure 2. Das ist ein Indiz, kein vollständiger Provenienznachweis; Inputs, Parameter, Modell und numerische Ergebnisse müssen ebenfalls abgeglichen werden.",
    "gate": "Die neue Version liefert einen stärkeren Effekt, schließt zwei zusätzliche Samples aus und verändert einen Cutoff. Was tun?",
    "gateFb": "Exklusion und Cutoff-Änderung getrennt und fachlich begründet prüfen. Änderungen transparent vom eingereichten Analysezustand trennen.",
    "twist": "Die zwei zusätzlich ausgeschlossenen Samples sind keine technischen Ausreißer. Sie wurden entfernt, weil ihr Follow-up 'komisch aussieht'. Beide liegen in der prognostisch ungünstigen Gruppe. Nach Wiedereinschluss fällt der Effekt wieder auf das Niveau der eingereichten Analyse zurück. Der Cutoff-Einfluss ist separat zu prüfen; konkrete HR, Cutoff-Bedeutung und Einheit sind nicht angegeben.",
    "critical": "Versionskontrolle ist wissenschaftliche Kontrolle: Eine kleine Codezeile kann die Kohorte und Ergebnisse verändern. Die Wiedereinschlussanalyse zeigt einen wichtigen Einfluss, aber zwei Analyseänderungen liegen gleichzeitig vor. Samplefilter und Cutoff müssen separat bei sonst konstantem Analyseplan geprüft werden, statt die stärkste Effektgröße auszuwählen.",
    "summary": "Alle elf Skripte zunächst unverändert sichern, inhaltlichen Diff und Output-Matching durchführen. Farbskala, Layout und Samplezahl der eingereichten Figure 2 stimmen mit einer älteren Version überein, belegen aber noch keine vollständige Provenienz. Inputs, Parameter, Modell, Umgebung und numerische Resultate abgleichen. Reproduzierbaren Einstiegspunkt, explizite Samplefilter/Cutoffs, relevante Seeds, R-/Paketversionen, definierte Outputs und Input-/Code-/Config-Bezug festhalten. Sensible Daten bleiben im geschützten Speicher; Code/Config/Doku versionieren. Den jetzt rekonstruierten Manuskriptzustand nach Prüfung als solchen markieren/taggen, keine rückdatierte Historie erfinden. Zwei zusätzliche Exklusionen ohne technischen Grund und Cutoff 10→15 wurden gleichzeitig geändert; den Effekt getrennt prüfen, bei gleichen Ausgangsdaten und sonst konstantem Modell. Konkrete HR und Cutoff-Einheit sind nicht angegeben. Wiedereinschluss führt zum Niveau der eingereichten Analyse zurück. Keine unbegründete oder ergebnisgetriebene Selektion zur neuen Hauptanalyse erklären. Sachlich begründete Sensitivitätsanalysen oder Korrekturen getrennt ausweisen und Änderungen offen dokumentieren. Reviewer-Revision in separaten nachvollziehbaren Commits ab dem markierten rekonstruierten Stand."
  },
  "en": {
    "initial": "During manuscript revision, the reviewer requests a sensitivity analysis. The submitted Figure 2 cannot be unambiguously linked to one script. Files differ in sample exclusions, cut-offs and plot options.",
    "latestFb": "Incorrect: timestamps explain neither substantive changes nor provenance of the submitted results.",
    "rerun": "Regenerate submitted main results from the reconstructed locked analysis state; compare input, code, parameters, model and results.",
    "sensitivity": "Assess changes to sample selection and cut-off separately; explicitly label only scientifically justified analyses as sensitivity analyses/revisions rather than silently making them the new standard.",
    "opening": "Thursday, 17:40. The reviewer requests a sensitivity analysis. Eleven scripts are in the analysis folder; the latest is analysis_final_neu_ENDGUELTIG.R. The postdoc says it should be the paper's version. The bioinformatician finds the colour scale and sample count of submitted Figure 2 in an older version.",
    "brief": "Reconstruct the analysis state actually submitted. The newest file yields a stronger hazard-ratio effect, excludes two additional samples and changes a cut-off from 10 to 15. Exclusion and cut-off are encoded in the script; cut-off meaning/unit and exact HR are not stated.",
    "match": "An older script version produces the sample count, colour scale and layout of submitted Figure 2. This is a clue, not complete provenance; inputs, parameters, model and numerical results also need comparison.",
    "gate": "The new version produces a stronger effect, excludes two additional samples and changes a cut-off. What should you do?",
    "gateFb": "Assess exclusions and cut-off change separately with scientific rationale. Distinguish changes transparently from the submitted analysis.",
    "twist": "The two additional excluded samples are not technical outliers. They were removed because their follow-up 'looks odd'. Both belong to the unfavourable prognostic group. Re-inclusion returns the effect to the level of the submitted analysis. The impact of the cut-off still needs separate evaluation; exact HRs and the cut-off meaning/unit are not specified.",
    "critical": "Version control is scientific control: a small line of code can change cohort membership and results. The re-inclusion analysis is informative, but two analysis changes occurred simultaneously. Assess sample filter and cut-off separately with other analysis choices held constant, rather than selecting the strongest effect.",
    "summary": "Preserve all eleven scripts unchanged, diff them and match outputs. The colour scale, layout and sample count of submitted Figure 2 match an older script, but do not establish complete provenance. Compare inputs, parameters, model, environment and numerical results. Set a reproducible entry point, explicit filters/cut-offs, relevant seeds, R/package versions, defined outputs and input/code/config linkage. Sensitive data remain in protected storage; version code/config/documentation. After verification, label/tag the now-reconstructed manuscript state as such rather than fabricating historical commits. Two additional exclusions without technical justification and a cut-off change from 10 to 15 occurred simultaneously; assess them separately using the same source data and otherwise constant model. Exact HRs and cut-off units are unknown. Re-inclusion returns the effect to the submitted level. Do not select unjustified or outcome-driven exclusions as a new primary analysis. Report scientifically justified sensitivity analyses or corrections separately, with transparent reasons. Use separate traceable reviewer-revision commits from the marked reconstructed state."
  }
};
const projection=window.MolPathPresentationA6;
projection.register(ID,(c,d,l)=>{
 const t=copy[l]||copy.en;
 if(c){
  if(c.research_intro)c.research_intro.Ausgangslage=t.initial;
  c.optimal_summary=t.summary;
  if(c.expected_output)c.expected_output["Empfohlener Projektpfad"]=(l==="de"?"Versionen diffen → eingereichten Zustand rekonstruieren → Workflow erstellen → Parameter/Inputs explizit machen → Versionskontrolle/Tagging → reproduzieren → Änderungen getrennt prüfen.":"Diff versions → reconstruct submitted state → establish workflow → specify parameters/inputs → version/tag → reproduce → assess changes separately.");
  const latest=c.hypothesis_options?.find(x=>x.id==='latest_file');if(latest)latest.feedback=t.latestFb;
  for(const [id,key] of [['rerun','rerun'],['sensitivity','sensitivity']]){const a=c.analysis_options?.find(x=>x.id===id);if(a)a.label=t[key]}
 }
 if(!d)return;
 d.opening_scene=t.opening;d.case_briefing=t.brief;
 if(d.pre_results?.[0])d.pre_results[0].content=t.match;
 if(d.twist){d.twist.content=t.twist;d.twist.why_critical=t.critical}
 const g=d.reasoning_gate_upgrade?.find(x=>x.id==='new_effect');if(g){g.prompt=t.gate;g.rationale=t.gateFb}
 if(d.instructor_notes)d.instructor_notes.model_answer=t.summary;
});
projection.refresh(ID);
const prevTwist=v17TwistBlock;
v17TwistBlock=function(){if(active()&&!(state.finalized||state.research?.finalized)&&state.step!=='feedback')return '<div class="v18-twist-placeholder">'+esc(tr('Der Exklusionsaudit und Revisionsworkflow folgen nach der Analyseentscheidung.','The exclusion audit and revision workflow follow the analysis decision.'))+'</div>';if(active()&&state.step==='feedback'&&!(state.finalized||state.research?.finalized||isInstructor()))return '';return prevTwist.apply(this,arguments)};
function asset(keys,heading){
 return '<aside class="labpre-a616-evidence respm2-a616-evidence"><h4>'+esc(heading)+'</h4><div class="labpre-a616-grid">'+keys.map(key=>{const [a,b]=assets[key],title=esc(tr(a,b)),src=DIR+key+'.webp';return '<figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="1600" height="970" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure>'}).join('')+'</div></aside>';
}
const prior=renderContent;
renderContent=function(){
 let html=prior.apply(this,arguments);
 if(!active()||typeof html!=='string')return html;
 const step=state.step,final=state.finalized||state.research?.finalized;
 let extra='';
 if(step==='project_idea')extra=asset(['01_review','02_explorer'],tr('Revision und Versionsbestand','Revision and version inventory'));
 else if(step==='context')extra=asset(['03_figure','04_diff'],tr('Output-Matching und Code-Diff','Output matching and code diff'));
 else if(step==='design'&&(!isAssessment()||final))extra=asset(['05_release'],tr('Release-Manifest im Entwurf','Draft release manifest'));
 else if(step==='feedback'&&(final||isInstructor()))extra=asset(isAssessment()?['05_release','06_exclusions','07_gitflow']:['06_exclusions','07_gitflow'],tr('Exklusionsaudit und Revisionsworkflow','Exclusion audit and revision workflow'));
 if(!extra)return html;
 const end=html.lastIndexOf('</section>');return end<0?html+extra:html.slice(0,end)+extra+html.slice(end);
};
})();

