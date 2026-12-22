/* A6.16 dot30: RES_MOD_002 presentation only. */
(function(){
'use strict';
const ID='RES_MOD_002_v1_3',DIR='assets/res_mod_002/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===ID;
const locale=()=>{const l=document.body?.getAttribute('data-molpath-lang')||localStorage.getItem('molpath_lang')||'de';return window.MolPathLanguageRegistry?.normalize?.(l)||l};
const de=()=>locale()==='de',tr=(a,b)=>de()?a:b;
const assets={"01_projektantrag":["Projektantrag · akuter PoC","Project proposal · acute PoC"],"02_qpcr_pilot":["qPCR · Pilot-Knockdown","qPCR · pilot knockdown"],"03_pdo_ressourcen":["PDO-Aufbau · Ressourcen","PDO setup · resources"],"04_versuchsplan":["Knockdown-/Rescue-Versuchsplan","Knockdown/rescue assay plan"],"05_stop_go":["Stop-/Go-Protokoll","Stop/go protocol"],"06_blot":["pERK/Rescue · Blot-Schema","pERK/rescue · blot schematic"],"07_pdo_plan":["PDO-Folgeprojekt · Entwurf","Follow-up PDO project · draft"]};
const copy={
  "de": {
    "controls": "Nicht-targetende Scramble-Kontrolle, ggf. Mock-/unbehandelte Kontrolle, unabhängige Knockdown-Reagenzien und kontrollierten Rescue vorsehen.",
    "qc": "Knockdown-Effizienz auf RNA- und Proteinebene zum relevanten Zeitpunkt dokumentieren.",
    "qcFb": "Mehr als 70 % RNA-Reduktion im Pilot belegt nicht automatisch ausreichende Proteinreduktion nach 24 Stunden.",
    "signaling": "pERK in Relation zu totalem ERK, geeigneter Loading-Kontrolle und definiertem sekundären Transkriptionsmarker nach 24 h erfassen.",
    "signalingFb": "Ein zeitnaher Signalreadout passt zur Fragestellung; linearen Messbereich und vergleichbare Bedingungen sichern.",
    "primary": "pERK/total ERK mit geeigneter Loading-QC als primären mechanistischen Readout vorab festlegen.",
    "negative": "Ein sauber negatives PoC bei valider Intervention und Messung akzeptieren; bei QC-Ausfall technisch nachprüfen.",
    "pdo": "PDO als zweite Evidenzstufe für 3D-/Heterogenitäts- oder patientennahe Response-Fragen einsetzen; Governance und Materialfluss vor Frischgewebenutzung klären.",
    "pdoFb": "Etablierung, Matrix, Passage, Tumoridentität und begrenzte Abbildung des Mikromilieus berücksichtigen.",
    "twist": "Der Knockdown senkt pERK reproduzierbar in zwei passenden 2D-Modellen; ein Rescue stellt das Signal wieder her. Das stützt die Gen-Q-Abhängigkeit, beweist jedoch keine direkte molekulare Interaktion mit MAPK. Jetzt lautet die neue Frage: Bleibt die Abhängigkeit in 3D und über heterogene Patiententumoren bestehen? PDO-Ergebnisse liegen noch nicht vor.",
    "result": "Ein sauberer 2D-PoC stützt die Gen-Q-abhängige Signalantwort; PDOs werden anschließend gezielt zur Prüfung der Robustheit in 3D und patientennaher Heterogenität eingesetzt.",
    "summary": "Für die enge akute Gen-Q→MAPK-Frage zunächst die charakterisierte 2D-Zelllinie nutzen. Die >70 % RNA-Reduktion aus Pilottransfektionen belegt noch nicht ausreichenden Gen-Q-Proteinverlust nach 24 h. Knockdown-QC auf RNA-/Proteinebene, nicht-targetende Negativkontrolle, ggf. Mock-/unbehandelte Kontrolle, unabhängige Knockdown-Reagenzien und kontrollierten Rescue einplanen. Primär pERK in Relation zu totalem ERK, geeigneter Loading-QC und linearem Messbereich nach 24 h; definierten Downstream-Transkriptionsmarker sekundär erfassen. Biologische Replikate, zweites geeignetes Modell, Effektgröße und Reproduzierbarkeit vorab in Stop-/Go-Regeln einbeziehen. Ein sauber negatives PoC ist wertvoll; QC-Ausfälle sind keine biologisch negativen Ergebnisse. Reproduzierbare pERK-Reduktion in zwei Modellen und Rescue stützen Gen-Q-Abhängigkeit, nicht direkte molekulare Interaktion mit MAPK. PDO-Stufe gezielt für die zusätzliche 3D-/Heterogenitätsfrage planen; vor Frischgewebenutzung Ethik, Einwilligung bzw. zulässige Rechtsgrundlage und Materialfluss klären. Etablierungsselektion, Matrix, Passage, Tumoridentität und begrenzte Mikromilieu-Abbildung berücksichtigen. Keine PDO- oder klinischen Resultate vorwegnehmen."
  },
  "en": {
    "controls": "Use a non-targeting scramble control, mock/untreated controls as needed, independent knockdown reagents and controlled rescue.",
    "qc": "Document RNA and protein knockdown efficiency at the relevant timepoint.",
    "qcFb": "More than 70% RNA reduction in the pilot does not establish adequate protein reduction after 24 hours.",
    "signaling": "Measure pERK relative to total ERK with suitable loading control and a predefined secondary transcript readout at 24 h.",
    "signalingFb": "A timely signalling readout fits the question; ensure a linear assay range and comparable conditions.",
    "primary": "Predefine pERK/total ERK with suitable loading QC as the primary mechanistic readout.",
    "negative": "Accept a well-controlled negative PoC when intervention and readout are valid; troubleshoot failed QC separately.",
    "pdo": "Use PDOs as a second evidence stage for 3D, heterogeneity or patient-near response questions; clarify governance and tissue workflow before fresh tissue use.",
    "pdoFb": "Account for establishment, matrix, passage, tumour identity and limited representation of the microenvironment.",
    "twist": "Knockdown reproducibly reduces pERK in two suitable 2D models; rescue restores the signal. This supports Gen Q dependence but does not establish a direct molecular interaction with MAPK. The next question is whether the dependency persists in 3D and across heterogeneous patient tumours. No PDO results are available yet.",
    "result": "A well-controlled 2D PoC supports Gen Q-dependent signalling; PDOs are then used specifically to test robustness in 3D and patient-near heterogeneity.",
    "summary": "Use the characterised 2D cell line first for the narrow acute Gen Q→MAPK question. The >70% RNA reduction in pilot transfections does not establish adequate Gen Q protein depletion at 24 h. Plan RNA/protein knockdown QC, non-targeting negative controls, mock/untreated controls where appropriate, independent knockdown reagents and controlled rescue. Measure pERK relative to total ERK with suitable loading QC and a linear measurement range at 24 h; measure a predefined downstream transcript as a secondary endpoint. Prespecify stop/go rules that consider biological replicates, a second suitable model, effect size and reproducibility. A valid negative PoC is informative; failed QC is not a biological negative. Reproducible pERK reduction in two models and rescue support Gen Q dependence, not direct molecular interaction with MAPK. Plan PDOs specifically for the additional 3D/heterogeneity question; clarify ethics, consent or applicable lawful basis and tissue workflow before using fresh material. Account for establishment selection, matrix, passage, tumour identity and limited microenvironment representation. Do not anticipate PDO or clinical results."
  }
};
const projection=window.MolPathPresentationA6;
projection.register(ID,(c,d,l)=>{
 const t=copy[l]||copy.en;
 if(c){
  c.optimal_summary=t.summary;
  for(const [list,id,key,fb] of [['design_options','controls','controls',null],['method_options','knockdown_qc','qc','qcFb'],['method_options','signaling','signaling','signalingFb'],['method_options','pdo_later','pdo','pdoFb'],['analysis_options','primary_readout','primary',null],['analysis_options','negative_useful','negative',null]]){
   const a=c[list]?.find(x=>x.id===id);if(a){a.label=t[key];if(fb)a.feedback=t[fb]}
  }
 }
 if(!d)return;
 if(d.twist){d.twist.content=t.twist}
 const optimal=d.result_packages?.find(x=>x.id==='optimal');if(optimal)optimal.result=t.result;
 if(d.instructor_notes)d.instructor_notes.model_answer=t.summary;
});
projection.refresh(ID);
const prevTwist=v17TwistBlock;
v17TwistBlock=function(){if(active()&&!(state.finalized||state.research?.finalized)&&state.step!=='feedback')return '<div class="v18-twist-placeholder">'+esc(tr('pERK-/Rescue-Befund und PDO-Folgeplanung folgen nach der Analyseentscheidung.','pERK/rescue findings and follow-up PDO planning follow the analysis decision.'))+'</div>';if(active()&&state.step==='feedback'&&!(state.finalized||state.research?.finalized||isInstructor()))return '';return prevTwist.apply(this,arguments)};
function asset(keys,heading){
 return '<aside class="labpre-a616-evidence resmod2-a616-evidence"><h4>'+esc(heading)+'</h4><div class="labpre-a616-grid">'+keys.map(key=>{const [a,b]=assets[key],title=esc(tr(a,b)),src=DIR+key+'.webp';return '<figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="1600" height="970" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure>'}).join('')+'</div></aside>';
}
const prior=renderContent;
renderContent=function(){
 let html=prior.apply(this,arguments);
 if(!active()||typeof html!=='string')return html;
 const step=state.step,final=state.finalized||state.research?.finalized;
 let extra='';
 if(step==='project_idea')extra=asset(['01_projektantrag'],tr('Projektantrag','Project proposal'));
 else if(step==='context')extra=asset(['02_qpcr_pilot','03_pdo_ressourcen'],tr('Pilotbefund und Ressourcen','Pilot findings and resources'));
 else if(step==='methods'&&(!isAssessment()||final))extra=asset(['04_versuchsplan'],tr('Entwurf des Versuchsplans','Draft assay plan'));
 else if(step==='analysis'&&(!isAssessment()||final))extra=asset(['05_stop_go'],tr('Entwurf der Stop-/Go-Regel','Draft stop/go rule'));
 else if(step==='feedback'&&(final||isInstructor()))extra=asset(isAssessment()?['04_versuchsplan','05_stop_go','06_blot','07_pdo_plan']:['06_blot','07_pdo_plan'],tr('pERK-/Rescue-Befund und PDO-Folgeplanung','pERK/rescue findings and follow-up PDO plan'));
 if(!extra)return html;
 const end=html.lastIndexOf('</section>');return end<0?html+extra:html.slice(0,end)+extra+html.slice(end);
};
})();

