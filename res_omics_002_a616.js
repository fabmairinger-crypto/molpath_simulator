/* A6.16 dot26: RES_OMICS_002 presentation only. */
(function(){
'use strict';
const ID='RES_OMICS_002_v1_3',DIR='assets/res_omics_002/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===ID;
const locale=()=>{const l=document.body?.getAttribute('data-molpath-lang')||localStorage.getItem('molpath_lang')||'de';return window.MolPathLanguageRegistry?.normalize?.(l)||l};
const de=()=>locale()==='de',tr=(a,b)=>de()?a:b;
const assets={'01_deg':['Bulk-RNA-Seq · DEG-Auszug','Bulk RNA-seq · DEG excerpt'],'02_kohorte_he':['HGSOC-H&E · Gewebekomposition und Kohorte','HGSOC H&E · tissue composition and cohort'],'03_pathways':['ECM-/CAF- und TGFβ-naher Pathway-Kontext','ECM/CAF and TGFβ-related pathway context'],'04_validierungsplan':['Zielgerichteter Validierungsplan · Entwurf','Targeted validation plan · draft'],'05_analyseplan':['Analyseplan · Gewebekomposition und Sensitivität','Analysis plan · tissue composition and sensitivity'],'06_fap_ihc':['FAP-IHC · stromales vs. epitheliales Kompartiment','FAP IHC · stromal vs epithelial compartment'],'07_replikation':['Externe Replikation · qualitativer Ergebnis-Auszug','External replication · qualitative result excerpt']};
const copy={
 de:{
 purity:'Unadjustierte und für Tumor-Purity/Stromaanteil adjustierte Assoziationen getrennt prüfen; möglichst unabhängige histologische Tumorzellularität/Gewebekomposition erfassen und zirkuläre RNA-Scores vermeiden.',
 purityFeedback:'Purity kann einen kompositionsbedingten Effekt erklären, aber das Stroma kann selbst zur interessierenden Biologie gehören. Adjustierung ist eine Sensitivitätsanalyse, kein automatischer Kausalitätsnachweis.',
 fap:'FAP-IHC mit getrenntem stromalem und epithelialem Scoring, Morphologie und ggf. orthogonaler Co-Markierung zur Zellidentität.',
 fapFeedback:'Die IHC lokalisiert das Signal im Kompartiment. FAP allein belegt nicht zweifelsfrei die genaue Zellidentität oder den Aktivierungszustand.',
 clinical:'Platinresistenz und platinfreies Intervall vorab definieren; Behandlungslinie, Vorbehandlung und Probenzeitpunkt berücksichtigen.',
 replication:'Replikation in unabhängigen Daten als eigener Evidenzschritt, mit vorab fixierten Genen, Score, Vorverarbeitung und Auswertung; keine Nachoptimierung am Validierungsset.',
 twist:'Die IHC zeigt praktisch keine überzeugende epitheliale FAP-Immunreaktivität. Das ausgeprägte Signal liegt in morphologisch fibroblastenartigen stromalen Arealen; die genaue Zellidentität und der Aktivierungszustand erfordern bei Bedarf zusätzliche Marker. In der externen Bulk-RNA-Kohorte repliziert ein kleiner CAF/ECM-Programmscore stabiler als FAP allein. Konkrete Score-Spezifikation und Kennwerte sind im Fall nicht angegeben; vor einem unabhängigen Test muss die Regel fixiert sein.',
 summary:'FAP (log2FC 2,4, FDR <0,01) in Bulk-RNA-Seq von 16 platinresistenten und 16 platinsensitiven HGSOC-Rezidiven ist ein Assoziationssignal, kein Nachweis eines Tumorzelltreibers. ECM-/CAF- und TGFβ-nahe Programme sowie Histologie gemeinsam bewerten. Eine unabhängige histologische Tumorzellularitäts-/Stromaschätzung sowie geeignete RNA-Schätzer prüfen; unadjustierte und für Purity/Stroma adjustierte Modelle getrennt interpretieren, Stroma kann Teil der interessierenden Biologie sein. Zirkuläre Adjustierung mit dem gleichen Genprogramm vermeiden. Platinresistenz, platinfreies Intervall, Behandlungslinie und Probenzeitpunkt definieren, bei n=32 nicht übermodellieren. FAP-IHC stromal versus epithelial mit Morphologie und ggf. Co-Markierung auswerten. Fokussiertes technisches Expressionspanel und externen vorab fixierten Programmscore prüfen; externe Bulk-Replikation zeigt keine Zellquelle und keine Kausalität. Erst bei konvergierender Evidenz gezielte räumliche oder funktionelle CAF–Tumor-Modelle einsetzen; keine klinische Target-Indikation aus Einzelgen, Enrichment oder IHC ableiten.'},
 en:{
 purity:'Assess unadjusted and tumour-purity/stromal-adjusted associations separately; preferably obtain independent histological tumour cellularity/tissue composition and avoid circular RNA-derived scores.',
 purityFeedback:'Purity may account for compositional differences, but stroma may itself be part of the biology of interest. Adjustment is a sensitivity analysis, not automatic causal evidence.',
 fap:'FAP IHC with separate stromal and epithelial scoring, morphology, and orthogonal co-labelling if required for cellular identity.',
 fapFeedback:'IHC localises the signal to a compartment. FAP alone does not establish exact cell identity or activation state.',
 clinical:'Define platinum resistance and platinum-free interval in advance; account for treatment line, prior therapy and sampling time.',
 replication:'Replicate in independent data as a distinct evidence step, with genes, score, preprocessing and analysis locked before testing; do not re-optimise on the validation dataset.',
 twist:'IHC shows virtually no convincing epithelial FAP immunoreactivity. The strong signal occurs in morphologically fibroblast-like stromal areas; precise cell identity and activation state may require additional markers. In the external bulk RNA cohort, a small CAF/ECM programme score replicates more stably than FAP alone. Specific score definitions and metrics are not reported in this case; the rule must be locked before an independent test.',
 summary:'FAP (log2FC 2.4, FDR <0.01) in bulk RNA-seq of 16 platinum-resistant and 16 platinum-sensitive HGSOC recurrences is an association, not proof of a tumour-cell driver. Consider ECM/CAF and TGFβ-related programmes together with histology. Assess independent histological estimates of tumour cellularity/stroma and appropriate RNA estimators; interpret unadjusted and purity/stroma-adjusted models separately, as stroma may itself reflect the biology of interest. Avoid circular adjustment with the same gene programme. Define platinum resistance, platinum-free interval, treatment line and sampling time; avoid overfitting with n=32. Evaluate stromal versus epithelial FAP IHC with morphology and co-labelling when needed. Plan targeted technical expression validation and an external pre-locked programme score; external bulk replication does not identify cell source or prove causality. Pursue focused spatial or functional CAF–tumour studies after convergent evidence; do not infer a clinical target indication from a single gene, enrichment or IHC.'}
};
const projection=window.MolPathPresentationA6;
projection.register(ID,(c,d,l)=>{
 const t=copy[l]||copy.en;
 if(c){
  c.optimal_summary=t.summary;
  for(const [list,id,key,fb] of [['design_options','purity_adjust','purity','purityFeedback'],['design_options','clinical_definition','clinical',null],['method_options','fap_ihc','fap','fapFeedback'],['analysis_options','purity_model','purity','purityFeedback'],['analysis_options','replication','replication',null]]){
   const a=c[list]?.find(x=>x.id===id);if(a){a.label=t[key];if(fb)a.feedback=t[fb]}
  }
 }
 if(!d)return;
 if(d.twist){d.twist.content=t.twist}
 if(d.instructor_notes)d.instructor_notes.model_answer=t.summary;
});
projection.refresh(ID);
const prevTwist=v17TwistBlock;
v17TwistBlock=function(){if(active()&&!(state.finalized||state.research?.finalized)&&state.step!=='feedback')return '<div class="v18-twist-placeholder">'+esc(tr('Kompartiment-IHC und externe Replikation folgen nach der Analyseentscheidung.','Compartment IHC and external replication follow the analysis decision.'))+'</div>';if(active()&&state.step==='feedback'&&!(state.finalized||state.research?.finalized||isInstructor()))return '';return prevTwist.apply(this,arguments)};
function asset(keys,heading){
 return '<aside class="labpre-a616-evidence resomics2-a616-evidence"><h4>'+esc(heading)+'</h4><div class="labpre-a616-grid">'+keys.map(key=>{const [a,b]=assets[key],title=esc(tr(a,b)),src=DIR+key+'.webp';return '<figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="1600" height="970" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure>'}).join('')+'</div></aside>';
}
const prior=renderContent;
renderContent=function(){
 let html=prior.apply(this,arguments);
 if(!active()||typeof html!=='string')return html;
 const step=state.step,final=state.finalized||state.research?.finalized;
 let extra='';
 if(step==='project_idea')extra=asset(['01_deg'],tr('Bulk-RNA-Seq · Top-DEG','Bulk RNA-seq · top DEG'));
 else if(step==='context')extra=asset(['02_kohorte_he'],tr('Kohorte und Gewebekomposition','Cohort and tissue composition'));
 else if(step==='design')extra=asset(['03_pathways'],tr('Pathway-Kontext','Pathway context'));
 else if(step==='methods'&&(!isAssessment()||final))extra=asset(['04_validierungsplan'],tr('Entwurf der Validierungsschritte','Draft validation steps'));
 else if(step==='analysis'&&(!isAssessment()||final))extra=asset(['05_analyseplan'],tr('Entwurf des Analyseplans','Draft analysis plan'));
 else if(step==='feedback'&&(final||isInstructor()))extra=asset(isAssessment()?['04_validierungsplan','05_analyseplan','06_fap_ihc','07_replikation']:['06_fap_ihc','07_replikation'],tr('Kompartimentbefund und unabhängige Replikation','Compartment finding and external replication'));
 if(!extra)return html;
 const end=html.lastIndexOf('</section>');return end<0?html+extra:html.slice(0,end)+extra+html.slice(end);
};
})();
