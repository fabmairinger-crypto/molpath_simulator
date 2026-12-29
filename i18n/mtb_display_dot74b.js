/* DOT74b: display-only scope; no method, score, gate or case data writes. */
(function(root){
'use strict';
const reviewed=new Set(['MTB_NSCLC_001','MTB_CRC_001','MTB_CNS_001','MTB_OVAR_001','MTB_IO_001','MTB_NSCLC_002','MTB_CRC_002','MTB_OVAR_002','MTB_NSCLC_003','MTB_NSCLC_004','MTB_MEL_001','MTB_GIST_001','MTB_CHOL_001','MTB_CRC_003','MTB_CRC_004','MTB_CRC_005','MTB_MAMMA_001','MTB_PROST_001','MTB_TAML_001','MTB_IO_002','MTB_IO_003','MTB_IO_004','MTB_IO_005','MTB_CNS_002','MTB_CNS_003','MTB_HEM_001','MTB_METH_001','MTB_ANGIO_001','MTB_RCC_001','MTB_GBM_ANGIO_001','MTB_TME_001','MTB_INV_001','MET_NGS_001','MET_NGS_002','MET_NGS_003','MET_NGS_004','MET_RNA_001','MET_LB_001','MET_PCR_001','MET_METH_001','MET_FISH_001','MET_MULTI_001','LAB_PRE_001','LAB_PRE_002','LAB_PRE_003','LAB_PRE_004','LAB_PRE_005','LAB_RUN_001','LAB_RUN_002','LAB_RUN_003','LAB_RUN_004','LAB_RUN_005','LAB_RUN_006','LAB_POST_001','LAB_POST_002','LAB_POST_003','LAB_POST_004','LAB_POST_005','LAB_DOC_001','LAB_DOC_002','LAB_AUDIT_001','LAB_QM_001','LAB_CAPA_001','LAB_DATA_001','LAB_DATA_002','LAB_DIGI_001','LAB_DIGI_002','LAB_LIMS_001','LAB_LLM_001','RES_HYP_001','RES_HYP_002','RES_VAL_001','RES_VAL_002','RES_OMICS_001','RES_OMICS_002','RES_OMICS_003','RES_MOD_001','RES_MOD_002','RES_MOD_003','RES_IMM_001','RES_PM_001','RES_PM_002','RES_AI_001','RES_DATA_001','RES_ETH_001','RES_ETH_002','RES_ETH_003','RES_TEAM_001','RES_ROLE_001','RES_IMPL_001','RES_GRANT_001']);
const own=()=>typeof activeCase!=='undefined'&&reviewed.has(activeCase?.base_id);
const lang=()=>root.MolPathI18n?.currentLang?.();
const deText=new Map([["Histologic transformation considered and excluded in the rebiopsy", "Histologische Transformation in der Rebiopsie geprüft und ausgeschlossen"], ["MET amplification is a plausible acquired bypass resistance mechanism under osimertinib in this training case.", "MET-Amplifikation ist in diesem Lehrfall ein plausibler erworbener Bypass-Resistenzmechanismus unter Osimertinib."], ["Do not diagnose Lynch syndrome from IHC alone; keep clinical/family context explicit", "Lynch-Syndrom nicht allein anhand der IHC diagnostizieren; klinischen und familiären Kontext ausdrücklich berücksichtigen"], ["BRAF p.V600E detected / positive.", "BRAF p.V600E nachgewiesen / positiv."], ["BRAF p.V600E in the sporadic/reflex context correctly state", "BRAF p.V600E im Kontext der sporadischen Entstehung und Reflexdiagnostik korrekt benannt"], ["Broad resistance profiling including copy-number/bypass mechanisms performed", "Breite Resistenzdiagnostik einschließlich Kopienzahlveränderungen und Bypass-Mechanismen durchgeführt"], ["External plasma NGS", "Externes Plasma-NGS"], ["FFPE resection", "FFPE-Resektat"], ["Incorrect: MLH1/PMS2 loss alone proves Lynch syndrome", "Falschaussage: MLH1/PMS2-Verlust allein beweist ein Lynch-Syndrom"], ["Incorrect: negative low-ctDNA liquid biopsy securely excludes a resistance mechanism", "Falschaussage: Negative Liquid Biopsy bei niedriger ctDNA-Fraktion schließt einen Resistenzmechanismus sicher aus"], ["LOW ctDNA", "NIEDRIGE ctDNA-FRAKTION"], ["Liver metastasis", "Lebermetastase"], ["MLH1 promoter methylation", "MLH1-Promotormethylierung"], ["MLH1 promoter methylation as evidence for a sporadic MLH1 pathway correctly state", "MLH1-Promotormethylierung als Hinweis auf einen sporadischen MLH1-Entstehungsweg korrekt benannt"], ["MLH1 promoter methylation detected / positive.", "MLH1-Promotormethylierung nachgewiesen / positiv."], ["MLH1/PMS2 loss with retained MSH2/MSH6 correctly state", "MLH1/PMS2-Verlust bei erhaltenem MSH2/MSH6 korrekt benannt"], ["MSI-H as therapeutically relevant context correctly state", "MSI-H als therapeutisch relevanten Kontext korrekt benannt"], ["MSI-H; 7/9 loci unstable.", "MSI-H; 7/9 Loci instabil."], ["Method limitations and residual uncertainty clearly communicated", "Methodenlimitationen und verbleibende Unsicherheit klar kommuniziert"], ["Negative plasma NGS with ctDNA <0.2% explicitly described as limited / non-exclusionary", "Negatives Plasma-NGS bei ctDNA <0,2 % ausdrücklich als limitiert / nicht ausschließend beschrieben"], ["Tissue rebiopsy of an accessible progressing lesion recommended", "Geweberebiopsie einer zugänglichen progredienten Läsion empfohlen"], ["No pathogenic alteration detected; known EGFR exon 19 deletion not detected; estimated ctDNA fraction <0.2% — negative result is potentially non-informative.", "Keine pathogene Alteration nachgewiesen; bekannte EGFR-Exon-19-Deletion nicht nachgewiesen; geschätzte ctDNA-Fraktion <0,2 % – negatives Ergebnis potenziell nicht informativ."], ["MLH1/PMS2 loss; MSH2/MSH6 retained; internal positive controls intact.", "MLH1/PMS2-Verlust; MSH2/MSH6 erhalten; interne Positivkontrollen intakt."], ["All performed assays meet the case-specific quality criteria; internal controls are valid.", "Alle durchgeführten Assays erfüllen die fallspezifischen Qualitätskriterien; interne Kontrollen valide."], ["liver feasible", "Leber gut zugänglich"], ["lung + liver", "Lunge + Leber"], ["histology + NGS/CNV", "Histologie + NGS/CNV"], ["Rebiopsy", "Rebiopsie"], ["Plasma ctDNA", "Plasma-ctDNA"], ["Highest score wins", "Höchster Score gewinnt"], ["CASE FILE", "FALLAKTE"], ["Baseline", "Ausgangsbefund"], ["WHO-HAEM5: MDS-LB; ICC: MDS, NOS with multilineage dysplasia.", "WHO-HAEM5: MDS-LB; ICC: MDS, NOS mit multilineärer Dysplasie."], ["Incorrect: ERBB2 oncogene + detected missense variant automatically equals actionable HER2 target", "Falschaussage: ERBB2-Onkogen + nachgewiesene Missense-Variante entspricht automatisch einem therapeutisch nutzbaren HER2-Target"], ["HER2 IHC 1+ correctly integrated; no strong protein overexpression", "HER2-IHC 1+ korrekt eingeordnet; keine starke Proteinüberexpression"], ["Not amplified; HER2/CEP17 ratio ~1.0; mean HER2 copy number ~2.1.", "Nicht amplifiziert; HER2/CEP17-Ratio ~1,0; mittlere HER2-Kopienzahl ~2,1."], ["HER2 1+; weak incomplete membranous staining; no strong overexpression.", "HER2 1+; schwache, inkomplette Membranfärbung; keine starke Überexpression."], ["No standard HER2-directed therapy recommended from the VUS alone", "Keine HER2-gerichtete Standardtherapie allein auf Grundlage der VUS empfohlen"], ["ERBB2 c.2314G>T (p.L772P), VAF 18.4%, classified as VUS.", "ERBB2 c.2314G>T (p.L772P), VAF 18,4 %, als VUS klassifiziert."], ["Limited/conflicting evidence; no established predictive sensitivity to HER2-directed therapy.", "Begrenzte/widersprüchliche Evidenz; keine gesicherte prädiktive Sensitivität gegenüber HER2-gerichteter Therapie."], ["Potential overcall", "Potenzielle Überinterpretation"], ["ERBB2 c.2314G>T (p.L772P), VAF 18.4%, technically supported; classification: VUS.", "ERBB2 c.2314G>T (p.L772P), VAF 18,4 %, technisch gestützt; Klassifikation: VUS."], ["HER2/ERBB2 non-amplification correctly integrated", "Fehlende HER2/ERBB2-Amplifikation korrekt eingeordnet"], ["VUS / evidence curation", "VUS / Evidenzbewertung"], ["FFPE metastasis block L2; tumour content ~40%; NGS variant call technically plausible and material adequate for orthogonal HER2 testing.", "FFPE-Metastasenblock L2; Tumoranteil ~40 %; NGS-Variantennachweis technisch plausibel und Material für orthogonale HER2-Diagnostik ausreichend."], ["ERBB2 variant assessment", "Bewertung der ERBB2-Variante"], ["Re-evaluation or clinical-trial context mentioned when appropriate", "Erneute Bewertung oder Studienkontext bei Eignung erwähnt"], ["Curated evidence / predictive significance explicitly assessed", "Kuratierte Evidenz / prädiktive Bedeutung explizit geprüft"], ["Direct HER2-directed treatment recommendation from this VUS alone is not evidence based.", "Die direkte Empfehlung einer HER2-gerichteten Therapie allein auf Grundlage dieser VUS ist nicht evidenzbasiert."], ["VUS curation", "VUS-Bewertung"], ["ERBB2 c.2314G>T (p.L772P) explicitly called a VUS despite technically convincing detection", "ERBB2 c.2314G>T (p.L772P) trotz technisch überzeugendem Nachweis explizit als VUS klassifiziert"], ["Limited/conflicting evidence; no established predictive sensitivity to HER2-directed therapy for this variant.", "Begrenzte/widersprüchliche Evidenz; keine gesicherte prädiktive Sensitivität gegenüber HER2-gerichteter Therapie für diese Variante."], ["Curated evidence", "Kuratierte Evidenz"], ["Curated evidence:", "Kuratierte Evidenz:"], ["Variant Curation & Evidence Workspace", "Variantenbewertung und Evidenzrecherche"], ["Tumor-only NGS Variant Review · BRCA2-LoF, VAF 48 %", "Tumor-only-NGS · Variantenbewertung BRCA2-LoF, VAF 48 %"], ["NGS Variant Viewer · ERBB2 p.L772P · VAF 18,4 %", "NGS-Variantenansicht · ERBB2 p.L772P · VAF 18,4 %"], ["Release decision · existing case logic", "Freigabeentscheidung · bestehende Falllogik"], ["Investigation · plate, workflow, reagents, repeat strategy", "Ursachenanalyse · Platte, Workflow, Reagenzien, Wiederholungsstrategie"], ["Deviation · action · prevention · effectiveness", "Abweichung · Maßnahme · Prävention · Wirksamkeit"], ["Traceability · closure · effectiveness", "Rückverfolgbarkeit · Abschluss · Wirksamkeit"], ["Discovery project · translational oncology", "Discovery-Projekt · translationale Onkologie"], ["Translational Research Workspace", "Arbeitsbereich translationale Forschung"], ["ICI resistance RNA-seq discovery", "RNA-seq-Discovery zur ICI-Resistenz"], ["RNA-seq discovery · raw evidence", "RNA-seq-Discovery · Ausgangsbefunde"], ["From gene list to biological model", "Von der Genliste zum biologischen Modell"], ["Operationalise the selected research question", "Gewählte Forschungsfrage operationalisieren"], ["Discovery → definition → validation", "Discovery → Definition → Validierung"], ["Study Architecture", "Studienarchitektur"], ["Discovery cohort", "Discovery-Kohorte"], ["independent ICI cohort", "Unabhängige ICI-Kohorte"], ["Independent ICI cohort", "Unabhängige ICI-Kohorte"], ["Technical · morphological · functional validation", "Technische · morphologische · funktionelle Validierung"], ["Validation Stack", "Validierungsebenen"], ["qPCR · NanoString · Targeted expression", "qPCR · NanoString · gezielte Expressionsanalyse"], ["Statistics · biological context · reproducibility", "Statistik · biologischer Kontext · Reproduzierbarkeit"], ["Analysis Plan", "Analyseplan"], ["Assessment:", "Bewertung:"], ["Publication is evidence; routine implementation is a separate validation project.", "Eine Publikation liefert Evidenz; die Routineimplementierung ist ein eigenständiges Validierungsprojekt."]]);
const enText=s=>root.MolPathEnglish74.display(s).replace(/^Exzellent\. Score ([\d.,]+) %\. Optimale Lösung: Run technisch sperren, keine Befunde freigeben, Ursachenanalyse strukturiert durchführen, CAPA dokumentieren und Audit-Trail sichern\.$/,'Excellent. Score $1%. Optimal approach: place the run on technical hold, do not release results, conduct structured root cause analysis, document CAPA and secure the audit trail.').replace(/^Exzellent\. Score ([\d.,]+) %\. Optimale Lösung: erst klinische Frage und PICO schärfen, primäre Hypothese\/Endpunkt definieren, Omics-Anteil explorativ deklarieren, Analyseplan und Validierung festlegen\.$/,'Excellent. Score $1%. Optimal approach: first refine the clinical question and PICO, define the primary hypothesis and endpoint, declare the omics component exploratory, and specify the analysis plan and validation.');
const html=h=>lang()==='ro'?(root.MolPathEnglish74?.html(h,s=>root.MolPathRomanian75?.display(s)??s)??h):root.MolPathLocaleDisplay78?.[lang()]?(root.MolPathEnglish74?.html(h,s=>root.MolPathI18n?.translate(s,lang())??root.MolPathLocaleDisplay78[lang()](s))??h):!own()?h:lang()==='en'?(root.MolPathEnglish74?.html(h,enText)??h):lang()==='de'?(root.MolPathEnglish74?.html(h,s=>deText.get(s)||s.replace(/^(\d+) selected$/,'$1 ausgewählt'))??h):h;
// The CNS/haematology asset modules install their final render wrappers at
// DOMContentLoaded. Localise the complete generated HTML after those hooks.
function install74c(){
 const prior=renderContent;
 renderContent=function(){return html(prior.apply(this,arguments));};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install74c,{once:true});else install74c();
if(typeof v18DocumentShell==='function'){
 const shell=v18DocumentShell;
 v18DocumentShell=function(){const h=html(shell.apply(this,arguments));return localizedReportLocale()?localizedDocument(h):own()&&lang()==='en'?h.replace('<html lang="de">','<html lang="en">'):h;};
}
if(typeof v18bShell==='function'){
 const shell=v18bShell;
 v18bShell=function(){const h=html(shell.apply(this,arguments));return localizedReportLocale()?localizedDocument(h):own()&&lang()==='en'?h.replace('<html lang="de">','<html lang="en">'):h;};
}

function localizedReportLocale(){return lang()==='el'||lang()==='es'||lang()==='fr'||lang()==='ru'||lang()==='tr'||lang()==='ar'||lang()==='fa'||lang()==='uk'||lang()==='ja'||lang()==='ko'||lang()==='zh';}
function localizedDocument(h){
 return typeof h==='string'?h.replace(/<html(?:\s+lang=["']de["'])?>/i,'<html lang="'+lang()+'"'+((lang()==='ar'||lang()==='fa')?' dir="rtl"':'')+'>'):h;
}
const english74=root.MolPathEnglish74;
if(english74&&typeof english74.html==='function'){
 const localize=s=>{const t=root.MolPathI18n?.translate(s,lang())??s;return (lang()==='es'||lang()==='fr'||lang()==='ru'||lang()==='tr'||lang()==='ar'||lang()==='fa'||lang()==='uk'||lang()==='ja'||lang()==='ko'||lang()==='zh')&&typeof s==='string'&&t===s?(root.MolPathLocaleDisplay78?.[lang()]?.(s)??s):t;};
 root.MolPathEnglish74=Object.freeze({...english74,
  display(s){return localizedReportLocale()&&typeof s==='string'?localize(s):english74.display(s)},
  html(h,translator){return localizedReportLocale()&&typeof translator!=='function'?localizedDocument(english74.html(h,localize)):english74.html(h,translator)}
 });
}
if(typeof v16CourseReportHtml==='function'){
 const original=v16CourseReportHtml;
 v16CourseReportHtml=function(){const h=original.apply(this,arguments);return localizedReportLocale()?localizedDocument(html(h)):h;};
}
if(typeof v18bCourseReportHtml==='function'){
 const original=v18bCourseReportHtml;
 v18bCourseReportHtml=function(){const h=original.apply(this,arguments);return localizedReportLocale()?localizedDocument(html(h)):h;};
}

root.MolPathMTBEnglish74b=Object.freeze({reviewed:[...reviewed]});
})(window);

/* DOT85: the legacy topbar sits outside the normal translated DOM roots.
   Translate only its two dynamic mode/course labels for Ukrainian. */
(function(root){
'use strict';
const prior=root.MolPathI18nAfterApply;
root.MolPathI18nAfterApply=function(locale){
 if(typeof prior==='function')prior.apply(this,arguments);
 if(locale!=='uk')return;
 const t=s=>root.MolPathI18n?.translate(s,'uk')??s;
 const mode=document.getElementById('v20bModePill');
 const course=document.getElementById('v20bCoursePill');
 if(mode){const raw=mode.textContent;const value=t(raw);if(value!==raw)mode.textContent=value}
 if(course){const raw=course.textContent;const value=raw.startsWith('Kurs · ')?'Курс · '+t(raw.slice(7)):t(raw);if(value!==raw)course.textContent=value}
};
})(window);

/* DOT87: localise the Japanese legacy topbar without touching progress state. */
(function(root){'use strict';const prior=root.MolPathI18nAfterApply;
root.MolPathI18nAfterApply=function(locale){if(typeof prior==='function')prior.apply(this,arguments);if(locale!=='ja')return;
const t=s=>root.MolPathI18n?.translate(s,'ja')??s;
const mode=document.getElementById('v20bModePill'),course=document.getElementById('v20bCoursePill');
if(mode){const raw=mode.textContent;const value=t(raw);if(value!==raw)mode.textContent=value}
if(course){const raw=course.textContent;const value=raw.startsWith('Kurs · ')?'コース · '+t(raw.slice(7)):t(raw);if(value!==raw)course.textContent=value}
};})(window);

/* DOT88: localise Korean legacy topbar without changing progress. */
(function(root){'use strict';const prior=root.MolPathI18nAfterApply;
root.MolPathI18nAfterApply=function(locale){if(typeof prior==='function')prior.apply(this,arguments);if(locale!=='ko')return;
const t=s=>root.MolPathI18n?.translate(s,'ko')??s;
const mode=document.getElementById('v20bModePill'),course=document.getElementById('v20bCoursePill');
if(mode){const raw=mode.textContent;const value=t(raw);if(value!==raw)mode.textContent=value}
if(course){const raw=course.textContent;const value=raw.startsWith('Kurs · ')?'과정 · '+t(raw.slice(7)):t(raw);if(value!==raw)course.textContent=value}
};})(window);

/* DOT89: localise Simplified Chinese legacy topbar without changing progress. */
(function(root){'use strict';const prior=root.MolPathI18nAfterApply;
root.MolPathI18nAfterApply=function(locale){if(typeof prior==='function')prior.apply(this,arguments);if(locale!=='zh')return;
const t=s=>root.MolPathI18n?.translate(s,'zh')??s;
const mode=document.getElementById('v20bModePill'),course=document.getElementById('v20bCoursePill');
if(mode){const raw=mode.textContent;const value=t(raw);if(value!==raw)mode.textContent=value}
if(course){const raw=course.textContent;const value=raw.startsWith('Kurs · ')?'课程 · '+t(raw.slice(7)):t(raw);if(value!==raw)course.textContent=value}
};})(window);
