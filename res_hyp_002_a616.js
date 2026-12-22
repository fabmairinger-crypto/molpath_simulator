/* A6.16 dot25: RES_HYP_002 presentation only. */
(function(){
'use strict';
const ID='RES_HYP_002_v1_3',DIR='assets/res_hyp_002/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===ID;
const locale=()=>{const l=document.body?.getAttribute('data-molpath-lang')||localStorage.getItem('molpath_lang')||'de';return window.MolPathLanguageRegistry?.normalize?.(l)||l};
const de=()=>locale()==='de',tr=(a,b)=>de()?a:b;
const assets={'01_pilot':['Explorative Pilotserie · synthetische CRC-IHC','Exploratory pilot · synthetic CRC IHC'],'02_kohorte':['Kohorte · 96 Fälle, 88 mit vollständig dokumentiertem DFS','Cohort · 96 cases, 88 with complete DFS documentation'],'03_kompartiment':['IHC · illustrative Kompartimentmarkierung','IHC · illustrative compartment annotation'],'04_scoring':['Scoring- und Assay-QC-Bogen · Entwurf','Scoring and assay QC sheet · draft'],'05_analyseplan':['Statistischer Analyseplan · Entwurf','Statistical analysis plan · draft'],'06_cutoff':['Explorativer Cutoff-Scan · Bootstrap-Spannweite','Exploratory cutoff scan · bootstrap range'],'07_validierung':['Entwicklungs- und Validierungsplan · Entwurf','Development and validation plan · draft']};
const copy={
 de:{
 cutoff:'30 % als explorativ und datengetrieben kennzeichnen; die Messgröße, auf die sich der Pilotwert bezieht, klären. Kontinuierlichen Score primär untersuchen und eine klinisch begründete Schwelle nur in getrenntem Entwicklungs-/Validierungsprozess bestätigen.',
 cutoffRationale:'Der Pilot hat Hypothese und Cutoff beeinflusst. Seine Überlappung mit der Hauptkohorte prüfen und transparent darstellen; er ist keine unabhängige Bestätigung. Eine Schwelle ohne reproduzierbare Messdefinition ist nicht übertragbar.',
 eligibility:'Ein-/Ausschlusskriterien und klinische Kovariaten vorab definieren; Überlappung mit den 12 Pilotfällen prüfen und transparent machen.',
 endpoint:'DFS als primären Endpunkt mit Zeitnullpunkt, Ereignisdefinition und Zensierungsregeln festlegen; unvollständige DFS-Dokumentation sachgerecht prüfen, weitere Endpunkte explorativ kennzeichnen.',
 summary:'Prognostische, nicht prädiktive oder kausale Biomarkerfrage bei definierten resezierten Stadium-II/III-CRC. Vor der Hauptanalyse kompartimentspezifischen Score und Reproduzierbarkeit festlegen; z. B. DAB-positive auswertbare Stromafläche / gesamte auswertbare Stromafläche, mit vorab definierten Schwellen und Ausschlussregeln (Entwurf, nicht validiert). Die 12 Pilotfälle haben Hypothese und 30-%-Cutoff beeinflusst; Überlappung zur 96er-Kohorte klären und nicht als unabhängige Validierung behandeln. 88 Fälle mit vollständiger DFS-Dokumentation; die übrigen acht nicht ohne Prüfung als rezidivfrei oder automatisch ausgeschlossen werten. DFS-Zeitnullpunkt, Ereignisse und Zensierung am letzten belegten ereignisfreien Zeitpunkt vorab definieren, fehlende Daten und Zahl der Ereignisse berücksichtigen. Marker primär kontinuierlich mit Effektgröße und Konfidenzintervall, klinischen Kovariaten und angemessener Modellkomplexität analysieren, Linearität und PH-Annahme prüfen. Ein datengetriebener Cutoff ist explorativ; falls klinisch begründet, Entwicklung/Validierung trennen und Regel unabhängig bestätigen. Experten-SOP, QC und verblindete Doppelbewertung planen. Transparenz über alle Spezifikationen; keine klinische Brauchbarkeit oder Therapieinteraktion allein aus prognostischer Assoziation ableiten.'},
 en:{
 cutoff:'Label 30% as exploratory and data-driven and clarify the measured quantity to which the pilot value refers. Analyse the continuous score primarily and confirm a clinically justified threshold only through separated development and validation.',
 cutoffRationale:'The pilot informed the hypothesis and cutoff. Assess and disclose overlap with the main cohort; it is not independent validation. A threshold without a reproducible measurement definition cannot be transferred.',
 eligibility:'Prespecify eligibility and clinical covariates; assess and disclose overlap with the 12 pilot cases.',
 endpoint:'Specify DFS as primary outcome, including time origin, events and censoring rules. Assess incomplete DFS documentation appropriately; label other endpoints exploratory.',
 summary:'A prognostic, not predictive or causal, biomarker question in defined resected stage II/III CRC. Specify a compartment-specific reproducible score before the main analysis, e.g. DAB-positive evaluable stromal area divided by total evaluable stromal area, with prespecified thresholds and exclusions (a draft, not validated). The 12 pilot cases informed the hypothesis and 30% cutoff; clarify overlap with the 96-case cohort and do not treat them as independent validation. 88 have complete DFS documentation; assess the other eight rather than automatically calling them recurrence-free or excluding them. Define the DFS time origin, events and censoring at the last documented event-free observation, account for missing data and number of events. Analyse the score primarily continuously with effect size and confidence interval, prespecified clinical covariates and appropriate model complexity; assess linearity and PH assumptions. A data-driven cutoff is exploratory; if clinically justified, separate development and validation and confirm the locked rule independently. Plan assay SOP, QC and blinded duplicate scoring. Report all specifications transparently; prognostic association alone is not clinical utility or a therapy interaction.'}
};
const projection=window.MolPathPresentationA6;
projection.register(ID,(c,d,l)=>{
 const t=copy[l]||copy.en;
 if(c){
  c.optimal_summary=t.summary;
  for(const [id,key] of [['eligibility','eligibility'],['primary_endpoint','endpoint']]){const a=c.design_options?.find(x=>x.id===id);if(a)a.label=t[key]}
 }
 if(!d)return;
 const q=d.reasoning_gate_upgrade?.find(x=>x.id==='cutoff');if(q){const a=q.options?.find(x=>x.id==='exploratory_validate');if(a)a.label=t.cutoff;q.rationale=t.cutoffRationale}
 if(d.instructor_notes)d.instructor_notes.model_answer=t.summary;
});
projection.refresh(ID);
const prevTwist=v17TwistBlock;
v17TwistBlock=function(){if(active()&&!(state.finalized||state.research?.finalized)&&state.step!=='feedback')return '<div class="v18-twist-placeholder">'+esc(tr('Explorativer Cutoff-Scan und Resampling-Ergebnis folgen nach der Analyseentscheidung.','Exploratory cutoff scan and resampling results follow the analysis decision.'))+'</div>';if(active()&&state.step==='feedback'&&!(state.finalized||state.research?.finalized||isInstructor()))return '';return prevTwist.apply(this,arguments)};
function asset(keys,heading){
 return '<aside class="labpre-a616-evidence reshyp2-a616-evidence"><h4>'+esc(heading)+'</h4><div class="labpre-a616-grid">'+keys.map(key=>{const [a,b]=assets[key],title=esc(tr(a,b)),src=DIR+key+'.webp';return '<figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="1600" height="970" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure>'}).join('')+'</div></aside>';
}
const prior=renderContent;
renderContent=function(){
 let html=prior.apply(this,arguments);
 if(!active()||typeof html!=='string')return html;
 const step=state.step,final=state.finalized||state.research?.finalized;
 let extra='';
 if(step==='project_idea')extra=asset(['01_pilot'],tr('Projektmeeting · explorative IHC-Beobachtung','Project meeting · exploratory IHC observation'));
 else if(step==='context')extra=asset(['02_kohorte'],tr('Kohorte und Datenverfügbarkeit','Cohort and data availability'));
 else if(step==='design')extra=asset(['03_kompartiment'],tr('Kompartiment als mögliche Messdefinition','Compartment as a possible measurement definition'));
 else if(step==='methods'&&(!isAssessment()||final))extra=asset(['04_scoring'],tr('Scoring- und QC-Entwurf','Scoring and QC draft'));
 else if(step==='analysis'&&(!isAssessment()||final))extra=asset(['05_analyseplan'],tr('Entwurf des Analyseplans','Draft analysis plan'));
 else if(step==='feedback'&&(final||isInstructor()))extra=asset(isAssessment()?['04_scoring','05_analyseplan','06_cutoff','07_validierung']:['06_cutoff','07_validierung'],tr('Explorative Stabilitätsprüfung und Validierungsentwurf','Exploratory stability assessment and validation draft'));
 if(!extra)return html;
 const end=html.lastIndexOf('</section>');return end<0?html+extra:html.slice(0,end)+extra+html.slice(end);
};
})();
