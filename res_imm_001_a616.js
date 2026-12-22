/* A6.16 dot28: RES_IMM_001 presentation only. */
(function(){
'use strict';
const ID='RES_IMM_001_v1_3',DIR='assets/res_imm_001/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===ID;
const locale=()=>{const l=document.body?.getAttribute('data-molpath-lang')||localStorage.getItem('molpath_lang')||'de';return window.MolPathLanguageRegistry?.normalize?.(l)||l};
const de=()=>locale()==='de',tr=(a,b)=>de()?a:b;
const assets={"01_verlauf":["Onkologischer Verlauf","Oncology course"],"02_rna_signature":["Bulk-RNA-Seq · Signaturbefund","Bulk RNA-seq · signature findings"],"03_qc":["Research LIMS · RNA-QC","Research LIMS · RNA QC"],"04_pilot_ihc":["H&E / CD8 / HLA-I · Pilotbefund","H&E / CD8 / HLA-I · pilot findings"],"05_panel":["IHC/IF und IFNγ-Stimulation · Entwurf","IHC/IF and IFNγ stimulation · draft"],"06_multiplex":["Multiplex · STAT1/pSTAT1","Multiplex · STAT1/pSTAT1"],"07_targeted_dna":["Targeted DNA · Ergebnis-Auszug","Targeted DNA · result excerpt"],"08_function":["Funktioneller HLA-I-Readout","Functional HLA-I readout"]};
const copy={
  "de": {
    "pstat": "Kompartimentspezifisches STAT1/pSTAT1-IHC/IF als Momentaufnahme; funktionelle IFNγ-Stimulation im geeigneten lebenden Modell mit unstimulierter Probe und reaktionsfähiger Positivkontrolle.",
    "pstatFb": "Statisches pSTAT1 zeigt den Aktivierungszustand zum Probenzeitpunkt, nicht automatisch Stimulierbarkeit. Eine kontrollierte IFNγ-Stimulation prüft die induzierbare Antwort; frühes pSTAT1 und späteres HLA-I getrennt erfassen.",
    "hla": "HLA-I/B2M kompartimentspezifisch per IHC/IF prüfen, mit geeigneten Kontrollen.",
    "hlaFb": "Verminderte HLA-I/B2M-Expression kann auch unabhängig von einer proximalen JAK/STAT-Störung entstehen.",
    "cd8": "CD8 und Tumorzellnähe räumlich erfassen (Immunzellkontext).",
    "cd8Fb": "CD8-Lokalisation ist wichtiger Kontext, aber kein direkter Readout der tumorzellulären IFNγ-Antwort.",
    "function": "Mechanistische Schlussfolgerung an die kontrollierte funktionelle Tumorzellantwort koppeln; Defektstelle und Kausalität separat prüfen.",
    "gate": "Welche Readouts untersuchen die tumorzelluläre IFNγ-Antwort und Antigenpräsentation oder liefern den notwendigen räumlichen Immunzellkontext?",
    "gateP": "Tumorzelluläres pSTAT1/STAT1 (statisch) und induzierbare IFNγ-Response (funktionell).",
    "gateH": "HLA-I/B2M im Tumorzellkompartiment als Antigenpräsentationsmarker.",
    "gateC": "CD8-Lokalisation als räumlicher Immunzellkontext, nicht als direkter Funktionsreadout.",
    "gateR": "Signalaktivierung, Antigenpräsentation und Immunzellkontext getrennt erfassen; statisches pSTAT1 ist kein Stimulationsassay.",
    "twist": "Multiplex-IHC zeigt weiterhin viele CD8-Zellen und STAT1-positive Immunzellen. In Tumorzellnestern sind pSTAT1 im statischen Gewebebefund und HLA-I/B2M deutlich reduziert. Targeted DNA findet keine klare JAK1/JAK2-LOF-Mutation. Ein abgeleitetes Modell zeigt eine abgeschwächte IFNγ-induzierte HLA-I-Hochregulation. Konkrete Kontrollwerte und funktionelle pSTAT1-Werte sind nicht angegeben. Der Befund stützt eine abgeschwächte IFNγ-induzierte Antwort, lokalisiert die Defektstelle aber nicht eindeutig; HLA-I/B2M-Verlust kann auch unabhängig von proximaler JAK/STAT-Störung entstehen.",
    "summary": "Bei 18 gepaarten Melanomfällen mit erworbener anti-PD-1-Resistenz bestehen 14 Paare die RNA-QC (28 Proben). Die persistierende inflammatorische Bulk-Signatur beschreibt ein Zellgemisch und ist kein Funktionsnachweis der Tumorzelle. Klinische Resistenz vorab definieren, Patientenpaare erhalten, Tumor-Purity und Zellkomposition prüfen; Deconvolution ist hypothesengenerierend. CD8-Lokalisation ist räumlicher Kontext; HLA-I/B2M und STAT1/pSTAT1 kompartimentspezifisch beurteilen. Statisches pSTAT1 ist eine Momentaufnahme. Bei geeignetem Modell kontrolliert IFNγ stimulieren (unstimulierte Probe, reaktionsfähige Positivkontrolle), frühes pSTAT1 und spätes HLA-I getrennt erfassen. Targeted DNA ohne klare JAK1/JAK2-LOF-Mutation schließt funktionelle oder epigenetische Störung nicht aus; B2M/HLA-Defekte können unabhängig entstehen. Die abgeschwächte HLA-I-Induktion im abgeleiteten Modell stützt die Hypothese, beweist weder Defektstelle noch klinische Kausalität oder Generalisierbarkeit. Unabhängig replizieren und alternative Mechanismen offenhalten."
  },
  "en": {
    "pstat": "Compartment-specific STAT1/pSTAT1 IHC/IF as a snapshot; functional IFNγ stimulation in a suitable living model with an unstimulated sample and a responsive positive control.",
    "pstatFb": "Static pSTAT1 measures activation at sampling, not inducibility. Controlled IFNγ stimulation assesses inducible response; assess early pSTAT1 and later HLA-I separately.",
    "hla": "Assess compartment-specific HLA-I/B2M by IHC/IF with suitable controls.",
    "hlaFb": "Reduced HLA-I/B2M expression can arise independently of a proximal JAK/STAT defect.",
    "cd8": "Assess CD8 and tumour-cell proximity spatially (immune-cell context).",
    "cd8Fb": "CD8 localisation provides context, not a direct readout of tumour-cell IFNγ response.",
    "function": "Anchor mechanistic inference to a controlled functional tumour-cell response; investigate defect localisation and causality separately.",
    "gate": "Which readouts assess tumour-cell IFNγ response and antigen presentation or provide the necessary spatial immune-cell context?",
    "gateP": "Tumour-cell pSTAT1/STAT1 (static) and inducible IFNγ response (functional).",
    "gateH": "HLA-I/B2M in the tumour-cell compartment as antigen-presentation markers.",
    "gateC": "CD8 localisation as spatial immune-cell context, not a direct functional readout.",
    "gateR": "Assess signalling activation, antigen presentation and immune context separately; static pSTAT1 is not a stimulation assay.",
    "twist": "Multiplex IHC shows persistent CD8 cells and STAT1-positive immune cells. In tumour nests, static tissue pSTAT1 and HLA-I/B2M are markedly reduced. Targeted DNA detects no clear JAK1/JAK2 loss-of-function mutation. A derived model shows attenuated IFNγ-induced HLA-I upregulation. Specific control measurements and functional pSTAT1 values are not provided. This supports attenuated IFNγ-induced response but does not localise the defect; HLA-I/B2M loss can occur independently of proximal JAK/STAT dysfunction.",
    "summary": "Of 18 paired melanoma cases with acquired anti-PD-1 resistance, 14 pairs pass RNA QC (28 samples). Persistent bulk inflammatory signatures describe a cell mixture and do not establish tumour-cell function. Define clinical resistance in advance, preserve patient pairs, and assess tumour purity and cell composition; deconvolution is hypothesis-generating. CD8 localisation gives spatial context; assess compartment-specific HLA-I/B2M and STAT1/pSTAT1. Static pSTAT1 is a snapshot. In a suitable model, perform controlled IFNγ stimulation with an unstimulated sample and responsive positive control; assess early pSTAT1 and later HLA-I separately. No clear JAK1/JAK2 LOF mutation on targeted DNA does not exclude functional or epigenetic dysfunction; B2M/HLA defects may arise independently. Attenuated HLA-I induction in the derived model supports the hypothesis, not proof of defect localisation, clinical causality or generalisability. Replicate independently and consider alternatives."
  }
};
const projection=window.MolPathPresentationA6;
projection.register(ID,(c,d,l)=>{
 const t=copy[l]||copy.en;
 if(c){
  c.optimal_summary=t.summary;
  for(const [list,id,key,fb] of [['method_options','pstat1','pstat','pstatFb'],['method_options','hla_b2m','hla','hlaFb'],['method_options','cd8_spatial','cd8','cd8Fb'],['analysis_options','function_anchor','function',null]]){
   const a=c[list]?.find(x=>x.id===id);if(a){a.label=t[key];if(fb)a.feedback=t[fb]}
  }
 }
 if(!d)return;
 if(d.twist){d.twist.content=t.twist}
 const g=d.reasoning_gate_upgrade?.find(x=>x.id==='key_test');if(g){g.prompt=t.gate;g.rationale=t.gateR;for(const [id,key] of [['pstat1','gateP'],['hla','gateH'],['cd8','gateC']]){const o=g.options?.find(x=>x.id===id);if(o)o.label=t[key]}}
 if(d.instructor_notes)d.instructor_notes.model_answer=t.summary;
});
projection.refresh(ID);
const prevTwist=v17TwistBlock;
v17TwistBlock=function(){if(active()&&!(state.finalized||state.research?.finalized)&&state.step!=='feedback')return '<div class="v18-twist-placeholder">'+esc(tr('Multiplex, Targeted DNA und Funktionsbefund folgen nach der Analyseentscheidung.','Multiplex, targeted DNA and functional findings follow the analysis decision.'))+'</div>';if(active()&&state.step==='feedback'&&!(state.finalized||state.research?.finalized||isInstructor()))return '';return prevTwist.apply(this,arguments)};
function asset(keys,heading){
 return '<aside class="labpre-a616-evidence resimm1-a616-evidence"><h4>'+esc(heading)+'</h4><div class="labpre-a616-grid">'+keys.map(key=>{const [a,b]=assets[key],title=esc(tr(a,b)),src=DIR+key+'.webp';return '<figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="1600" height="970" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure>'}).join('')+'</div></aside>';
}
const prior=renderContent;
renderContent=function(){
 let html=prior.apply(this,arguments);
 if(!active()||typeof html!=='string')return html;
 const step=state.step,final=state.finalized||state.research?.finalized;
 let extra='';
 if(step==='project_idea')extra=asset(['01_verlauf'],tr('Klinischer Verlauf','Clinical course'));
 else if(step==='context')extra=asset(['02_rna_signature','03_qc','04_pilot_ihc'],tr('RNA, Kohorte und Pilot-IHC','RNA, cohort and pilot IHC'));
 else if(step==='methods'&&(!isAssessment()||final))extra=asset(['05_panel'],tr('IHC-/IF-Panel und funktioneller Versuchsplan','IHC/IF panel and functional assay plan'));
 else if(step==='feedback'&&(final||isInstructor()))extra=asset(isAssessment()?['05_panel','06_multiplex','07_targeted_dna','08_function']:['06_multiplex','07_targeted_dna','08_function'],tr('Kompartiment, Genomik und Funktion','Compartment, genomics and function'));
 if(!extra)return html;
 const end=html.lastIndexOf('</section>');return end<0?html+extra:html.slice(0,end)+extra+html.slice(end);
};
})();

