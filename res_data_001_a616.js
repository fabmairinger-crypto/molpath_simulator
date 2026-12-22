/* A6.16 dot34: RES_DATA_001 presentation only. */
(function(){
'use strict';
const ID='RES_DATA_001_v1_3',DIR='assets/res_data_001/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===ID;
const locale=()=>{const l=document.body?.getAttribute('data-molpath-lang')||localStorage.getItem('molpath_lang')||'de';return window.MolPathLanguageRegistry?.normalize?.(l)||l};
const de=()=>locale()==='de',tr=(a,b)=>de()?a:b;
const assets={"01_manuscript":["Manuskript · ursprüngliche Data Availability","Manuscript · original data availability"],"02_consent":["Einwilligung · Weitergabegrenzen","Consent · sharing limits"],"03_inventory":["Dateninventar","Data inventory"],"04_table":["Pseudonymisierte Beispieltabelle","Pseudonymised illustrative table"],"05_access":["Data Access Request · Entwurf","Data access request · draft"],"06_risk":["Disclosure-Risk-Review","Disclosure risk review"],"07_revised":["Überarbeitete Data Availability","Revised data availability"]};
const copy={
  "de": {
    "tier": "Offen geteilt werden Code, Methoden und geeignete, risikogeprüfte Aggregate/Metadaten. Individual-level Genom- und klinische Daten nur in einem kontrollierten Zugangsmodell, soweit Rechtsgrundlage, Consent-/Ethikrahmen, Empfängerkreis und Nutzungszweck dies erlauben.",
    "tierFb": "Optimal: FAIR bedeutet geregelte Nachnutzbarkeit. Controlled Access ist eine Schutzmaßnahme, keine eigenständige Erlaubnis zur Weitergabe.",
    "repo": "Für individual-level Genom-/Klinikdaten kontrollierten Zugang mit Antrag und Zweckbindung nutzen, soweit Rechtsgrundlage, Consent-/Ethikrahmen, Empfängerkreis und Zweck dies zulassen; andernfalls zurückhalten.",
    "aggregate": "Geeignete aggregierte Ergebnisse bzw. synthetische Beispieldaten erst nach Prüfung des Offenlegungsrisikos offen teilen.",
    "risk": "Reidentifikationsrisiko für seltene Merkmalskombinationen sowie kleine Zellen in Aggregaten und Metadaten betrachten; nicht nur direkte Identifikatoren prüfen.",
    "riskFb": "Richtig: Bei seltenen Kohorten können auch kleine aggregierte Zellen, z. B. n=1, oder Metadaten Rückschlüsse ermöglichen.",
    "reconsent": "Wenn breiteres Sharing wissenschaftlich wesentlich ist, erforderliche neue Einwilligung bzw. zulässige formale Rechts-/Governance-Klärung vor Freigabe prüfen, statt den bisherigen Rahmen zu überdehnen.",
    "twist": "Beim Risiko-Review fällt auf, dass eine einzelne Person (n=1) durch die Kombination aus Altersspanne, sehr seltener Lokalisation, Therapieabfolge und einzigartiger Genomkonstellation in Verbindung mit öffentlich bekannten Fallberichten mit hoher Wahrscheinlichkeit wiedererkannt werden könnte. Die direkte Namensspalte war längst entfernt. Kleine aggregierte Zellen oder zu granulare Metadaten können ebenfalls Offenlegungsrisiken bergen. Konkrete Merkmalswerte werden nicht dargestellt.",
    "summary": "Artefakte nach Sensitivität und zulässigem Nutzungsrahmen klassifizieren. Code, Workflow, Container/Softwareversionen, Datenwörterbuch und geeignete Aggregate/Metadaten nach Offenlegungsrisikoprüfung offen bereitstellen. Auch scheinbar harmlose Aggregate können bei kleinen Kohorten Rückschlüsse ermöglichen; insbesondere n=1 und verknüpfbare Merkmalskombinationen prüfen. Individual-level WGS/RNA und klinische Daten nur kontrolliert bereitstellen, soweit dokumentierte Rechtsgrundlage, Consent-/Ethikrahmen, zulässige Empfänger und Forschungsvorhaben dies erlauben. Controlled Access schafft keine neue Rechtsgrundlage. Zugangsprüfung, Nutzungsbedingungen, Datenminimierung, Provenienz und Versionen dokumentieren. Unzulässige oder nicht sicher teilbare Inhalte zurückhalten. Für eine breitere Nutzung zuerst erforderliche neue Einwilligung bzw. zulässige formale Rechts-/Governance-Klärung einholen. Die Data-Availability-Erklärung entsprechend ändern; keinen bereits genehmigten Zugang suggerieren.",
    "result": "Code/Workflow und risikogeprüfte Aggregate/Metadaten sind offen; Individualdaten werden nur unter zulässigen Rechts-, Consent- und Ethikbedingungen kontrolliert bereitgestellt. Risikoreiche Details werden minimiert oder zurückgehalten.",
    "incomplete": "Auch Code und risikoarme Metadaten liegen hinter unnötigen Hürden; kontrollierter Zugang allein belegt keine zulässige oder sichere Weitergabe."
  },
  "en": {
    "tier": "Share code, methods and suitable disclosure-reviewed aggregate data/metadata openly. Share individual-level genomic and clinical data only through controlled access if the legal basis, consent/ethics framework, eligible recipients and intended purpose allow it.",
    "tierFb": "Optimal: FAIR means governed reuse. Controlled access is a safeguard, not an independent authorization to disclose.",
    "repo": "Use controlled access with application and purpose limitation for individual-level genomic/clinical data if permitted by the legal basis, consent/ethics framework, recipients and purpose; otherwise withhold.",
    "aggregate": "Share suitable aggregate findings or synthetic examples openly only after disclosure risk assessment.",
    "risk": "Assess re-identification risk across rare combinations, small cells in aggregated data and metadata, not just direct identifiers.",
    "riskFb": "Correct: small aggregate cells, e.g. n=1, or metadata can still enable inference in rare cohorts.",
    "reconsent": "If broader sharing is scientifically essential, assess the need for renewed consent or permissible formal legal/governance clarification before release rather than exceeding the existing scope.",
    "twist": "The risk review finds that one person (n=1) could likely be recognized by combining age range, very rare localisation, treatment sequence and a unique genomic profile with publicly known case reports, although names were removed. Small aggregate cells or highly granular metadata also carry disclosure risk. Specific attribute values are not shown.",
    "summary": "Classify artefacts by sensitivity and permitted use. Release code, workflow, container/software versions, data dictionary and suitable aggregated results/metadata after disclosure risk review. Even aggregate data can enable inference in small cohorts; assess n=1 cells and linkable combinations. Provide individual-level WGS/RNA and clinical data under controlled access only where documented legal basis, consent/ethics, eligible recipients and research purpose allow it. Controlled access does not create authorization. Document access decisions, data-use conditions, minimisation, provenance and versions. Withhold data that cannot safely or lawfully be shared. For broader use obtain required renewed consent or permissible formal legal/governance clarification before release. Revise the data availability statement without implying that access has already been approved.",
    "result": "Code/workflow and disclosure-reviewed aggregates/metadata are open; individual-level data are only made available under controlled access subject to applicable legal, consent and ethical requirements. Risky details are minimized or withheld.",
    "incomplete": "Even code and low-risk metadata are behind unnecessary barriers; controlled access alone does not establish lawful or safe sharing."
  }
};
const projection=window.MolPathPresentationA6;
projection.register(ID,(c,d,l)=>{
 const t=copy[l]||copy.en;
 if(c){
  c.optimal_summary=t.summary;
  for(const [list,id,key,fb] of [['hypothesis_options','tiered_sharing','tier','tierFb'],['method_options','controlled_repo','repo',null],['method_options','aggregate','aggregate',null],['analysis_options','risk_review','risk','riskFb'],['analysis_options','reconsent','reconsent',null]]){
   const a=c[list]?.find(x=>x.id===id);if(a){a.label=t[key];if(fb)a.feedback=t[fb]}
  }
 }
 if(!d)return;
 if(d.twist)d.twist.content=t.twist;
 if(d.instructor_notes)d.instructor_notes.model_answer=t.summary;
 const good=d.result_packages?.find(x=>x.id==='optimal');if(good)good.result=t.result;
 const incomplete=d.result_packages?.find(x=>x.id==='incomplete');if(incomplete)incomplete.feedback=t.incomplete;
});
projection.refresh(ID);
const prevTwist=v17TwistBlock;
v17TwistBlock=function(){if(active()&&!(state.finalized||state.research?.finalized)&&state.step!=='feedback')return '<div class="v18-twist-placeholder">'+esc(tr('Der interne Disclosure-Risk-Review folgt nach der Analyseentscheidung.','The internal disclosure risk review follows the analysis decision.'))+'</div>';if(active()&&state.step==='feedback'&&!(state.finalized||state.research?.finalized||isInstructor()))return '';return prevTwist.apply(this,arguments)};
function asset(keys,heading){
 return '<aside class="labpre-a616-evidence resdata1-a616-evidence"><h4>'+esc(heading)+'</h4><div class="labpre-a616-grid">'+keys.map(key=>{const [a,b]=assets[key],title=esc(tr(a,b)),src=DIR+key+'.webp';return '<figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="1600" height="970" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure>'}).join('')+'</div></aside>';
}
const prior=renderContent;
renderContent=function(){
 let html=prior.apply(this,arguments);
 if(!active()||typeof html!=='string')return html;
 const step=state.step,final=state.finalized||state.research?.finalized;
 let extra='';
 if(step==='project_idea')extra=asset(['01_manuscript'],tr('Manuskriptentwurf','Draft manuscript'));
 else if(step==='context')extra=asset(['02_consent','03_inventory','04_table'],tr('Consent, Dateninventar und Tabellenstruktur','Consent, data inventory and table structure'));
 else if(step==='methods'&&(!isAssessment()||final))extra=asset(['05_access'],tr('Kontrollierter Zugang – Antragsentwurf','Controlled access – draft request'));
 else if(step==='feedback'&&(final||isInstructor()))extra=asset(isAssessment()?['05_access','06_risk','07_revised']:['06_risk','07_revised'],tr('Risiko-Review und revidierte Data Availability','Risk review and revised data availability'));
 if(!extra)return html;
 const end=html.lastIndexOf('</section>');return end<0?html+extra:html.slice(0,end)+extra+html.slice(end);
};
})();

