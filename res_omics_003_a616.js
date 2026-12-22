/* A6.16 dot27: RES_OMICS_003 presentation only. */
(function(){
'use strict';
const ID='RES_OMICS_003_v1_3',DIR='assets/res_omics_003/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===ID;
const locale=()=>{const l=document.body?.getAttribute('data-molpath-lang')||localStorage.getItem('molpath_lang')||'de';return window.MolPathLanguageRegistry?.normalize?.(l)||l};
const de=()=>locale()==='de',tr=(a,b)=>de()?a:b;
const assets={"01_enrichment":["Enrichment-Report · vier Hallmark-Sets","Enrichment report · four hallmark sets"],"02_he_kohorte":["HNSCC-H&E · gepaarte Kohorte","HNSCC H&E · paired cohort"],"03_overlap":["Leading-edge · Gen-Set-Überlappung","Leading edge · gene-set overlap"],"04_panel":["IHC/Multiplex · Panelentwurf","IHC/multiplex · draft panel"],"05_analyseplan":["Analyseplan · räumlicher Endpunkt","Analysis plan · spatial endpoint"],"06_multiplex":["Multiplex-IHC · CAIX/CD8/Tumornester","Multiplex IHC · CAIX/CD8/tumour nests"],"07_synthese":["Ergebnis · evidenzbasierte Synthese","Result · evidence synthesis"]};
const copy={
  "de": {
    "caix": "CAIX-IHC als orthogonaler, indirekter Hypoxie-Surrogatmarker (keine direkte pO₂-Messung).",
    "caixFeedback": "CAIX ist ein hypoxieassoziierter Marker, jedoch kein direkter Nachweis des lokalen Sauerstoffpartialdrucks.",
    "distance": "CD8-IHC/Multiplex: Distanz vom CD8-Zellzentroid zur nächstgelegenen PanCK-definierten Tumornestmaske vorab festlegen (innerhalb = 0); CD8-Dichte pro Fläche separat erfassen.",
    "distanceFeedback": "Richtig: Distanz und Dichte sind verschiedene Endpunkte. Auswertung pro Region und Patient, nicht jede Zelle als unabhängige Stichprobe.",
    "paired": "Gepaarte Modelle für Front vs. Zentrum auf Patientenebene; bei mehreren Arealen die Clusterung innerhalb des Patienten berücksichtigen.",
    "composition": "Stroma-/Immunkomposition als mögliche Erklärung prüfen; adjustierte Modelle als Sensitivitätsanalyse interpretieren, nicht als Kausalitätsnachweis.",
    "twist": "Nach Leading-edge-Analyse und Stromakorrektur verliert der EMT-Gesamtscore deutlich an Stärke. Das spricht für einen kompositionsabhängigen Anteil, schließt einen epithelialen Zustandswechsel aber nicht aus. CAIX bleibt an der invasiven Front erhöht; multiplexe IHC zeigt bei CAIX-hohen Arealen größere CD8-Distanzen zu Tumorzellnestern. Das ist eine räumliche Assoziation, kein direkter pO₂-Nachweis und kein Beweis kausaler Immunevasion.",
    "summary": "Von 28 gepaarten HNSCC-Fällen bestehen 24 Paare die RNA-QC (48 Regionen). HALLMARK_HYPOXIA, HALLMARK_EPITHELIAL_MESENCHYMAL_TRANSITION, HALLMARK_ANGIOGENESIS und HALLMARK_INFLAMMATORY_RESPONSE sind an der Front angereichert; inflammatory response ist nicht gleich Immunevasion. Leading-edge-Overlap und Gewebekomposition prüfen. Eine primäre räumliche CAIX-assoziierte Hypothese vorab definieren; CAIX ist ein indirekter Hypoxie-Surrogatmarker, keine pO₂-Messung. Epitheliale und stromale Marker getrennt beurteilen. CD8-Zellzentroid zur nächstgelegenen PanCK-Tumornestmaske messen (innerhalb = 0); Dichte pro Fläche separat erfassen. Regionale Endpunkte gepaart auf Patientenebene vergleichen, bei mehreren Arealen Clusterung berücksichtigen; keine Zell-Pseudoreplikation. Stromaadjustierung als Sensitivitätsanalyse: ein attenuierter EMT-Score belegt nicht das Fehlen epithelialer EMT. Erhöhtes CAIX und größere CD8-Distanzen stützen die räumliche Assoziation, nicht Kausalität oder funktionell bewiesene Immunevasion. Weitere Hallmarks explorativ behandeln; funktionelle und unabhängige Validierung nachfolgend."
  },
  "en": {
    "caix": "CAIX IHC as an orthogonal, indirect hypoxia surrogate (not a direct pO₂ measurement).",
    "caixFeedback": "CAIX is a hypoxia-associated marker, not a direct measurement of local oxygen tension.",
    "distance": "CD8 IHC/multiplex: predefine distance from the CD8 cell centroid to the nearest PanCK-defined tumour-nest mask (inside = 0); measure CD8 density per area separately.",
    "distanceFeedback": "Correct: distance and density are distinct endpoints. Analyse at region and patient level, not each cell as an independent sample.",
    "paired": "Use paired front-versus-centre models at patient level; account for clustering within patients if multiple areas are sampled.",
    "composition": "Assess stromal/immune composition as a potential explanation; interpret adjusted models as sensitivity analyses, not proof of causality.",
    "twist": "After leading-edge analysis and adjustment for stroma, the overall EMT score is substantially attenuated. This supports a contribution from tissue composition but does not exclude epithelial state changes. CAIX remains elevated at the invasive front; multiplex IHC shows greater CD8 distances from tumour nests in CAIX-high areas. These are spatial associations, not direct pO₂ measurements or proof of causal immune evasion.",
    "summary": "Of 28 paired HNSCC cases, 24 pairs pass RNA QC (48 regions). HALLMARK_HYPOXIA, HALLMARK_EPITHELIAL_MESENCHYMAL_TRANSITION, HALLMARK_ANGIOGENESIS and HALLMARK_INFLAMMATORY_RESPONSE are enriched at the front; inflammatory response is not synonymous with immune evasion. Examine leading-edge overlap and tissue composition. Predefine one primary spatial CAIX-associated hypothesis; CAIX is an indirect hypoxia surrogate, not a pO₂ measurement. Assess epithelial and stromal markers separately. Measure CD8 centroid distance to the nearest PanCK tumour-nest mask (inside = 0), and density per area separately. Compare regional endpoints with paired patient-level models and account for clustering of multiple areas; avoid cellular pseudoreplication. Stromal adjustment is a sensitivity analysis: an attenuated EMT score does not establish absence of epithelial EMT. Higher CAIX and greater CD8 distances support a spatial association, not causality or functionally established immune evasion. Treat remaining hallmarks as exploratory; pursue independent and functional validation."
  }
};
const projection=window.MolPathPresentationA6;
projection.register(ID,(c,d,l)=>{
 const t=copy[l]||copy.en;
 if(c){
  c.optimal_summary=t.summary;
  for(const [list,id,key,fb] of [['design_options','spatial_endpoint','distance','distanceFeedback'],['method_options','caix_ihc','caix','caixFeedback'],['method_options','cd8_spatial','distance','distanceFeedback'],['analysis_options','paired_model','paired',null],['analysis_options','cell_composition','composition',null]]){
   const a=c[list]?.find(x=>x.id===id);if(a){a.label=t[key];if(fb)a.feedback=t[fb]}
  }
 }
 if(!d)return;
 if(d.twist){d.twist.content=t.twist}
 if(d.instructor_notes)d.instructor_notes.model_answer=t.summary;
});
projection.refresh(ID);
const prevTwist=v17TwistBlock;
v17TwistBlock=function(){if(active()&&!(state.finalized||state.research?.finalized)&&state.step!=='feedback')return '<div class="v18-twist-placeholder">'+esc(tr('Multiplex-IHC und Ergebnissynthese folgen nach der Analyseentscheidung.','Multiplex IHC and result synthesis follow the analysis decision.'))+'</div>';if(active()&&state.step==='feedback'&&!(state.finalized||state.research?.finalized||isInstructor()))return '';return prevTwist.apply(this,arguments)};
function asset(keys,heading){
 return '<aside class="labpre-a616-evidence resomics3-a616-evidence"><h4>'+esc(heading)+'</h4><div class="labpre-a616-grid">'+keys.map(key=>{const [a,b]=assets[key],title=esc(tr(a,b)),src=DIR+key+'.webp';return '<figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="1600" height="970" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure>'}).join('')+'</div></aside>';
}
const prior=renderContent;
renderContent=function(){
 let html=prior.apply(this,arguments);
 if(!active()||typeof html!=='string')return html;
 const step=state.step,final=state.finalized||state.research?.finalized;
 let extra='';
 if(step==='project_idea')extra=asset(['01_enrichment'],tr('Enrichment-Report','Enrichment report'));
 else if(step==='context')extra=asset(['02_he_kohorte'],tr('Gepaarte HNSCC-Kohorte','Paired HNSCC cohort'));
 else if(step==='design')extra=asset(['03_overlap'],tr('Leading-edge-Überlappung','Leading-edge overlap'));
 else if(step==='methods'&&(!isAssessment()||final))extra=asset(['04_panel'],tr('IHC-/Multiplex-Panel','IHC/multiplex panel'));
 else if(step==='analysis'&&(!isAssessment()||final))extra=asset(['05_analyseplan'],tr('Entwurf des Analyseplans','Draft analysis plan'));
 else if(step==='feedback'&&(final||isInstructor()))extra=asset(isAssessment()?['04_panel','05_analyseplan','06_multiplex','07_synthese']:['06_multiplex','07_synthese'],tr('Multiplexbefund und Ergebnissynthese','Multiplex findings and result synthesis'));
 if(!extra)return html;
 const end=html.lastIndexOf('</section>');return end<0?html+extra:html.slice(0,end)+extra+html.slice(end);
};
})();

