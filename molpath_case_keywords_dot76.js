/* DOT76: curated case-library search keywords. Only read-only search metadata;
 * does not modify case content, method catalogs, scoring or locale dictionaries.
 * Assign a concept only when the case has a meaningful learning/clinical focus.
 * The pre-existing literal search remains unchanged; keyword matches are additive.
 */
(function(root){
'use strict';
const CASE_CONCEPTS={
  "MTB_NSCLC_001": [
    "lung",
    "nsclc",
    "ihc",
    "ngs",
    "dna_ngs",
    "rna_ngs",
    "fusion",
    "alk",
    "pdl1",
    "preanalytics",
    "material",
    "predictive",
    "targeted"
  ],
  "MTB_CRC_001": [
    "crc",
    "pcr",
    "ngs",
    "ihc",
    "ras",
    "kras",
    "nras",
    "braf",
    "mmr",
    "msi",
    "mlh1",
    "methylation",
    "lynch",
    "immunotherapy",
    "predictive",
    "egfr"
  ],
  "MTB_OVAR_001": [
    "gyn",
    "ovary",
    "hgsoc",
    "ngs",
    "hrr",
    "brca",
    "brca1",
    "hrd",
    "parp",
    "liquid",
    "ctDNA",
    "germline",
    "ffpe",
    "artifact",
    "preanalytics",
    "resistance"
  ],
  "LAB_RUN_002": [
    "ngs",
    "contamination",
    "qc",
    "negative_control",
    "capa",
    "qm",
    "audit",
    "run_release"
  ],
  "RES_HYP_001": [
    "research",
    "hypothesis",
    "pico",
    "omics",
    "rnaseq",
    "study_design",
    "statistics",
    "validation",
    "data_fishing",
    "reproducibility",
    "lung",
    "nsclc",
    "caf",
    "tgf",
    "pdl1",
    "immunotherapy"
  ],
  "MTB_IO_001": [
    "ihc",
    "pcr",
    "ngs",
    "mmr",
    "msi",
    "lynch",
    "tmb",
    "pdl1",
    "tils",
    "immunotherapy",
    "immune_escape",
    "germline",
    "gyn",
    "endometrium",
    "msh2",
    "msh6"
  ],
  "MTB_CNS_001": [
    "neuro",
    "glioblastoma",
    "pcr",
    "ihc",
    "methylation",
    "methylome",
    "mgmt",
    "idh",
    "temozolomide",
    "epigenetics",
    "predictive"
  ],
  "MET_NGS_003": [
    "crc",
    "ngs",
    "ihc",
    "fish",
    "erbb2",
    "her2",
    "vus",
    "variant_classification",
    "evidence",
    "predictive"
  ],
  "LAB_POST_001": [
    "ngs",
    "bioinformatics",
    "pipeline",
    "versioning",
    "change_control",
    "qm",
    "audit",
    "traceability",
    "postanalytics"
  ],
  "LAB_DOC_001": [
    "pcr",
    "qpcr",
    "documentation",
    "sop",
    "lot",
    "audit",
    "traceability",
    "qm"
  ],
  "RES_OMICS_001": [
    "research",
    "rnaseq",
    "omics",
    "deg",
    "pathway",
    "tgf",
    "caf",
    "immunotherapy",
    "resistance",
    "validation",
    "statistics"
  ],
  "RES_ETH_001": [
    "research",
    "ethics",
    "consent",
    "privacy",
    "ffpe",
    "material",
    "germline",
    "incidental_findings",
    "governance",
    "brca",
    "brca1",
    "tumor_only"
  ],
  "MTB_NSCLC_002": [
    "lung",
    "nsclc",
    "egfr",
    "targeted",
    "resistance",
    "liquid",
    "ctDNA",
    "rebiopsy",
    "ngs",
    "cnv",
    "met",
    "histology",
    "transformation"
  ],
  "MTB_NSCLC_003": [
    "lung",
    "nsclc",
    "ngs",
    "dna_ngs",
    "rna_ngs",
    "fusion",
    "fish",
    "alk",
    "ros1",
    "ret",
    "ntrk",
    "assay_design",
    "predictive"
  ],
  "MTB_NSCLC_004": [
    "lung",
    "nsclc",
    "ngs",
    "kras",
    "stk11",
    "keap1",
    "pdl1",
    "ihc",
    "immunotherapy",
    "prognosis",
    "tme"
  ],
  "MTB_MEL_001": [
    "melanoma",
    "braf",
    "targeted",
    "immunotherapy",
    "predictive",
    "pcr"
  ],
  "MTB_GIST_001": [
    "gist",
    "sarcoma",
    "kit",
    "pdgfra",
    "targeted",
    "predictive"
  ],
  "MTB_CHOL_001": [
    "cholangio",
    "ngs",
    "rna_ngs",
    "fusion",
    "fgfr2",
    "idh",
    "targeted",
    "predictive",
    "clinical_trial"
  ],
  "MTB_CRC_002": [
    "crc",
    "ihc",
    "pcr",
    "mmr",
    "msi",
    "mlh1",
    "methylation",
    "braf",
    "lynch",
    "germline",
    "immunotherapy",
    "predictive"
  ],
  "MTB_CRC_003": [
    "crc",
    "pcr",
    "ngs",
    "ihc",
    "ras",
    "braf",
    "mmr",
    "msi",
    "targeted",
    "prognosis",
    "predictive"
  ],
  "MTB_CRC_004": [
    "crc",
    "histology",
    "preanalytics",
    "sample_identity",
    "material",
    "rebiopsy"
  ],
  "MTB_CRC_005": [
    "crc",
    "ngs",
    "ihc",
    "fish",
    "erbb2",
    "her2",
    "cnv",
    "ras",
    "egfr",
    "resistance",
    "targeted",
    "predictive"
  ],
  "MTB_OVAR_002": [
    "gyn",
    "ovary",
    "hgsoc",
    "ngs",
    "brca",
    "brca2",
    "hrr",
    "hrd",
    "parp",
    "vus",
    "variant_classification",
    "germline",
    "evidence",
    "predictive"
  ],
  "MTB_MAMMA_001": [
    "gyn",
    "breast",
    "ngs",
    "ihc",
    "fish",
    "her2",
    "erbb2",
    "pik3ca",
    "brca",
    "brca2",
    "hrr",
    "germline",
    "parp",
    "targeted",
    "predictive"
  ],
  "MTB_PROST_001": [
    "prostate",
    "urology",
    "ngs",
    "ihc",
    "pcr",
    "hrr",
    "brca",
    "brca2",
    "parp",
    "mmr",
    "msi",
    "germline",
    "immunotherapy",
    "clinical_trial"
  ],
  "MTB_TAML_001": [
    "hematology",
    "aml",
    "mds",
    "ngs",
    "tp53",
    "clonal_hematopoiesis",
    "genomic_instability",
    "therapy_related"
  ],
  "MTB_IO_002": [
    "pancreas",
    "ihc",
    "pcr",
    "msi",
    "mmr",
    "tmb",
    "pdl1",
    "tils",
    "tme",
    "immune_escape",
    "immunotherapy",
    "stroma"
  ],
  "MTB_IO_003": [
    "crc",
    "ihc",
    "pcr",
    "mmr",
    "msi",
    "pdl1",
    "tmb",
    "tils",
    "immunotherapy",
    "immune_escape",
    "predictive"
  ],
  "MTB_IO_004": [
    "gyn",
    "endometrium",
    "ihc",
    "pcr",
    "mmr",
    "msi",
    "mlh1",
    "methylation",
    "lynch",
    "germline",
    "immunotherapy",
    "predictive"
  ],
  "MTB_IO_005": [
    "lung",
    "nsclc",
    "immunotherapy",
    "microbiome",
    "evidence",
    "confounding",
    "antibiotics"
  ],
  "MTB_CNS_002": [
    "neuro",
    "glioma",
    "ihc",
    "ngs",
    "idh",
    "methylome",
    "methylation",
    "epigenetics",
    "integrated_diagnosis"
  ],
  "MTB_CNS_003": [
    "neuro",
    "methylome",
    "methylation",
    "qc",
    "material",
    "preanalytics",
    "integrated_diagnosis",
    "hgap"
  ],
  "MTB_HEM_001": [
    "hematology",
    "mds",
    "ngs",
    "histology",
    "clonal_hematopoiesis",
    "chip",
    "ccus",
    "dnmt3a",
    "tet2",
    "asxl1"
  ],
  "MTB_METH_001": [
    "crc",
    "pcr",
    "ihc",
    "methylation",
    "mlh1",
    "mmr",
    "msi",
    "braf",
    "lynch",
    "germline"
  ],
  "MTB_ANGIO_001": [
    "crc",
    "angiogenesis",
    "vegf",
    "bevacizumab",
    "predictive",
    "targeted",
    "evidence"
  ],
  "MTB_RCC_001": [
    "kidney",
    "urology",
    "angiogenesis",
    "vhl",
    "hif",
    "vegf",
    "immunotherapy",
    "targeted",
    "predictive"
  ],
  "MTB_GBM_ANGIO_001": [
    "neuro",
    "glioblastoma",
    "angiogenesis",
    "vegf",
    "bevacizumab",
    "radiology",
    "response"
  ],
  "MTB_TME_001": [
    "urothelial",
    "urology",
    "ihc",
    "tme",
    "stroma",
    "caf",
    "cd8",
    "tils",
    "pdl1",
    "tmb",
    "immunotherapy",
    "immune_escape"
  ],
  "MTB_INV_001": [
    "crc",
    "histology",
    "invasion",
    "emt",
    "tumor_budding",
    "lymphovascular",
    "hallmarks",
    "prognosis"
  ],
  "MET_NGS_001": [
    "ngs",
    "lung",
    "nsclc",
    "egfr",
    "coverage",
    "qc",
    "orthogonal",
    "negative_result",
    "variant_classification"
  ],
  "MET_NGS_002": [
    "ngs",
    "lung",
    "nsclc",
    "egfr",
    "ffpe",
    "artifact",
    "low_vaf",
    "qc",
    "orthogonal",
    "resistance"
  ],
  "MET_NGS_004": [
    "ngs",
    "brca",
    "brca2",
    "hrr",
    "parp",
    "germline",
    "tumor_only",
    "variant_classification",
    "prostate",
    "urology",
    "bone"
  ],
  "MET_RNA_001": [
    "ngs",
    "dna_ngs",
    "rna_ngs",
    "fusion",
    "lung",
    "alk",
    "fish",
    "ihc",
    "assay_design",
    "imt",
    "sarcoma"
  ],
  "MET_LB_001": [
    "liquid",
    "ctDNA",
    "lung",
    "nsclc",
    "egfr",
    "met",
    "cnv",
    "negative_result",
    "resistance",
    "rebiopsy",
    "preanalytics",
    "ngs",
    "fish"
  ],
  "MET_PCR_001": [
    "pcr",
    "qpcr",
    "dpcr",
    "ngs",
    "mrd",
    "npm1",
    "aml",
    "hematology",
    "sensitivity",
    "lod",
    "assay_design"
  ],
  "MET_METH_001": [
    "pcr",
    "bisulfite",
    "mgmt",
    "methylation",
    "methylome",
    "neuro",
    "glioblastoma",
    "assay_design"
  ],
  "MET_FISH_001": [
    "fish",
    "rna_ngs",
    "ngs",
    "fusion",
    "ewsr1",
    "sarcoma",
    "integrated_diagnosis",
    "orthogonal"
  ],
  "MET_MULTI_001": [
    "omics",
    "multiomics",
    "evidence",
    "pathway",
    "variant_classification",
    "hypothesis",
    "cholangio"
  ],
  "LAB_PRE_001": [
    "preanalytics",
    "sample_identity",
    "traceability",
    "qm",
    "capa",
    "patient_safety"
  ],
  "LAB_PRE_002": [
    "preanalytics",
    "ngs",
    "ffpe",
    "material",
    "qc",
    "negative_result"
  ],
  "LAB_PRE_003": [
    "preanalytics",
    "liquid",
    "ctDNA",
    "material",
    "sample_tube",
    "negative_result",
    "qc"
  ],
  "LAB_PRE_004": [
    "preanalytics",
    "ngs",
    "decalcification",
    "bone",
    "material",
    "ffpe",
    "validation",
    "qc"
  ],
  "LAB_PRE_005": [
    "preanalytics",
    "material",
    "ffpe",
    "research",
    "ethics",
    "patient_safety",
    "resource"
  ],
  "LAB_RUN_001": [
    "ngs",
    "qc",
    "positive_control",
    "run_release",
    "capa",
    "contamination",
    "qm"
  ],
  "LAB_RUN_003": [
    "ngs",
    "coverage",
    "duplicates",
    "qc",
    "bioinformatics",
    "lod"
  ],
  "LAB_RUN_004": [
    "ngs",
    "lot",
    "verification",
    "validation",
    "qc",
    "qm",
    "run_release"
  ],
  "LAB_RUN_005": [
    "pcr",
    "qpcr",
    "inhibition",
    "extraction",
    "qc",
    "negative_result",
    "run_release"
  ],
  "LAB_RUN_006": [
    "pcr",
    "contamination",
    "negative_control",
    "capa",
    "qm",
    "run_release"
  ],
  "LAB_POST_002": [
    "bioinformatics",
    "variant_classification",
    "database",
    "clinvar",
    "cosmic",
    "documentation",
    "traceability",
    "versioning",
    "audit"
  ],
  "LAB_POST_003": [
    "ngs",
    "variant_classification",
    "vus",
    "evidence",
    "report",
    "ai",
    "postanalytics"
  ],
  "LAB_POST_004": [
    "ngs",
    "negative_result",
    "coverage",
    "report",
    "communication",
    "postanalytics",
    "lung",
    "nsclc",
    "dna_ngs",
    "rna_ngs",
    "fusion"
  ],
  "LAB_POST_005": [
    "ngs",
    "coverage",
    "qc",
    "report",
    "orthogonal",
    "negative_result",
    "postanalytics"
  ],
  "LAB_DOC_002": [
    "ngs",
    "traceability",
    "documentation",
    "lims",
    "pipeline",
    "bioinformatics",
    "audit",
    "qm"
  ],
  "LAB_AUDIT_001": [
    "ngs",
    "sop",
    "competence",
    "audit",
    "documentation",
    "qm"
  ],
  "LAB_CAPA_001": [
    "pcr",
    "contamination",
    "negative_control",
    "capa",
    "qm",
    "qc",
    "run_release",
    "audit"
  ],
  "LAB_QM_001": [
    "sample_identity",
    "traceability",
    "preanalytics",
    "deviation",
    "qm",
    "patient_safety",
    "documentation"
  ],
  "LAB_LLM_001": [
    "ai",
    "llm",
    "sop",
    "documentation",
    "qm",
    "validation",
    "governance"
  ],
  "LAB_DIGI_001": [
    "digital_pathology",
    "wsi",
    "histology",
    "qc",
    "validation",
    "scanner"
  ],
  "LAB_DIGI_002": [
    "digital_pathology",
    "ai",
    "pdl1",
    "ihc",
    "validation",
    "qc",
    "bias",
    "governance",
    "lung",
    "nsclc"
  ],
  "LAB_DATA_001": [
    "privacy",
    "data_management",
    "ethics",
    "research",
    "patient_safety",
    "governance"
  ],
  "LAB_DATA_002": [
    "cybersecurity",
    "ngs",
    "data_management",
    "downtime",
    "archive",
    "qm"
  ],
  "LAB_LIMS_001": [
    "lims",
    "downtime",
    "data_management",
    "sample_identity",
    "traceability",
    "qm",
    "patient_safety"
  ],
  "RES_HYP_002": [
    "research",
    "hypothesis",
    "biomarker",
    "study_design",
    "cutoff",
    "endpoint",
    "validation",
    "statistics",
    "crc",
    "ihc",
    "stroma",
    "prognosis"
  ],
  "RES_OMICS_002": [
    "research",
    "omics",
    "rnaseq",
    "pathway",
    "stroma",
    "tumor_purity",
    "validation",
    "gyn",
    "ovary",
    "hgsoc",
    "fap",
    "caf",
    "resistance"
  ],
  "RES_OMICS_003": [
    "research",
    "omics",
    "hallmarks",
    "angiogenesis",
    "hypoxia",
    "emt",
    "immune_escape",
    "spatial",
    "hypothesis"
  ],
  "RES_IMM_001": [
    "research",
    "rnaseq",
    "immunotherapy",
    "resistance",
    "jak",
    "stat",
    "interferon",
    "spatial",
    "tme",
    "mechanism",
    "melanoma",
    "cd8"
  ],
  "RES_MOD_001": [
    "research",
    "cell_line",
    "model",
    "study_design",
    "controls",
    "reproducibility",
    "gyn",
    "ovary",
    "hgsoc",
    "brca",
    "brca1",
    "hrr"
  ],
  "RES_MOD_002": [
    "research",
    "organoid",
    "model",
    "study_design",
    "proof_of_concept",
    "resource"
  ],
  "RES_MOD_003": [
    "research",
    "organoid",
    "biobank",
    "model",
    "sop",
    "qc",
    "governance",
    "metadata",
    "crc"
  ],
  "RES_VAL_001": [
    "research",
    "gyn",
    "ovary",
    "hgsoc",
    "ccne1",
    "cnv",
    "rnaseq",
    "fish",
    "ihc",
    "pcr",
    "qpcr",
    "validation",
    "statistics",
    "cohort"
  ],
  "RES_VAL_002": [
    "research",
    "translational",
    "axl",
    "ihc",
    "tma",
    "organoid",
    "validation",
    "patient_material"
  ],
  "RES_ETH_002": [
    "research",
    "wes",
    "ngs",
    "brca",
    "brca2",
    "incidental_findings",
    "germline",
    "ethics",
    "consent",
    "governance",
    "chip"
  ],
  "RES_ETH_003": [
    "research",
    "ethics",
    "consent",
    "patient_safety",
    "rebiopsy",
    "omics",
    "material",
    "governance"
  ],
  "RES_DATA_001": [
    "research",
    "privacy",
    "data_management",
    "consent",
    "governance",
    "fair",
    "open_science",
    "genomics"
  ],
  "RES_AI_001": [
    "research",
    "ai",
    "digital_pathology",
    "bias",
    "validation",
    "statistics",
    "data_leakage",
    "calibration",
    "crc",
    "msi",
    "wsi"
  ],
  "RES_PM_001": [
    "research",
    "project_management",
    "data_management",
    "reproducibility",
    "provenance"
  ],
  "RES_PM_002": [
    "research",
    "project_management",
    "versioning",
    "git",
    "reproducibility"
  ],
  "RES_ROLE_001": [
    "research",
    "authorship",
    "governance",
    "teamwork",
    "publication",
    "credit",
    "icmje"
  ],
  "RES_GRANT_001": [
    "research",
    "project_management",
    "grant",
    "budget",
    "milestones",
    "teamwork",
    "lung",
    "nsclc",
    "immunotherapy",
    "resistance",
    "ihc",
    "rnaseq_expression",
    "validation"
  ],
  "RES_IMPL_001": [
    "research",
    "translational",
    "validation",
    "biomarker",
    "lung",
    "nsclc",
    "immunotherapy",
    "rnaseq_expression",
    "nanostring",
    "ffpe",
    "implementation",
    "rnaseq"
  ],
  "RES_TEAM_001": [
    "research",
    "teamwork",
    "communication",
    "project_management",
    "bioinformatics",
    "data_management",
    "lung",
    "nsclc",
    "immunotherapy"
  ],
  "MTB_COMPLEX_LUNG_001": [
    "lung",
    "nsclc",
    "sample_identity",
    "preanalytics",
    "material",
    "histology",
    "ihc",
    "capa",
    "qm",
    "ngs",
    "dna_ngs",
    "rna_ngs",
    "fish",
    "fusion",
    "targeted",
    "resistance",
    "egfr",
    "met",
    "cnv",
    "rebiopsy"
  ],
  "MTB_COMPLEX_MAMMA_001": [
    "gyn",
    "breast",
    "ihc",
    "fish",
    "her2",
    "erbb2",
    "er",
    "esr1",
    "ngs",
    "hrr",
    "brca",
    "liquid",
    "ctDNA",
    "preanalytics",
    "sample_tube",
    "resistance",
    "targeted",
    "endocrine"
  ],
  "MTB_COMPLEX_CRC_001": [
    "crc",
    "pcr",
    "qpcr",
    "ihc",
    "negative_control",
    "contamination",
    "capa",
    "qm",
    "ras",
    "braf",
    "mlh1",
    "methylation",
    "mmr",
    "msi",
    "lynch",
    "immunotherapy"
  ],
  "MTB_COMPLEX_OVAR_001": [
    "gyn",
    "ovary",
    "hgsoc",
    "material",
    "preanalytics",
    "histology",
    "ngs",
    "hrr",
    "hrd",
    "brca",
    "rad51c",
    "parp",
    "germline",
    "qc"
  ],
  "MTB_COMPLEX_CHOL_001": [
    "cholangio",
    "material",
    "preanalytics",
    "ngs",
    "rna_ngs",
    "fusion",
    "fgfr2",
    "ihc",
    "fap",
    "cd8",
    "research",
    "translational",
    "ethics",
    "study_design"
  ]
};
const ALIASES={"gyn":["gyn","gynäkologie","gynakologie","gynaekologie","gynäkologisch","gynäkologische onkologie","gyn-onko","gyn-onkologie","gyn oncology","gynecology","gynaecology","gynecological","gynaecological","gynecologic","gynaecologic","gynecologic oncology","gynaecological oncology","ginecologie","ginecologic","ginecología","ginecológico","gynécologie","gynécologique","гинекология","гинекологический","гінекологія","jinekoloji","jinekolojik","γυναικολογία","طب النساء","زنان","婦人科","부인과","妇科","婦人科腫瘍"],"breast":["mamma","mammakarzinom","mammacarcinom","brust","brustkrebs","senologie","mammary","breast cancer","breast carcinoma","cancer mamar","carcinom mamar","cáncer de mama","cancer du sein","рак молочной железы","meme kanseri","乳癌","유방암","乳腺癌","乳がん","乳腺"],"ovary":["ovar","ovarialkarzinom","ovarialkrebs","ovarial","ovarian","ovarian cancer","ovarian carcinoma","ovarian tumor","tubo-ovarian","ovarian tumour","eierstock","eierstockkrebs","cancer ovarian","carcinom ovarian","cáncer de ovario","cancer de l'ovaire","рак яичников","over kanseri","卵巣癌","난소암","卵巢癌","卵巣がん"],"hgsoc":["high grade serous","high-grade serous","high grade serous ovarian carcinoma","hochgradig serös","carcinom seros de grad înalt","高異型度漿液性癌","高異型度漿液性卵巣癌"],"endometrium":["endometriumkarzinom","endometrial","endometrial cancer","uterus","gebärmutter","gebarmutter","carcinom endometrial","cáncer de endometrio","cancer de l'endomètre","子宮内膜がん","子宮体がん","子宮内膜癌"],"lung":["lunge","lungenkrebs","lungenkarzinom","pulmonal","pulmonary","lung cancer","lung carcinoma","cancer pulmonar","cáncer de pulmón","cancer du poumon","рак лёгкого","akciğer kanseri","肺癌","폐암","肺がん","肺腫瘍"],"nsclc":["nichtkleinzellig","nicht-kleinzellig","non small cell lung cancer","non-small cell lung cancer","non-small-cell lung carcinoma","cancer pulmonar fără celule mici","nsclc","非小細胞肺がん","非小細胞肺癌"],"crc":["colon","colonkarzinom","kolonkarzinom","kolorektal","kolorektales karzinom","kolorektal karzinom","darmkrebs","dickdarm","colorectal","colorectal cancer","colon cancer","mcrc","colorectal carcinoma","carcinom colorectal","cáncer colorrectal","cancer colorectal","колоректальный рак","kolorektal kanser","大腸癌","대장암","结直肠癌","大腸がん","結腸直腸癌"],"prostate":["prostata","prostatakarzinom","prostatakrebs","prostatic","prostate cancer","mcrpc","carcinom de prostată","cáncer de próstata","cancer de la prostate","prostat kanseri","前立腺癌","전립선암","前列腺癌","前立腺がん"],"urology":["urologie","urologisch","urological","urologic","uro-onkologie","uro-oncology","urologie oncologică","泌尿器科","泌尿器腫瘍"],"kidney":["nierenkrebs","nierenzellkarzinom","niere","renal","renal cell carcinoma","rcc","ccrcc","renal cancer","carcinom renal","腎がん","腎癌","腎細胞癌"],"urothelial":["urothel","urothelkarzinom","blase","blasenkarzinom","bladder","bladder cancer","urothelial carcinoma","carcinom urotelial","尿路上皮癌","膀胱がん","膀胱癌"],"cholangio":["cholangiokarzinom","cholangiozellulär","cholangiozelluläres karzinom","cholangiocarcinoma","gallengang","gallengangskarzinom","biliary tract","bile duct cancer","colangiocarcinom","colangiocarcinoma","胆管癌","胆管がん","胆道癌"],"pancreas":["pankreas","pankreaskarzinom","bauchspeicheldrüse","pancreatic","pancreatic cancer","pdac","pancreatic adenocarcinoma","cancer pancreatic","膵がん","膵癌"],"neuro":["zns","cns","neuropathologie","neuropathology","neuroonkologie","neuro-oncology","neurooncology","brain tumor","brain tumour","hirntumor","tumori cerebrale","神経病理","中枢神経系"],"glioblastoma":["glioblastom","gbm","glioblastom multiforme","膠芽腫","グリオブラストーマ"],"glioma":["gliom","astrozytom","astrocytoma","神経膠腫","グリオーマ","星細胞腫"],"hematology":["hämatologie","haematology","hematologisch","hämatologisch","hematologic","haematological","leukämie","leukaemie","leukemia","leukaemia","hematologie","leucemie","hematología","hématologie","гематология","hematoloji","血液腫瘍","혈액암","血液肿瘤","血液学"],"aml":["akute myeloische leukämie","acute myeloid leukemia","acute myeloid leukaemia","急性骨髄性白血病"],"mds":["myelodysplasie","myelodysplastische neoplasie","myelodysplastic syndrome","骨髄異形成症候群","骨髄異形成腫瘍"],"sarcoma":["sarkom","sarkome","sarcomas","肉腫"],"gist":["gastrointestinaler stromatumor","gastrointestinal stromal tumor","gastrointestinal stromal tumour","消化管間質腫瘍"],"melanoma":["melanom","malignes melanom","schwarzer hautkrebs","悪性黒色腫","メラノーマ"],"pcr":["polymerase chain reaction","polymerase-kettenreaktion","polymerase kettenreaktion","reacție de polimerizare în lanț","reacción en cadena de la polimerasa","réaction en chaîne par polymérase","пцр","полимеразная цепная реакция","pzr","폴리메라아제 연쇄 반응","聚合酶链式反应","ポリメラーゼ連鎖反応"],"qpcr":["real-time pcr","real time pcr","realtime pcr","quantitative pcr","quantitative polymerase chain reaction","rt qpcr","rt-qpcr","リアルタイムPCR","定量PCR"],"dpcr":["digital pcr","digitale pcr","ddpcr","droplet digital pcr","デジタルPCR","ドロップレットデジタルPCR"],"ngs":["next generation sequencing","next-generation sequencing","sequenzierung","sequencing","hochdurchsatzsequenzierung","massively parallel sequencing","secvențiere de generație următoare","secuenciación de nueva generación","séquençage de nouvelle génération","секвенирование нового поколения","次世代シーケンシング","차세대 염기서열 분석","二代测序","次世代シークエンシング"],"dna_ngs":["dna ngs","dna panel","dna sequencing","dna-sequenzierung","adn ngs","DNAパネル","DNAシーケンシング"],"rna_ngs":["rna ngs","rna panel","rna fusion","rna fusionen","rna fusions","rna sequencing","rna-sequenzierung","arn ngs","RNAパネル","RNAシーケンシング"],"rnaseq":["rna seq","rna-seq","transcriptomics","transkriptomik","rna sequencing","secvențiere arn","RNAシークエンス","トランスクリプトミクス"],"rnaseq_expression":["rna expression","rna-expression","genexpression","gene expression","expression profiling","transkriptionsprofil","遺伝子発現","RNA発現"],"wes":["exomsequenzierung","whole exome sequencing","whole-exome sequencing","全エクソームシーケンシング","エクソーム解析"],"fish":["fish analyse","fluoreszenz in situ hybridisierung","fluorescence in situ hybridization","fluorescence in situ hybridisation","ish","in situ hybridisierung","in situ hybridization","cish","蛍光in situハイブリダイゼーション","蛍光インサイチューハイブリダイゼーション"],"ihc":["immunhistochemie","immunhistochemisch","immunohistochemistry","immunohistochemical","immunohistochemie","imunohistochimie","inmunohistoquímica","immunohistochimie","игх","免疫組織化学","면역조직화학","免疫组化","免疫染色"],"histology":["histo","histologie","he","h&e","h-e","hematoxylin eosin","hämatoxylin eosin","histopathology","histopathologie","histopatologie","組織診","組織学","HE染色"],"liquid":["liquid biopsy","liquid-biopsy","flüssigbiopsie","liquid biopsie","biopsie lichidă","biopsia líquida","biopsie liquide","жидкостная биопсия","sıvı biyopsi","リキッドバイオプシー","액체 생검","液体活检","液体生検"],"ctDNA":["ct dna","ct-dna","circulating tumor dna","circulating tumour dna","zirkulierende tumor dna","循環腫瘍DNA"],"methylation":["methylierung","promotor methylierung","promoter methylation","metilare","metilación","méthylation","метилирование","メチル化","プロモーターメチル化"],"methylome":["methylom","methylierungsclassifier","methylation classifier","methylation profiling","methylation array","methylierungsprofil","methylierungsarray","メチローム","メチル化分類"],"bisulfite":["bisulfit","bisulfit pcr","bisulfite pcr","bisulfit conversion","バイサルファイト","亜硫酸水素塩"],"fusion":["fusionen","fusions","genfusion","gene fusion","rearrangement","rearrangements","fusionsdiagnostik","translokation","translocation","遺伝子融合","融合遺伝子","融合","RNA融合","RNA 融合"],"cnv":["copy number","copy number variation","copy number alterations","kopienzahl","kopienzahlveränderung","amplifikation","amplification","コピー数変化","コピー数異常"],"low_vaf":["low vaf","niedrige vaf","variant allele fraction","variantenallelfrequenz","低VAF","バリアントアレル頻度"],"negative_result":["negativbefund","false negative","falsch negativ","negativer befund","negative finding","wildtype","wildtyp","陰性所見","偽陰性"],"variant_classification":["variantenklassifikation","variant interpretation","variantenbewertung","variantenkuratierung","variant curation","pathogenicity","pathogenität","バリアント分類","変異解釈"],"vus":["variante unklarer signifikanz","variant of uncertain significance","variant of unknown significance","意義不明バリアント","意義不明変異"],"germline":["keimbahn","keimbahndiagnostik","keimbahnabklärung","humangenetik","hereditär","familienanamnese","hereditary","genetic counselling","genetic counseling","germline testing","genetic assessment","genetică medicală","生殖細胞系列","生殖細胞系列変異"],"tumor_only":["tumour only","tumor-only","tumor only","tumour-only","腫瘍単独"],"hrr":["homologe rekombination","homologous recombination repair","dna repair","dna-reparatur","相同組換え修復","DNA修復"],"hrd":["homologe rekombinationsdefizienz","homologous recombination deficiency","genomic scar","genomische narbe","相同組換え修復欠損","相同組換え修復不全"],"parp":["parp inhibitor","parp-inhibitor","parpi","parp hemmung","PARP阻害剤","PARP阻害薬"],"brca":["brca1/2","brca genes","brca-gene","BRCA遺伝子"],"pdl1":["pd-l1","pd l1","cd274","PD-L1"],"erbb2":["erbb-2","her2/neu","ERBB2"],"her2":["her-2","her 2","her2 low","her2-low","HER2低発現"],"mmr":["mismatch repair","mismatch-reparatur","dmmr","pmmr","mmr ihc","ミスマッチ修復"],"msi":["mikrosatelliteninstabilität","mikrosatelliteninstabilitaet","microsatellite instability","msi-h","msi high","mss","msi-high","マイクロサテライト不安定性"],"lynch":["lynch syndrome","lynch syndrom","lynch-syndrom","hnpcc","sindrom lynch","リンチ症候群"],"tmb":["tumor mutational burden","tumour mutational burden","tumormutationslast","mutationslast","腫瘍遺伝子変異量","腫瘍変異負荷"],"ras":["extended ras","ras status","RAS検査"],"braf":["braf v600","braf v600e","BRAF変異"],"idh":["idh1","idh2","idh1 r132h","IDH変異"],"er":["östrogenrezeptor","estrogen receptor","oestrogen receptor","エストロゲン受容体"],"tils":["til","tumorinfiltrierende lymphozyten","tumor infiltrating lymphocytes","tumour infiltrating lymphocytes","腫瘍浸潤リンパ球"],"caf":["karzinomassoziierte fibroblasten","cancer associated fibroblasts","cancer-associated fibroblasts","がん関連線維芽細胞"],"tme":["tumormikromilieu","tumor microenvironment","tumour microenvironment","tumormikroumgebung","mikroumgebung","腫瘍微小環境"],"immune_escape":["immune escape","immunevasion","immunescape","immune exclusion","immun-escape","immunflucht","immune evasion","免疫逃避","免疫排除"],"immunotherapy":["immuntherapie","immun checkpoint","checkpoint inhibition","checkpoint inhibitor","ici","io","immune checkpoint","imunoterapie","inmunoterapia","immunothérapie","免疫療法","免疫チェックポイント阻害"],"targeted":["zielgerichtete therapie","targeted therapy","precision oncology","präzisionsonkologie","tki","tyrosinkinaseinhibitor","分子標的治療","プレシジョンオンコロジー"],"predictive":["prädiktiv","praediktiv","prädiktion","prädiktive diagnostik","predictive diagnostics","predictive biomarker","diagnostică predictivă","治療効果予測","予測的バイオマーカー"],"resistance":["resistenz","therapieresistenz","resistance mechanisms","progression","resistenzdiagnostik","薬剤耐性","治療抵抗性"],"endocrine":["endokrin","endokrine therapie","endocrine therapy","hormontherapie","内分泌療法","ホルモン療法"],"prognosis":["prognose","prognostik","prognostic","prognostic biomarker","予後","予後マーカー"],"preanalytics":["präanalytik","praeanalytik","präanalytisch","preanalytics","pre-analytics","preanalytical","preanalitică","pré-analytique","preanalítica","前分析","分析前工程"],"postanalytics":["postanalytik","post-analytics","postanalytical","後分析","分析後工程"],"material":["materialschutz","materialauswahl","material budget","materialbudget","material stewardship","tissue stewardship","tissue conservation","gewebeschonung","probenmaterial","検体選択","検体保護"],"sample_identity":["probenidentität","probenverwechslung","probensicherheit","probenidentifikation","sample identification","specimen identity","patientenidentität","patient identification","検体識別","検体取り違え"],"sample_tube":["röhrchen","roehren","blutröhrchen","edta","collection tube","blood tube","採血管","採血チューブ"],"rebiopsy":["rebiopsie","erneute biopsie","repeat biopsy","new biopsy","再生検"],"ffpe":["paraffin","formalin fixed paraffin embedded","paraffinblock","ホルマリン固定パラフィン包埋"],"decalcification":["entkalkung","dekalzifizierung","decalcified","脱灰"],"artifact":["artefakt","artefakte","artefact","artifacts","artefacts","desaminierung","deamination","アーティファクト"],"qc":["qualitätskontrolle","qualitaetskontrolle","quality control","kontrolle qualität","controle de calitate","controlul calității","contrôle qualité","control de calidad","品質管理","精度管理"],"qm":["qualitätsmanagement","qualitaetsmanagement","quality management","qms","managementul calității","品質マネジメント","品質保証"],"capa":["corrective and preventive action","korrekturmaßnahme","korrekturmassnahme","vorbeugemaßnahme","是正予防措置","是正措置"],"negative_control":["negativkontrolle","negative control","ntc","no template control","no-template control","陰性対照"],"positive_control":["positivkontrolle","positive control","陽性対照"],"contamination":["kontamination","carryover","carry-over","cross contamination","kreuzkontamination","コンタミネーション","汚染"],"run_release":["run freigabe","run-freigabe","run sperren","run hold","run release","befundfreigabe","ラン承認"],"inhibition":["inhibierung","inhibitoren","pcr inhibition","阻害"],"extraction":["extraktion","nukleinsäureextraktion","nucleic acid extraction","核酸抽出","抽出"],"coverage":["abdeckung","sequenziertiefe","sequencing depth","read depth","coverage gap","coverage lücke","カバレッジ","リード深度"],"duplicates":["deduplikation","deduplication","duplicate rate","duplikate","重複リード","重複除去"],"lod":["nachweisgrenze","limit of detection","detection limit","検出限界"],"sensitivity":["sensitivität","analytische sensitivität","analytical sensitivity","分析感度","感度"],"assay_design":["testdesign","assay design","assaywahl","methodenwahl","method selection","検査設計","検査法選択"],"orthogonal":["orthogonal confirmation","orthogonale bestätigung","bestätigungsdiagnostik","confirmation assay","別法確認","直交的確認"],"lot":["kit lot","chargenwechsel","charge","chargenverifizierung","lot verification","ロット","ロット変更"],"verification":["verifizierung","verifikation","検証","ベリフィケーション"],"validation":["validierung","validierungskohorte","validieren","analytical validation","clinical validation","analytische validierung","klinische validierung","妥当性確認","バリデーション"],"traceability":["rückverfolgbarkeit","rueckverfolgbarkeit","traceability","audit trail","トレーサビリティ"],"documentation":["dokumentation","dokumentieren","laborbuch","lab notebook","文書化","記録"],"audit":["auditing","akkreditierung","accreditation","監査","認定"],"sop":["arbeitsanweisung","standard operating procedure","standardarbeitsanweisung","標準作業手順書"],"competence":["kompetenz","kompetenznachweis","schulung","力量","能力評価","教育訓練"],"deviation":["abweichung","near miss","beinahefehler","deviation management","逸脱","ヒヤリハット"],"patient_safety":["patientensicherheit","patient safety","患者安全"],"report":["befund","befundung","befundinterpretation","reporting","検査報告書","所見","報告"],"pipeline":["auswertepipeline","bioinformatics pipeline","解析パイプライン"],"bioinformatics":["bioinformatik","bioinformatisch","computational biology","bioinformatică","バイオインフォマティクス"],"database":["datenbank","datenbanken","database version","データベース"],"versioning":["versionierung","versionskontrolle","version control","バージョン管理"],"change_control":["change control","änderungskontrolle","änderungsmanagement","変更管理"],"lims":["lis","laborinformationssystem","laboratory information system","laboratory information management system","検査情報システム"],"data_management":["datenmanagement","datenorganisation","data management","datenstruktur","データ管理"],"privacy":["datenschutz","datenminimierung","data protection","pseudonymisierung","pseudonymisation","pseudonymization","gdpr","dsgvo","データ保護","個人情報保護","仮名化"],"cybersecurity":["it sicherheit","it-sicherheit","cybersicherheit","ransomware","computer security","サイバーセキュリティ"],"downtime":["ausfall","notbetrieb","downtime mode","システム停止"],"ai":["ki","künstliche intelligenz","kuenstliche intelligenz","artificial intelligence","machine learning","ml","ia","inteligență artificială","人工知能"],"llm":["large language model","sprachmodell","generative ai","generative ki","大規模言語モデル","生成AI"],"digital_pathology":["digitalpathologie","digitale pathologie","digital pathology","pathologie digitală","デジタル病理"],"wsi":["whole slide imaging","whole-slide imaging","slide scan","digital slide","全スライド画像"],"bias":["verzerrung","selection bias","sampling bias","domain shift","バイアス"],"data_leakage":["datenleck","data leakage","leakage","データ漏洩","データリーケージ"],"research":["forschung","wissenschaft","research methodology","cercetare","investigación","recherche","研究","科学"],"hypothesis":["hypothese","hypothesen","hypothesenbildung","research question","forschungsfrage","仮説","研究課題"],"study_design":["studiendesign","versuchsdesign","experimental design","study design","studienplanung","研究デザイン","実験計画"],"pico":["peco","PICO"],"statistics":["statistik","biostatistik","biostatistics","statistical analysis","statistische analyse","統計","生物統計"],"data_fishing":["p hacking","harking","multiple testing","multiples testen","多重検定","pハッキング"],"reproducibility":["reproduzierbarkeit","reproducibility","再現性"],"omics":["omik","omics analysis","オミクス"],"multiomics":["multi omics","multi-omics","multiomik","マルチオミクス"],"deg":["differential expression","differentiell exprimierte gene","degs","発現変動遺伝子"],"pathway":["pathways","signalweg","signalwege","signaling pathway","signalling pathway","シグナル伝達経路"],"spatial":["spatial omics","räumlich","raumlich","räumliche omik","spatial transcriptomics","空間オミクス","空間解析"],"model":["modell","modelle","modellpassung","preclinical model","präklinisches modell","モデル"],"cell_line":["zelllinie","zelllinien","cell lines","細胞株"],"organoid":["organoide","organoids","pdo","patient derived organoid","オルガノイド"],"biobank":["biobanking","bioprobenbank","バイオバンク"],"controls":["kontrollgruppen","control group","kontrollversuche","対照群"],"biomarker":["marker","biomarkerentwicklung","biomarker development","バイオマーカー"],"cutoff":["cut off","cut-off","schwellenwert","threshold","閾値","カットオフ"],"endpoint":["endpunkt","endpunkte","outcome","エンドポイント","アウトカム"],"cohort":["kohorte","kohorten","patient cohort","コホート"],"evidence":["evidenz","evidenzbewertung","literaturbewertung","evidence assessment","エビデンス","根拠"],"ethics":["ethik","ethikkommission","ethics committee","ethikantrag","ethics application","倫理","倫理審査委員会"],"consent":["einwilligung","aufklärung","informed consent","broad consent","インフォームドコンセント","同意"],"incidental_findings":["nebenbefund","nebenbefunde","incidental finding","return of results","zusatzbefund","偶発的所見","二次的所見"],"governance":["research governance","verantwortung","accountability","compliance","ガバナンス"],"translational":["translation","translationale forschung","translational research","translational oncology","橋渡し研究","トランスレーショナル研究"],"implementation":["implementierung","routineimplementierung","klinische implementierung","clinical implementation","臨床実装","導入"],"project_management":["projektmanagement","projektplanung","project planning","project management","プロジェクト管理"],"grant":["drittmittel","förderung","förderantrag","grants","funding","grant application","研究助成","助成金"],"budget":["kosten","finanzierung","costs","予算","費用"],"milestones":["meilensteine","arbeitspakete","work packages","マイルストーン"],"teamwork":["team","teamarbeit","interdisziplinär","interdisciplinary","rollenverteilung","チームワーク","学際的連携"],"authorship":["autorenschaft","autorschaft","author contributions","著者資格","著者貢献"],"credit":["credit taxonomy","contributor roles","CRediT分類"],"publication":["publikation","submission","manuscript","論文発表","出版"],"fair":["fair data","FAIR原則"],"open_science":["open science","open data","data sharing","オープンサイエンス","データ共有"],"clinical_trial":["studie","klinische studie","clinical study","clinical trials","臨床試験","臨床研究"],"angiogenesis":["angiogenese","gefäßneubildung","vascularization","血管新生"],"invasion":["invasionsfront","invasivität","invasive growth","浸潤","浸潤先進部"],"tumor_budding":["tumour budding","tumorbudding","budding","腫瘍簇出","腫瘍出芽"],"emt":["epithelial mesenchymal transition","epithelial-mesenchymal transition","epithelial mesenchymale transition","上皮間葉転換"],"hallmarks":["hallmarks of cancer","krebs hallmarks","がんの特性","がんのホールマーク"],"hypoxia":["hypoxie","低酸素"],"stroma":["stromal","stromabarriere","stromal barrier","間質","間質性バリア"],"tumor_purity":["tumour purity","tumorzellgehalt","tumoranteil","腫瘍純度","腫瘍細胞含有率"],"clonal_hematopoiesis":["klonale hämatopoese","clonal haematopoiesis","clonal hematopoiesis","クローン性造血"],"genomic_instability":["genomische instabilität","genomic instability","ゲノム不安定性"],"therapy_related":["therapieassoziiert","therapieassoziierte","therapy related","post cytotoxic therapy","治療関連"],"integrated_diagnosis":["integrierte diagnose","integrated diagnosis","統合診断"],"response":["therapieansprechen","pseudoresponse","treatment response","治療反応"],"transformation":["histologische transformation","histologic transformation","small cell transformation","kleinzellige transformation","組織型転換"],"radiology":["radiologie","ct","mrt","mri","放射線画像","画像診断"],"resource":["ressourcen","ressourcenschonung","資源","資源管理"],"communication":["kommunikation","mtb kommunikation","befundkommunikation","コミュニケーション","所見伝達"],"patient_material":["patientenmaterial","patient tissue","患者由来検体"],"proof_of_concept":["proof of concept","machbarkeitsnachweis","概念実証","実現可能性"],"imt":["inflammatorischer myofibroblastischer tumor","inflammatory myofibroblastic tumor","inflammatory myofibroblastic tumour","炎症性筋線維芽細胞腫瘍"],"hgap":["high-grade astrocytoma with piloid features","hochgradiges astrozytom mit piloiden merkmalen","毛様突起性特徴を伴う高悪性度星細胞腫"],"msh2":["msh-2","MSH2"],"msh6":["msh-6","MSH6"]};
const normalize=s=>String(s??'').toLocaleLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/ß/g,'ss').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const index=new Map(),caseSets=new Map();
for(const [id,concepts] of Object.entries(CASE_CONCEPTS)){
  const set=new Set(concepts);
  caseSets.set(id,set);
  Object.freeze(concepts);
  for(const key of set){
    for(const alias of [key,...(ALIASES[key]||[])]){
      const normalized=normalize(alias);
      if(!normalized)continue;
      if(!index.has(normalized))index.set(normalized,new Set());
      index.get(normalized).add(key);
    }
  }
}
const longestAlias=Math.max(1,...[...index.keys()].map(k=>k.split(' ').length));
function matches(c,query){
  const q=normalize(query);
  if(!q||!c)return false;
  const id=c.base_id||String(c.id||'').replace(/_v\d.*$/,'');
  const set=caseSets.get(id);
  if(!set)return false;
  // Exact aliases first. Then support AND combinations of concepts, including
  // multi-word aliases such as "liquid biopsy" or "breast cancer".
  const words=q.split(' ');
  if(words.length>32)return false; // limit work on pasted prose; literal search is unaffected
  const reachable=new Array(words.length+1).fill(false);reachable[0]=true;
  for(let i=0;i<words.length;i++){
    if(!reachable[i])continue;
    for(let j=i+1;j<=Math.min(words.length,i+longestAlias);j++){
      const concepts=index.get(words.slice(i,j).join(' '));
      if(concepts&&[...concepts].some(k=>set.has(k)))reachable[j]=true;
    }
  }
  return reachable[words.length];
}
root.MolPathCaseKeywords76=Object.freeze({
 version:'DOT76',count:caseSets.size,conceptCount:new Set(Object.values(CASE_CONCEPTS).flat()).size,
 aliasCount:index.size,matches,keywords:c=>Object.freeze([...(caseSets.get(c?.base_id||String(c?.id||'').replace(/_v\d.*$/,''))||[])])
});
})(window);
