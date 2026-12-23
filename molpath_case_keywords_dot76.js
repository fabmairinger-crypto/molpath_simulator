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
const ALIASES={
  "gyn": [
    "gyn",
    "gynäkologie",
    "gynakologie",
    "gynaekologie",
    "gynäkologisch",
    "gynäkologische onkologie",
    "gyn-onko",
    "gyn-onkologie",
    "gyn oncology",
    "gynecology",
    "gynaecology",
    "gynecological",
    "gynaecological",
    "gynecologic",
    "gynaecologic",
    "gynecologic oncology",
    "gynaecological oncology",
    "ginecologie",
    "ginecologic",
    "ginecología",
    "ginecológico",
    "gynécologie",
    "gynécologique",
    "гинекология",
    "гинекологический",
    "гінекологія",
    "jinekoloji",
    "jinekolojik",
    "γυναικολογία",
    "طب النساء",
    "زنان",
    "婦人科",
    "부인과",
    "妇科"
  ],
  "breast": [
    "mamma",
    "mammakarzinom",
    "mammacarcinom",
    "brust",
    "brustkrebs",
    "senologie",
    "mammary",
    "breast cancer",
    "breast carcinoma",
    "cancer mamar",
    "carcinom mamar",
    "cáncer de mama",
    "cancer du sein",
    "рак молочной железы",
    "meme kanseri",
    "乳癌",
    "유방암",
    "乳腺癌"
  ],
  "ovary": [
    "ovar",
    "ovarialkarzinom",
    "ovarialkrebs",
    "ovarial",
    "ovarian",
    "ovarian cancer",
    "ovarian carcinoma",
    "ovarian tumor",
    "tubo-ovarian",
    "ovarian tumour",
    "eierstock",
    "eierstockkrebs",
    "cancer ovarian",
    "carcinom ovarian",
    "cáncer de ovario",
    "cancer de l'ovaire",
    "рак яичников",
    "over kanseri",
    "卵巣癌",
    "난소암",
    "卵巢癌"
  ],
  "hgsoc": [
    "high grade serous",
    "high-grade serous",
    "high grade serous ovarian carcinoma",
    "hochgradig serös",
    "carcinom seros de grad înalt"
  ],
  "endometrium": [
    "endometriumkarzinom",
    "endometrial",
    "endometrial cancer",
    "uterus",
    "gebärmutter",
    "gebarmutter",
    "carcinom endometrial",
    "cáncer de endometrio",
    "cancer de l'endomètre"
  ],
  "lung": [
    "lunge",
    "lungenkrebs",
    "lungenkarzinom",
    "pulmonal",
    "pulmonary",
    "lung cancer",
    "lung carcinoma",
    "cancer pulmonar",
    "cáncer de pulmón",
    "cancer du poumon",
    "рак лёгкого",
    "akciğer kanseri",
    "肺癌",
    "폐암",
    "肺癌"
  ],
  "nsclc": [
    "nichtkleinzellig",
    "nicht-kleinzellig",
    "non small cell lung cancer",
    "non-small cell lung cancer",
    "non-small-cell lung carcinoma",
    "cancer pulmonar fără celule mici",
    "nsclc"
  ],
  "crc": [
    "colon",
    "colonkarzinom",
    "kolonkarzinom",
    "kolorektal",
    "kolorektales karzinom",
    "kolorektal karzinom",
    "darmkrebs",
    "dickdarm",
    "colorectal",
    "colorectal cancer",
    "colon cancer",
    "mcrc",
    "colorectal carcinoma",
    "carcinom colorectal",
    "cáncer colorrectal",
    "cancer colorectal",
    "колоректальный рак",
    "kolorektal kanser",
    "大腸癌",
    "대장암",
    "结直肠癌"
  ],
  "prostate": [
    "prostata",
    "prostatakarzinom",
    "prostatakrebs",
    "prostatic",
    "prostate cancer",
    "mcrpc",
    "carcinom de prostată",
    "cáncer de próstata",
    "cancer de la prostate",
    "prostat kanseri",
    "前立腺癌",
    "전립선암",
    "前列腺癌"
  ],
  "urology": [
    "urologie",
    "urologisch",
    "urological",
    "urologic",
    "uro-onkologie",
    "uro-oncology",
    "urologie oncologică"
  ],
  "kidney": [
    "nierenkrebs",
    "nierenzellkarzinom",
    "niere",
    "renal",
    "renal cell carcinoma",
    "rcc",
    "ccrcc",
    "renal cancer",
    "carcinom renal"
  ],
  "urothelial": [
    "urothel",
    "urothelkarzinom",
    "blase",
    "blasenkarzinom",
    "bladder",
    "bladder cancer",
    "urothelial carcinoma",
    "carcinom urotelial"
  ],
  "cholangio": [
    "cholangiokarzinom",
    "cholangiozellulär",
    "cholangiozelluläres karzinom",
    "cholangiocarcinoma",
    "gallengang",
    "gallengangskarzinom",
    "biliary tract",
    "bile duct cancer",
    "colangiocarcinom",
    "colangiocarcinoma"
  ],
  "pancreas": [
    "pankreas",
    "pankreaskarzinom",
    "bauchspeicheldrüse",
    "pancreatic",
    "pancreatic cancer",
    "pdac",
    "pancreatic adenocarcinoma",
    "cancer pancreatic"
  ],
  "neuro": [
    "zns",
    "cns",
    "neuropathologie",
    "neuropathology",
    "neuroonkologie",
    "neuro-oncology",
    "neurooncology",
    "brain tumor",
    "brain tumour",
    "hirntumor",
    "tumori cerebrale"
  ],
  "glioblastoma": [
    "glioblastom",
    "gbm",
    "glioblastom multiforme"
  ],
  "glioma": [
    "gliom",
    "astrozytom",
    "astrocytoma"
  ],
  "hematology": [
    "hämatologie",
    "haematology",
    "hematologisch",
    "hämatologisch",
    "hematologic",
    "haematological",
    "leukämie",
    "leukaemie",
    "leukemia",
    "leukaemia",
    "hematologie",
    "leucemie",
    "hematología",
    "hématologie",
    "гематология",
    "hematoloji",
    "血液腫瘍",
    "혈액암",
    "血液肿瘤"
  ],
  "aml": [
    "akute myeloische leukämie",
    "acute myeloid leukemia",
    "acute myeloid leukaemia"
  ],
  "mds": [
    "myelodysplasie",
    "myelodysplastische neoplasie",
    "myelodysplastic syndrome"
  ],
  "sarcoma": [
    "sarkom",
    "sarkome",
    "sarcomas"
  ],
  "gist": [
    "gastrointestinaler stromatumor",
    "gastrointestinal stromal tumor",
    "gastrointestinal stromal tumour"
  ],
  "melanoma": [
    "melanom",
    "malignes melanom",
    "schwarzer hautkrebs"
  ],
  "pcr": [
    "polymerase chain reaction",
    "polymerase-kettenreaktion",
    "polymerase kettenreaktion",
    "reacție de polimerizare în lanț",
    "reacción en cadena de la polimerasa",
    "réaction en chaîne par polymérase",
    "пцр",
    "полимеразная цепная реакция",
    "pzr",
    "폴리메라아제 연쇄 반응",
    "聚合酶链式反应"
  ],
  "qpcr": [
    "real-time pcr",
    "real time pcr",
    "realtime pcr",
    "quantitative pcr",
    "quantitative polymerase chain reaction",
    "rt qpcr",
    "rt-qpcr"
  ],
  "dpcr": [
    "digital pcr",
    "digitale pcr",
    "ddpcr",
    "droplet digital pcr"
  ],
  "ngs": [
    "next generation sequencing",
    "next-generation sequencing",
    "sequenzierung",
    "sequencing",
    "hochdurchsatzsequenzierung",
    "massively parallel sequencing",
    "secvențiere de generație următoare",
    "secuenciación de nueva generación",
    "séquençage de nouvelle génération",
    "секвенирование нового поколения",
    "次世代シーケンシング",
    "차세대 염기서열 분석",
    "二代测序"
  ],
  "dna_ngs": [
    "dna ngs",
    "dna panel",
    "dna sequencing",
    "dna-sequenzierung",
    "adn ngs"
  ],
  "rna_ngs": [
    "rna ngs",
    "rna panel",
    "rna fusion",
    "rna fusionen",
    "rna fusions",
    "rna sequencing",
    "rna-sequenzierung",
    "arn ngs"
  ],
  "rnaseq": [
    "rna seq",
    "rna-seq",
    "transcriptomics",
    "transkriptomik",
    "rna sequencing",
    "secvențiere arn"
  ],
  "rnaseq_expression": [
    "rna expression",
    "rna-expression",
    "genexpression",
    "gene expression",
    "expression profiling",
    "transkriptionsprofil"
  ],
  "wes": [
    "exomsequenzierung",
    "whole exome sequencing",
    "whole-exome sequencing"
  ],
  "fish": [
    "fish analyse",
    "fluoreszenz in situ hybridisierung",
    "fluorescence in situ hybridization",
    "fluorescence in situ hybridisation",
    "ish",
    "in situ hybridisierung",
    "in situ hybridization",
    "cish"
  ],
  "ihc": [
    "immunhistochemie",
    "immunhistochemisch",
    "immunohistochemistry",
    "immunohistochemical",
    "immunohistochemie",
    "imunohistochimie",
    "inmunohistoquímica",
    "immunohistochimie",
    "игх",
    "免疫組織化学",
    "면역조직화학",
    "免疫组化"
  ],
  "histology": [
    "histo",
    "histologie",
    "he",
    "h&e",
    "h-e",
    "hematoxylin eosin",
    "hämatoxylin eosin",
    "histopathology",
    "histopathologie",
    "histopatologie",
    "histologie"
  ],
  "liquid": [
    "liquid biopsy",
    "liquid-biopsy",
    "flüssigbiopsie",
    "liquid biopsie",
    "biopsie lichidă",
    "biopsia líquida",
    "biopsie liquide",
    "жидкостная биопсия",
    "sıvı biyopsi",
    "リキッドバイオプシー",
    "액체 생검",
    "液体活检"
  ],
  "ctDNA": [
    "ct dna",
    "ct-dna",
    "circulating tumor dna",
    "circulating tumour dna",
    "zirkulierende tumor dna"
  ],
  "methylation": [
    "methylierung",
    "promotor methylierung",
    "promoter methylation",
    "metilare",
    "metilación",
    "méthylation",
    "метилирование"
  ],
  "methylome": [
    "methylom",
    "methylierungsclassifier",
    "methylation classifier",
    "methylation profiling",
    "methylation array",
    "methylierungsprofil",
    "methylierungsarray"
  ],
  "bisulfite": [
    "bisulfit",
    "bisulfit pcr",
    "bisulfite pcr",
    "bisulfit conversion"
  ],
  "fusion": [
    "fusionen",
    "fusions",
    "genfusion",
    "gene fusion",
    "rearrangement",
    "rearrangements",
    "fusionsdiagnostik",
    "translokation",
    "translocation"
  ],
  "cnv": [
    "copy number",
    "copy number variation",
    "copy number alterations",
    "kopienzahl",
    "kopienzahlveränderung",
    "amplifikation",
    "amplification"
  ],
  "low_vaf": [
    "low vaf",
    "niedrige vaf",
    "variant allele fraction",
    "variantenallelfrequenz"
  ],
  "negative_result": [
    "negativbefund",
    "false negative",
    "falsch negativ",
    "negativer befund",
    "negative finding",
    "wildtype",
    "wildtyp"
  ],
  "variant_classification": [
    "variantenklassifikation",
    "variant interpretation",
    "variantenbewertung",
    "variantenkuratierung",
    "variant curation",
    "pathogenicity",
    "pathogenität"
  ],
  "vus": [
    "variante unklarer signifikanz",
    "variant of uncertain significance",
    "variant of unknown significance"
  ],
  "germline": [
    "keimbahn",
    "keimbahndiagnostik",
    "keimbahnabklärung",
    "humangenetik",
    "hereditär",
    "familienanamnese",
    "hereditary",
    "genetic counselling",
    "genetic counseling",
    "germline testing",
    "genetic assessment",
    "genetică medicală"
  ],
  "tumor_only": [
    "tumour only",
    "tumor-only",
    "tumor only",
    "tumour-only"
  ],
  "hrr": [
    "homologe rekombination",
    "homologous recombination repair",
    "dna repair",
    "dna-reparatur"
  ],
  "hrd": [
    "homologe rekombinationsdefizienz",
    "homologous recombination deficiency",
    "genomic scar",
    "genomische narbe"
  ],
  "parp": [
    "parp inhibitor",
    "parp-inhibitor",
    "parpi",
    "parp hemmung"
  ],
  "brca": [
    "brca1/2",
    "brca genes",
    "brca-gene"
  ],
  "pdl1": [
    "pd-l1",
    "pd l1",
    "cd274"
  ],
  "erbb2": [
    "erbb-2",
    "her2/neu"
  ],
  "her2": [
    "her-2",
    "her 2",
    "her2 low",
    "her2-low"
  ],
  "mmr": [
    "mismatch repair",
    "mismatch-reparatur",
    "dmmr",
    "pmmr",
    "mmr ihc"
  ],
  "msi": [
    "mikrosatelliteninstabilität",
    "mikrosatelliteninstabilitaet",
    "microsatellite instability",
    "msi-h",
    "msi high",
    "mss",
    "msi-high"
  ],
  "lynch": [
    "lynch syndrome",
    "lynch syndrom",
    "lynch-syndrom",
    "hnpcc",
    "sindrom lynch"
  ],
  "tmb": [
    "tumor mutational burden",
    "tumour mutational burden",
    "tumormutationslast",
    "mutationslast"
  ],
  "ras": [
    "extended ras",
    "ras status"
  ],
  "braf": [
    "braf v600",
    "braf v600e"
  ],
  "idh": [
    "idh1",
    "idh2",
    "idh1 r132h"
  ],
  "er": [
    "östrogenrezeptor",
    "estrogen receptor",
    "oestrogen receptor"
  ],
  "tils": [
    "til",
    "tumorinfiltrierende lymphozyten",
    "tumor infiltrating lymphocytes",
    "tumour infiltrating lymphocytes"
  ],
  "caf": [
    "karzinomassoziierte fibroblasten",
    "cancer associated fibroblasts",
    "cancer-associated fibroblasts"
  ],
  "tme": [
    "tumormikromilieu",
    "tumor microenvironment",
    "tumour microenvironment",
    "tumormikroumgebung",
    "mikroumgebung"
  ],
  "immune_escape": [
    "immune escape",
    "immunevasion",
    "immunescape",
    "immune exclusion",
    "immun-escape",
    "immunflucht",
    "immune evasion"
  ],
  "immunotherapy": [
    "immuntherapie",
    "immun checkpoint",
    "checkpoint inhibition",
    "checkpoint inhibitor",
    "ici",
    "io",
    "immune checkpoint",
    "imunoterapie",
    "inmunoterapia",
    "immunothérapie"
  ],
  "targeted": [
    "zielgerichtete therapie",
    "targeted therapy",
    "precision oncology",
    "präzisionsonkologie",
    "tki",
    "tyrosinkinaseinhibitor"
  ],
  "predictive": [
    "prädiktiv",
    "praediktiv",
    "prädiktion",
    "prädiktive diagnostik",
    "predictive diagnostics",
    "predictive biomarker",
    "diagnostică predictivă"
  ],
  "resistance": [
    "resistenz",
    "therapieresistenz",
    "resistance mechanisms",
    "progression",
    "resistenzdiagnostik"
  ],
  "endocrine": [
    "endokrin",
    "endokrine therapie",
    "endocrine therapy",
    "hormontherapie"
  ],
  "prognosis": [
    "prognose",
    "prognostik",
    "prognostic",
    "prognostic biomarker"
  ],
  "preanalytics": [
    "präanalytik",
    "praeanalytik",
    "präanalytisch",
    "preanalytics",
    "pre-analytics",
    "preanalytical",
    "preanalitică",
    "pré-analytique",
    "preanalítica"
  ],
  "postanalytics": [
    "postanalytik",
    "post-analytics",
    "postanalytical"
  ],
  "material": [
    "materialschutz",
    "materialauswahl",
    "material budget",
    "materialbudget",
    "material stewardship",
    "tissue stewardship",
    "tissue conservation",
    "gewebeschonung",
    "probenmaterial"
  ],
  "sample_identity": [
    "probenidentität",
    "probenverwechslung",
    "probensicherheit",
    "probenidentifikation",
    "sample identification",
    "specimen identity",
    "patientenidentität",
    "patient identification"
  ],
  "sample_tube": [
    "röhrchen",
    "roehren",
    "blutröhrchen",
    "edta",
    "collection tube",
    "blood tube"
  ],
  "rebiopsy": [
    "rebiopsie",
    "erneute biopsie",
    "repeat biopsy",
    "new biopsy"
  ],
  "ffpe": [
    "paraffin",
    "formalin fixed paraffin embedded",
    "paraffinblock"
  ],
  "decalcification": [
    "entkalkung",
    "dekalzifizierung",
    "decalcified"
  ],
  "artifact": [
    "artefakt",
    "artefakte",
    "artefact",
    "artifacts",
    "artefacts",
    "desaminierung",
    "deamination"
  ],
  "qc": [
    "qualitätskontrolle",
    "qualitaetskontrolle",
    "quality control",
    "kontrolle qualität",
    "controle de calitate",
    "controlul calității",
    "contrôle qualité",
    "control de calidad"
  ],
  "qm": [
    "qualitätsmanagement",
    "qualitaetsmanagement",
    "quality management",
    "qms",
    "managementul calității"
  ],
  "capa": [
    "corrective and preventive action",
    "korrekturmaßnahme",
    "korrekturmassnahme",
    "vorbeugemaßnahme"
  ],
  "negative_control": [
    "negativkontrolle",
    "negative control",
    "ntc",
    "no template control",
    "no-template control"
  ],
  "positive_control": [
    "positivkontrolle",
    "positive control"
  ],
  "contamination": [
    "kontamination",
    "carryover",
    "carry-over",
    "cross contamination",
    "kreuzkontamination"
  ],
  "run_release": [
    "run freigabe",
    "run-freigabe",
    "run sperren",
    "run hold",
    "run release",
    "befundfreigabe"
  ],
  "inhibition": [
    "inhibierung",
    "inhibitoren",
    "pcr inhibition"
  ],
  "extraction": [
    "extraktion",
    "nukleinsäureextraktion",
    "nucleic acid extraction"
  ],
  "coverage": [
    "abdeckung",
    "sequenziertiefe",
    "sequencing depth",
    "read depth",
    "coverage gap",
    "coverage lücke"
  ],
  "duplicates": [
    "deduplikation",
    "deduplication",
    "duplicate rate",
    "duplikate"
  ],
  "lod": [
    "nachweisgrenze",
    "limit of detection",
    "detection limit"
  ],
  "sensitivity": [
    "sensitivität",
    "analytische sensitivität",
    "analytical sensitivity"
  ],
  "assay_design": [
    "testdesign",
    "assay design",
    "assaywahl",
    "methodenwahl",
    "method selection"
  ],
  "orthogonal": [
    "orthogonal confirmation",
    "orthogonale bestätigung",
    "bestätigungsdiagnostik",
    "confirmation assay"
  ],
  "lot": [
    "kit lot",
    "chargenwechsel",
    "charge",
    "chargenverifizierung",
    "lot verification"
  ],
  "verification": [
    "verifizierung",
    "verifikation"
  ],
  "validation": [
    "validierung",
    "validierungskohorte",
    "validieren",
    "analytical validation",
    "clinical validation",
    "analytische validierung",
    "klinische validierung"
  ],
  "traceability": [
    "rückverfolgbarkeit",
    "rueckverfolgbarkeit",
    "traceability",
    "audit trail"
  ],
  "documentation": [
    "dokumentation",
    "dokumentieren",
    "laborbuch",
    "lab notebook"
  ],
  "audit": [
    "auditing",
    "akkreditierung",
    "accreditation"
  ],
  "sop": [
    "arbeitsanweisung",
    "standard operating procedure",
    "standardarbeitsanweisung"
  ],
  "competence": [
    "kompetenz",
    "kompetenznachweis",
    "schulung"
  ],
  "deviation": [
    "abweichung",
    "near miss",
    "beinahefehler",
    "deviation management"
  ],
  "patient_safety": [
    "patientensicherheit",
    "patient safety"
  ],
  "report": [
    "befund",
    "befundung",
    "befundinterpretation",
    "reporting"
  ],
  "pipeline": [
    "auswertepipeline",
    "bioinformatics pipeline"
  ],
  "bioinformatics": [
    "bioinformatik",
    "bioinformatisch",
    "computational biology",
    "bioinformatică"
  ],
  "database": [
    "datenbank",
    "datenbanken",
    "database version"
  ],
  "versioning": [
    "versionierung",
    "versionskontrolle",
    "version control"
  ],
  "change_control": [
    "change control",
    "änderungskontrolle",
    "änderungsmanagement"
  ],
  "lims": [
    "lis",
    "laborinformationssystem",
    "laboratory information system",
    "laboratory information management system"
  ],
  "data_management": [
    "datenmanagement",
    "datenorganisation",
    "data management",
    "datenstruktur"
  ],
  "privacy": [
    "datenschutz",
    "datenminimierung",
    "data protection",
    "pseudonymisierung",
    "pseudonymisation",
    "pseudonymization",
    "gdpr",
    "dsgvo"
  ],
  "cybersecurity": [
    "it sicherheit",
    "it-sicherheit",
    "cybersicherheit",
    "ransomware",
    "computer security"
  ],
  "downtime": [
    "ausfall",
    "notbetrieb",
    "downtime mode"
  ],
  "ai": [
    "ki",
    "künstliche intelligenz",
    "kuenstliche intelligenz",
    "artificial intelligence",
    "machine learning",
    "ml",
    "ia",
    "inteligență artificială"
  ],
  "llm": [
    "large language model",
    "sprachmodell",
    "generative ai",
    "generative ki"
  ],
  "digital_pathology": [
    "digitalpathologie",
    "digitale pathologie",
    "digital pathology",
    "pathologie digitală"
  ],
  "wsi": [
    "whole slide imaging",
    "whole-slide imaging",
    "slide scan",
    "digital slide"
  ],
  "bias": [
    "verzerrung",
    "selection bias",
    "sampling bias",
    "domain shift"
  ],
  "data_leakage": [
    "datenleck",
    "data leakage",
    "leakage"
  ],
  "research": [
    "forschung",
    "wissenschaft",
    "research methodology",
    "cercetare",
    "investigación",
    "recherche"
  ],
  "hypothesis": [
    "hypothese",
    "hypothesen",
    "hypothesenbildung",
    "research question",
    "forschungsfrage"
  ],
  "study_design": [
    "studiendesign",
    "versuchsdesign",
    "experimental design",
    "study design",
    "studienplanung"
  ],
  "pico": [
    "peco"
  ],
  "statistics": [
    "statistik",
    "biostatistik",
    "biostatistics",
    "statistical analysis",
    "statistische analyse"
  ],
  "data_fishing": [
    "p hacking",
    "harking",
    "multiple testing",
    "multiples testen"
  ],
  "reproducibility": [
    "reproduzierbarkeit",
    "reproducibility"
  ],
  "omics": [
    "omik",
    "omics analysis"
  ],
  "multiomics": [
    "multi omics",
    "multi-omics",
    "multiomik"
  ],
  "deg": [
    "differential expression",
    "differentiell exprimierte gene",
    "degs"
  ],
  "pathway": [
    "pathways",
    "signalweg",
    "signalwege",
    "signaling pathway",
    "signalling pathway"
  ],
  "spatial": [
    "spatial omics",
    "räumlich",
    "raumlich",
    "räumliche omik",
    "spatial transcriptomics"
  ],
  "model": [
    "modell",
    "modelle",
    "modellpassung",
    "preclinical model",
    "präklinisches modell"
  ],
  "cell_line": [
    "zelllinie",
    "zelllinien",
    "cell lines"
  ],
  "organoid": [
    "organoide",
    "organoids",
    "pdo",
    "patient derived organoid"
  ],
  "biobank": [
    "biobanking",
    "bioprobenbank"
  ],
  "controls": [
    "kontrollgruppen",
    "control group",
    "kontrollversuche"
  ],
  "biomarker": [
    "marker",
    "biomarkerentwicklung",
    "biomarker development"
  ],
  "cutoff": [
    "cut off",
    "cut-off",
    "schwellenwert",
    "threshold"
  ],
  "endpoint": [
    "endpunkt",
    "endpunkte",
    "outcome"
  ],
  "cohort": [
    "kohorte",
    "kohorten",
    "patient cohort"
  ],
  "evidence": [
    "evidenz",
    "evidenzbewertung",
    "literaturbewertung",
    "evidence assessment"
  ],
  "ethics": [
    "ethik",
    "ethikkommission",
    "ethics committee",
    "ethikantrag",
    "ethics application"
  ],
  "consent": [
    "einwilligung",
    "aufklärung",
    "informed consent",
    "broad consent"
  ],
  "incidental_findings": [
    "nebenbefund",
    "nebenbefunde",
    "incidental finding",
    "return of results",
    "zusatzbefund"
  ],
  "governance": [
    "research governance",
    "verantwortung",
    "accountability",
    "compliance"
  ],
  "translational": [
    "translation",
    "translationale forschung",
    "translational research",
    "translational oncology"
  ],
  "implementation": [
    "implementierung",
    "routineimplementierung",
    "klinische implementierung",
    "clinical implementation"
  ],
  "project_management": [
    "projektmanagement",
    "projektplanung",
    "project planning",
    "project management"
  ],
  "grant": [
    "drittmittel",
    "förderung",
    "förderantrag",
    "grants",
    "funding",
    "grant application"
  ],
  "budget": [
    "kosten",
    "finanzierung",
    "costs"
  ],
  "milestones": [
    "meilensteine",
    "arbeitspakete",
    "work packages"
  ],
  "teamwork": [
    "team",
    "teamarbeit",
    "interdisziplinär",
    "interdisciplinary",
    "rollenverteilung"
  ],
  "authorship": [
    "autorenschaft",
    "autorschaft",
    "author contributions"
  ],
  "credit": [
    "credit taxonomy",
    "contributor roles"
  ],
  "publication": [
    "publikation",
    "submission",
    "manuscript"
  ],
  "fair": [
    "fair data"
  ],
  "open_science": [
    "open science",
    "open data",
    "data sharing"
  ],
  "clinical_trial": [
    "studie",
    "klinische studie",
    "clinical study",
    "clinical trials"
  ],
  "angiogenesis": [
    "angiogenese",
    "gefäßneubildung",
    "vascularization"
  ],
  "invasion": [
    "invasionsfront",
    "invasivität",
    "invasive growth"
  ],
  "tumor_budding": [
    "tumour budding",
    "tumorbudding",
    "budding"
  ],
  "emt": [
    "epithelial mesenchymal transition",
    "epithelial-mesenchymal transition",
    "epithelial mesenchymale transition"
  ],
  "hallmarks": [
    "hallmarks of cancer",
    "krebs hallmarks"
  ],
  "hypoxia": [
    "hypoxie"
  ],
  "stroma": [
    "stromal",
    "stromabarriere",
    "stromal barrier"
  ],
  "tumor_purity": [
    "tumour purity",
    "tumorzellgehalt",
    "tumoranteil"
  ],
  "clonal_hematopoiesis": [
    "klonale hämatopoese",
    "clonal haematopoiesis",
    "clonal hematopoiesis"
  ],
  "genomic_instability": [
    "genomische instabilität",
    "genomic instability"
  ],
  "therapy_related": [
    "therapieassoziiert",
    "therapieassoziierte",
    "therapy related",
    "post cytotoxic therapy"
  ],
  "integrated_diagnosis": [
    "integrierte diagnose",
    "integrated diagnosis"
  ],
  "response": [
    "therapieansprechen",
    "pseudoresponse",
    "treatment response"
  ],
  "transformation": [
    "histologische transformation",
    "histologic transformation",
    "small cell transformation",
    "kleinzellige transformation"
  ],
  "radiology": [
    "radiologie",
    "ct",
    "mrt",
    "mri"
  ],
  "resource": [
    "ressourcen",
    "ressourcenschonung"
  ],
  "communication": [
    "kommunikation",
    "mtb kommunikation",
    "befundkommunikation"
  ],
  "patient_material": [
    "patientenmaterial",
    "patient tissue"
  ],
  "proof_of_concept": [
    "proof of concept",
    "machbarkeitsnachweis"
  ],
  "imt": [
    "inflammatorischer myofibroblastischer tumor",
    "inflammatory myofibroblastic tumor",
    "inflammatory myofibroblastic tumour"
  ],
  "hgap": [
    "high-grade astrocytoma with piloid features",
    "hochgradiges astrozytom mit piloiden merkmalen"
  ],
  "msh2": [
    "msh-2"
  ],
  "msh6": [
    "msh-6"
  ]
};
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
