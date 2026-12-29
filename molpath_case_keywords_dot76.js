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
const ALIASES={"gyn":["gyn","gynäkologie","gynakologie","gynaekologie","gynäkologisch","gynäkologische onkologie","gyn-onko","gyn-onkologie","gyn oncology","gynecology","gynaecology","gynecological","gynaecological","gynecologic","gynaecologic","gynecologic oncology","gynaecological oncology","ginecologie","ginecologic","ginecología","ginecológico","gynécologie","gynécologique","гинекология","гинекологический","гінекологія","jinekoloji","jinekolojik","γυναικολογία","طب النساء","زنان","婦人科","부인과","妇科","婦人科腫瘍","부인과 종양"],"breast":["mamma","mammakarzinom","mammacarcinom","brust","brustkrebs","senologie","mammary","breast cancer","breast carcinoma","cancer mamar","carcinom mamar","cáncer de mama","cancer du sein","рак молочной железы","meme kanseri","乳癌","유방암","乳腺癌","乳がん","乳腺","유선암","유방"],"ovary":["ovar","ovarialkarzinom","ovarialkrebs","ovarial","ovarian","ovarian cancer","ovarian carcinoma","ovarian tumor","tubo-ovarian","ovarian tumour","eierstock","eierstockkrebs","cancer ovarian","carcinom ovarian","cáncer de ovario","cancer de l'ovaire","рак яичников","over kanseri","卵巣癌","난소암","卵巢癌","卵巣がん"],"hgsoc":["high grade serous","high-grade serous","high grade serous ovarian carcinoma","hochgradig serös","carcinom seros de grad înalt","高異型度漿液性癌","高異型度漿液性卵巣癌","고등급 장액성 암종","고등급 장액성 난소암"],"endometrium":["endometriumkarzinom","endometrial","endometrial cancer","uterus","gebärmutter","gebarmutter","carcinom endometrial","cáncer de endometrio","cancer de l'endomètre","子宮内膜がん","子宮体がん","子宮内膜癌","자궁내막암","자궁체부암"],"lung":["lunge","lungenkrebs","lungenkarzinom","pulmonal","pulmonary","lung cancer","lung carcinoma","cancer pulmonar","cáncer de pulmón","cancer du poumon","рак лёгкого","akciğer kanseri","肺癌","폐암","肺がん","肺腫瘍","폐종양"],"nsclc":["nichtkleinzellig","nicht-kleinzellig","non small cell lung cancer","non-small cell lung cancer","non-small-cell lung carcinoma","cancer pulmonar fără celule mici","nsclc","非小細胞肺がん","非小細胞肺癌","비소세포폐암","비소세포 폐암"],"crc":["colon","colonkarzinom","kolonkarzinom","kolorektal","kolorektales karzinom","kolorektal karzinom","darmkrebs","dickdarm","colorectal","colorectal cancer","colon cancer","mcrc","colorectal carcinoma","carcinom colorectal","cáncer colorrectal","cancer colorectal","колоректальный рак","kolorektal kanser","大腸癌","대장암","结直肠癌","大腸がん","結腸直腸癌","결장직장암"],"prostate":["prostata","prostatakarzinom","prostatakrebs","prostatic","prostate cancer","mcrpc","carcinom de prostată","cáncer de próstata","cancer de la prostate","prostat kanseri","前立腺癌","전립선암","前列腺癌","前立腺がん"],"urology":["urologie","urologisch","urological","urologic","uro-onkologie","uro-oncology","urologie oncologică","泌尿器科","泌尿器腫瘍","비뇨기과","비뇨기계 종양"],"kidney":["nierenkrebs","nierenzellkarzinom","niere","renal","renal cell carcinoma","rcc","ccrcc","renal cancer","carcinom renal","腎がん","腎癌","腎細胞癌","신장암","신세포암"],"urothelial":["urothel","urothelkarzinom","blase","blasenkarzinom","bladder","bladder cancer","urothelial carcinoma","carcinom urotelial","尿路上皮癌","膀胱がん","膀胱癌","요로상피암","방광암"],"cholangio":["cholangiokarzinom","cholangiozellulär","cholangiozelluläres karzinom","cholangiocarcinoma","gallengang","gallengangskarzinom","biliary tract","bile duct cancer","colangiocarcinom","colangiocarcinoma","胆管癌","胆管がん","胆道癌","담관암","담도암"],"pancreas":["pankreas","pankreaskarzinom","bauchspeicheldrüse","pancreatic","pancreatic cancer","pdac","pancreatic adenocarcinoma","cancer pancreatic","膵がん","膵癌","췌장암"],"neuro":["zns","cns","neuropathologie","neuropathology","neuroonkologie","neuro-oncology","neurooncology","brain tumor","brain tumour","hirntumor","tumori cerebrale","神経病理","中枢神経系","신경병리","중추신경계"],"glioblastoma":["glioblastom","gbm","glioblastom multiforme","膠芽腫","グリオブラストーマ","교모세포종"],"glioma":["gliom","astrozytom","astrocytoma","神経膠腫","グリオーマ","星細胞腫","신경교종","성상세포종"],"hematology":["hämatologie","haematology","hematologisch","hämatologisch","hematologic","haematological","leukämie","leukaemie","leukemia","leukaemia","hematologie","leucemie","hematología","hématologie","гематология","hematoloji","血液腫瘍","혈액암","血液肿瘤","血液学","혈액학","혈액종양"],"aml":["akute myeloische leukämie","acute myeloid leukemia","acute myeloid leukaemia","急性骨髄性白血病","급성 골수성 백혈병","급성골수성백혈병"],"mds":["myelodysplasie","myelodysplastische neoplasie","myelodysplastic syndrome","骨髄異形成症候群","骨髄異形成腫瘍","골수형성이상증후군","골수이형성증후군"],"sarcoma":["sarkom","sarkome","sarcomas","肉腫","육종"],"gist":["gastrointestinaler stromatumor","gastrointestinal stromal tumor","gastrointestinal stromal tumour","消化管間質腫瘍","위장관 기질종양","위장관기질종양"],"melanoma":["melanom","malignes melanom","schwarzer hautkrebs","悪性黒色腫","メラノーマ","흑색종","악성 흑색종"],"pcr":["polymerase chain reaction","polymerase-kettenreaktion","polymerase kettenreaktion","reacție de polimerizare în lanț","reacción en cadena de la polimerasa","réaction en chaîne par polymérase","пцр","полимеразная цепная реакция","pzr","폴리메라아제 연쇄 반응","聚合酶链式反应","ポリメラーゼ連鎖反応","중합효소 연쇄반응","중합효소연쇄반응"],"qpcr":["real-time pcr","real time pcr","realtime pcr","quantitative pcr","quantitative polymerase chain reaction","rt qpcr","rt-qpcr","リアルタイムPCR","定量PCR","실시간 PCR","정량 PCR"],"dpcr":["digital pcr","digitale pcr","ddpcr","droplet digital pcr","デジタルPCR","ドロップレットデジタルPCR","디지털 PCR","액적 디지털 PCR"],"ngs":["next generation sequencing","next-generation sequencing","sequenzierung","sequencing","hochdurchsatzsequenzierung","massively parallel sequencing","secvențiere de generație următoare","secuenciación de nueva generación","séquençage de nouvelle génération","секвенирование нового поколения","次世代シーケンシング","차세대 염기서열 분석","二代测序","次世代シークエンシング","차세대 시퀀싱"],"dna_ngs":["dna ngs","dna panel","dna sequencing","dna-sequenzierung","adn ngs","DNAパネル","DNAシーケンシング","DNA 패널","DNA 시퀀싱"],"rna_ngs":["rna ngs","rna panel","rna fusion","rna fusionen","rna fusions","rna sequencing","rna-sequenzierung","arn ngs","RNAパネル","RNAシーケンシング","RNA 패널","RNA 시퀀싱"],"rnaseq":["rna seq","rna-seq","transcriptomics","transkriptomik","rna sequencing","secvențiere arn","RNAシークエンス","トランスクリプトミクス","RNA 서열 분석","전사체 분석"],"rnaseq_expression":["rna expression","rna-expression","genexpression","gene expression","expression profiling","transkriptionsprofil","遺伝子発現","RNA発現","유전자 발현","RNA 발현"],"wes":["exomsequenzierung","whole exome sequencing","whole-exome sequencing","全エクソームシーケンシング","エクソーム解析","전체 엑솜 시퀀싱","엑솜 분석"],"fish":["fish analyse","fluoreszenz in situ hybridisierung","fluorescence in situ hybridization","fluorescence in situ hybridisation","ish","in situ hybridisierung","in situ hybridization","cish","蛍光in situハイブリダイゼーション","蛍光インサイチューハイブリダイゼーション","형광 제자리 혼성화","형광 제자리부합법"],"ihc":["immunhistochemie","immunhistochemisch","immunohistochemistry","immunohistochemical","immunohistochemie","imunohistochimie","inmunohistoquímica","immunohistochimie","игх","免疫組織化学","면역조직화학","免疫组化","免疫染色","면역염색"],"histology":["histo","histologie","he","h&e","h-e","hematoxylin eosin","hämatoxylin eosin","histopathology","histopathologie","histopatologie","組織診","組織学","HE染色","조직학","조직검사","H&E 염색"],"liquid":["liquid biopsy","liquid-biopsy","flüssigbiopsie","liquid biopsie","biopsie lichidă","biopsia líquida","biopsie liquide","жидкостная биопсия","sıvı biyopsi","リキッドバイオプシー","액체 생검","液体活检","液体生検","액체생검"],"ctDNA":["ct dna","ct-dna","circulating tumor dna","circulating tumour dna","zirkulierende tumor dna","循環腫瘍DNA","순환 종양 DNA","순환종양DNA"],"methylation":["methylierung","promotor methylierung","promoter methylation","metilare","metilación","méthylation","метилирование","メチル化","プロモーターメチル化","메틸화","프로모터 메틸화"],"methylome":["methylom","methylierungsclassifier","methylation classifier","methylation profiling","methylation array","methylierungsprofil","methylierungsarray","メチローム","メチル化分類","메틸롬","메틸화 분류"],"bisulfite":["bisulfit","bisulfit pcr","bisulfite pcr","bisulfit conversion","バイサルファイト","亜硫酸水素塩","비스설파이트","중아황산염"],"fusion":["fusionen","fusions","genfusion","gene fusion","rearrangement","rearrangements","fusionsdiagnostik","translokation","translocation","遺伝子融合","融合遺伝子","融合","RNA融合","RNA 融合","유전자 융합","융합유전자","RNA 융합","융합"],"cnv":["copy number","copy number variation","copy number alterations","kopienzahl","kopienzahlveränderung","amplifikation","amplification","コピー数変化","コピー数異常","복제수 변화","복제수 이상","카피넘버 변화"],"low_vaf":["low vaf","niedrige vaf","variant allele fraction","variantenallelfrequenz","低VAF","バリアントアレル頻度","낮은 VAF","변이 대립유전자 빈도"],"negative_result":["negativbefund","false negative","falsch negativ","negativer befund","negative finding","wildtype","wildtyp","陰性所見","偽陰性","음성 소견","위음성"],"variant_classification":["variantenklassifikation","variant interpretation","variantenbewertung","variantenkuratierung","variant curation","pathogenicity","pathogenität","バリアント分類","変異解釈","변이 분류","변이 해석"],"vus":["variante unklarer signifikanz","variant of uncertain significance","variant of unknown significance","意義不明バリアント","意義不明変異","임상적 의미 불명 변이","의미 불명 변이"],"germline":["keimbahn","keimbahndiagnostik","keimbahnabklärung","humangenetik","hereditär","familienanamnese","hereditary","genetic counselling","genetic counseling","germline testing","genetic assessment","genetică medicală","生殖細胞系列","生殖細胞系列変異","생식세포 계열","생식세포 변이"],"tumor_only":["tumour only","tumor-only","tumor only","tumour-only","腫瘍単独","종양 단독","종양만"],"hrr":["homologe rekombination","homologous recombination repair","dna repair","dna-reparatur","相同組換え修復","DNA修復","상동 재조합 수리","DNA 수리"],"hrd":["homologe rekombinationsdefizienz","homologous recombination deficiency","genomic scar","genomische narbe","相同組換え修復欠損","相同組換え修復不全","상동 재조합 결핍","상동재조합결핍"],"parp":["parp inhibitor","parp-inhibitor","parpi","parp hemmung","PARP阻害剤","PARP阻害薬","PARP 억제제"],"brca":["brca1/2","brca genes","brca-gene","BRCA遺伝子","BRCA 유전자"],"pdl1":["pd-l1","pd l1","cd274","PD-L1"],"erbb2":["erbb-2","her2/neu","ERBB2"],"her2":["her-2","her 2","her2 low","her2-low","HER2低発現","HER2 저발현"],"mmr":["mismatch repair","mismatch-reparatur","dmmr","pmmr","mmr ihc","ミスマッチ修復","불일치 복구","불일치 수리"],"msi":["mikrosatelliteninstabilität","mikrosatelliteninstabilitaet","microsatellite instability","msi-h","msi high","mss","msi-high","マイクロサテライト不安定性","미세부수체 불안정성","현미부수체 불안정성"],"lynch":["lynch syndrome","lynch syndrom","lynch-syndrom","hnpcc","sindrom lynch","リンチ症候群","린치 증후군"],"tmb":["tumor mutational burden","tumour mutational burden","tumormutationslast","mutationslast","腫瘍遺伝子変異量","腫瘍変異負荷","종양 변이 부담","종양 돌연변이 부담"],"ras":["extended ras","ras status","RAS検査","RAS 검사"],"braf":["braf v600","braf v600e","BRAF変異","BRAF 변이"],"idh":["idh1","idh2","idh1 r132h","IDH変異","IDH 변이"],"er":["östrogenrezeptor","estrogen receptor","oestrogen receptor","エストロゲン受容体","에스트로겐 수용체"],"tils":["til","tumorinfiltrierende lymphozyten","tumor infiltrating lymphocytes","tumour infiltrating lymphocytes","腫瘍浸潤リンパ球","종양 침윤 림프구","종양침윤림프구"],"caf":["karzinomassoziierte fibroblasten","cancer associated fibroblasts","cancer-associated fibroblasts","がん関連線維芽細胞","암 관련 섬유아세포","암관련섬유아세포"],"tme":["tumormikromilieu","tumor microenvironment","tumour microenvironment","tumormikroumgebung","mikroumgebung","腫瘍微小環境","종양 미세환경","종양미세환경"],"immune_escape":["immune escape","immunevasion","immunescape","immune exclusion","immun-escape","immunflucht","immune evasion","免疫逃避","免疫排除","면역 회피","면역 배제"],"immunotherapy":["immuntherapie","immun checkpoint","checkpoint inhibition","checkpoint inhibitor","ici","io","immune checkpoint","imunoterapie","inmunoterapia","immunothérapie","免疫療法","免疫チェックポイント阻害","면역치료","면역 체크포인트 억제","면역관문 억제"],"targeted":["zielgerichtete therapie","targeted therapy","precision oncology","präzisionsonkologie","tki","tyrosinkinaseinhibitor","分子標的治療","プレシジョンオンコロジー","표적 치료","정밀 종양학"],"predictive":["prädiktiv","praediktiv","prädiktion","prädiktive diagnostik","predictive diagnostics","predictive biomarker","diagnostică predictivă","治療効果予測","予測的バイオマーカー","치료 반응 예측","예측 바이오마커"],"resistance":["resistenz","therapieresistenz","resistance mechanisms","progression","resistenzdiagnostik","薬剤耐性","治療抵抗性","약물 내성","치료 저항성"],"endocrine":["endokrin","endokrine therapie","endocrine therapy","hormontherapie","内分泌療法","ホルモン療法","내분비 치료","호르몬 치료"],"prognosis":["prognose","prognostik","prognostic","prognostic biomarker","予後","予後マーカー","예후","예후 바이오마커"],"preanalytics":["präanalytik","praeanalytik","präanalytisch","preanalytics","pre-analytics","preanalytical","preanalitică","pré-analytique","preanalítica","前分析","分析前工程","분석 전 단계","전처리"],"postanalytics":["postanalytik","post-analytics","postanalytical","後分析","分析後工程","분석 후 단계","후처리"],"material":["materialschutz","materialauswahl","material budget","materialbudget","material stewardship","tissue stewardship","tissue conservation","gewebeschonung","probenmaterial","検体選択","検体保護","검체 선택","검체 보호"],"sample_identity":["probenidentität","probenverwechslung","probensicherheit","probenidentifikation","sample identification","specimen identity","patientenidentität","patient identification","検体識別","検体取り違え","검체 식별","검체 혼동"],"sample_tube":["röhrchen","roehren","blutröhrchen","edta","collection tube","blood tube","採血管","採血チューブ","채혈관","채혈 튜브"],"rebiopsy":["rebiopsie","erneute biopsie","repeat biopsy","new biopsy","再生検","재생검","재조직검사"],"ffpe":["paraffin","formalin fixed paraffin embedded","paraffinblock","ホルマリン固定パラフィン包埋","포르말린 고정 파라핀 포매"],"decalcification":["entkalkung","dekalzifizierung","decalcified","脱灰","탈회"],"artifact":["artefakt","artefakte","artefact","artifacts","artefacts","desaminierung","deamination","アーティファクト","인공산물","아티팩트"],"qc":["qualitätskontrolle","qualitaetskontrolle","quality control","kontrolle qualität","controle de calitate","controlul calității","contrôle qualité","control de calidad","品質管理","精度管理","품질관리","품질 관리"],"qm":["qualitätsmanagement","qualitaetsmanagement","quality management","qms","managementul calității","品質マネジメント","品質保証","품질경영","품질보증"],"capa":["corrective and preventive action","korrekturmaßnahme","korrekturmassnahme","vorbeugemaßnahme","是正予防措置","是正措置","시정 예방 조치","시정 조치"],"negative_control":["negativkontrolle","negative control","ntc","no template control","no-template control","陰性対照","음성 대조군"],"positive_control":["positivkontrolle","positive control","陽性対照","양성 대조군"],"contamination":["kontamination","carryover","carry-over","cross contamination","kreuzkontamination","コンタミネーション","汚染","오염","교차 오염"],"run_release":["run freigabe","run-freigabe","run sperren","run hold","run release","befundfreigabe","ラン承認","분석 런 승인","검사 승인"],"inhibition":["inhibierung","inhibitoren","pcr inhibition","阻害","억제"],"extraction":["extraktion","nukleinsäureextraktion","nucleic acid extraction","核酸抽出","抽出","핵산 추출","추출"],"coverage":["abdeckung","sequenziertiefe","sequencing depth","read depth","coverage gap","coverage lücke","カバレッジ","リード深度","커버리지","리드 깊이"],"duplicates":["deduplikation","deduplication","duplicate rate","duplikate","重複リード","重複除去","중복 리드","중복 제거"],"lod":["nachweisgrenze","limit of detection","detection limit","検出限界","검출 한계","검출한계"],"sensitivity":["sensitivität","analytische sensitivität","analytical sensitivity","分析感度","感度","분석 민감도","민감도"],"assay_design":["testdesign","assay design","assaywahl","methodenwahl","method selection","検査設計","検査法選択","검사 설계","검사법 선택"],"orthogonal":["orthogonal confirmation","orthogonale bestätigung","bestätigungsdiagnostik","confirmation assay","別法確認","直交的確認","직교적 확인","독립 확인 검사"],"lot":["kit lot","chargenwechsel","charge","chargenverifizierung","lot verification","ロット","ロット変更","로트","로트 변경"],"verification":["verifizierung","verifikation","検証","ベリフィケーション","검증","성능 확인"],"validation":["validierung","validierungskohorte","validieren","analytical validation","clinical validation","analytische validierung","klinische validierung","妥当性確認","バリデーション","유효성 검증","밸리데이션"],"traceability":["rückverfolgbarkeit","rueckverfolgbarkeit","traceability","audit trail","トレーサビリティ","추적성"],"documentation":["dokumentation","dokumentieren","laborbuch","lab notebook","文書化","記録","문서화","기록"],"audit":["auditing","akkreditierung","accreditation","監査","認定","감사","인증"],"sop":["arbeitsanweisung","standard operating procedure","standardarbeitsanweisung","標準作業手順書","표준작업절차","표준 작업 절차서"],"competence":["kompetenz","kompetenznachweis","schulung","力量","能力評価","教育訓練","역량","역량 평가","교육 훈련"],"deviation":["abweichung","near miss","beinahefehler","deviation management","逸脱","ヒヤリハット","일탈","아차 사고"],"patient_safety":["patientensicherheit","patient safety","患者安全","환자 안전"],"report":["befund","befundung","befundinterpretation","reporting","検査報告書","所見","報告","검사 보고서","소견","보고"],"pipeline":["auswertepipeline","bioinformatics pipeline","解析パイプライン","분석 파이프라인"],"bioinformatics":["bioinformatik","bioinformatisch","computational biology","bioinformatică","バイオインフォマティクス","생물정보학","바이오인포매틱스"],"database":["datenbank","datenbanken","database version","データベース","데이터베이스"],"versioning":["versionierung","versionskontrolle","version control","バージョン管理","버전 관리"],"change_control":["change control","änderungskontrolle","änderungsmanagement","変更管理","변경 관리"],"lims":["lis","laborinformationssystem","laboratory information system","laboratory information management system","検査情報システム","검사실 정보 시스템"],"data_management":["datenmanagement","datenorganisation","data management","datenstruktur","データ管理","데이터 관리"],"privacy":["datenschutz","datenminimierung","data protection","pseudonymisierung","pseudonymisation","pseudonymization","gdpr","dsgvo","データ保護","個人情報保護","仮名化","데이터 보호","개인정보 보호","가명 처리"],"cybersecurity":["it sicherheit","it-sicherheit","cybersicherheit","ransomware","computer security","サイバーセキュリティ","사이버 보안"],"downtime":["ausfall","notbetrieb","downtime mode","システム停止","시스템 중단","다운타임"],"ai":["ki","künstliche intelligenz","kuenstliche intelligenz","artificial intelligence","machine learning","ml","ia","inteligență artificială","人工知能","인공지능"],"llm":["large language model","sprachmodell","generative ai","generative ki","大規模言語モデル","生成AI","대규모 언어 모델","생성형 AI"],"digital_pathology":["digitalpathologie","digitale pathologie","digital pathology","pathologie digitală","デジタル病理","디지털 병리"],"wsi":["whole slide imaging","whole-slide imaging","slide scan","digital slide","全スライド画像","전체 슬라이드 이미지","전장 슬라이드 영상"],"bias":["verzerrung","selection bias","sampling bias","domain shift","バイアス","편향","바이어스"],"data_leakage":["datenleck","data leakage","leakage","データ漏洩","データリーケージ","데이터 누출","데이터 리키지"],"research":["forschung","wissenschaft","research methodology","cercetare","investigación","recherche","研究","科学","연구","과학"],"hypothesis":["hypothese","hypothesen","hypothesenbildung","research question","forschungsfrage","仮説","研究課題","가설","연구 질문"],"study_design":["studiendesign","versuchsdesign","experimental design","study design","studienplanung","研究デザイン","実験計画","연구 설계","실험 계획"],"pico":["peco","PICO"],"statistics":["statistik","biostatistik","biostatistics","statistical analysis","statistische analyse","統計","生物統計","통계","생물통계"],"data_fishing":["p hacking","harking","multiple testing","multiples testen","多重検定","pハッキング","다중 검정","p 해킹"],"reproducibility":["reproduzierbarkeit","reproducibility","再現性","재현성"],"omics":["omik","omics analysis","オミクス","오믹스"],"multiomics":["multi omics","multi-omics","multiomik","マルチオミクス","멀티오믹스","다중 오믹스"],"deg":["differential expression","differentiell exprimierte gene","degs","発現変動遺伝子","차등 발현 유전자"],"pathway":["pathways","signalweg","signalwege","signaling pathway","signalling pathway","シグナル伝達経路","신호전달 경로"],"spatial":["spatial omics","räumlich","raumlich","räumliche omik","spatial transcriptomics","空間オミクス","空間解析","공간 오믹스","공간 분석"],"model":["modell","modelle","modellpassung","preclinical model","präklinisches modell","モデル","모델"],"cell_line":["zelllinie","zelllinien","cell lines","細胞株","세포주"],"organoid":["organoide","organoids","pdo","patient derived organoid","オルガノイド","오가노이드","오르가노이드"],"biobank":["biobanking","bioprobenbank","バイオバンク","바이오뱅크","인체자원은행"],"controls":["kontrollgruppen","control group","kontrollversuche","対照群","대조군"],"biomarker":["marker","biomarkerentwicklung","biomarker development","バイオマーカー","바이오마커","생체표지자"],"cutoff":["cut off","cut-off","schwellenwert","threshold","閾値","カットオフ","임계값","컷오프"],"endpoint":["endpunkt","endpunkte","outcome","エンドポイント","アウトカム","평가변수","결과변수","엔드포인트"],"cohort":["kohorte","kohorten","patient cohort","コホート","코호트"],"evidence":["evidenz","evidenzbewertung","literaturbewertung","evidence assessment","エビデンス","根拠","근거","에비던스"],"ethics":["ethik","ethikkommission","ethics committee","ethikantrag","ethics application","倫理","倫理審査委員会","윤리","윤리 심의 위원회"],"consent":["einwilligung","aufklärung","informed consent","broad consent","インフォームドコンセント","同意","연구 참여 동의","설명에 근거한 동의"],"incidental_findings":["nebenbefund","nebenbefunde","incidental finding","return of results","zusatzbefund","偶発的所見","二次的所見","우연 소견","이차 소견"],"governance":["research governance","verantwortung","accountability","compliance","ガバナンス","거버넌스"],"translational":["translation","translationale forschung","translational research","translational oncology","橋渡し研究","トランスレーショナル研究","중개연구","중개 연구"],"implementation":["implementierung","routineimplementierung","klinische implementierung","clinical implementation","臨床実装","導入","임상 도입","임상 적용"],"project_management":["projektmanagement","projektplanung","project planning","project management","プロジェクト管理","연구 관리","프로젝트 관리"],"grant":["drittmittel","förderung","förderantrag","grants","funding","grant application","研究助成","助成金","연구비","연구 지원금"],"budget":["kosten","finanzierung","costs","予算","費用","예산","비용"],"milestones":["meilensteine","arbeitspakete","work packages","マイルストーン","마일스톤"],"teamwork":["team","teamarbeit","interdisziplinär","interdisciplinary","rollenverteilung","チームワーク","学際的連携","팀워크","다학제 협력"],"authorship":["autorenschaft","autorschaft","author contributions","著者資格","著者貢献","저자 자격","저자 기여"],"credit":["credit taxonomy","contributor roles","CRediT分類","CRediT 분류"],"publication":["publikation","submission","manuscript","論文発表","出版","논문 출판","학술 발표"],"fair":["fair data","FAIR原則","FAIR 원칙"],"open_science":["open science","open data","data sharing","オープンサイエンス","データ共有","오픈 사이언스","데이터 공유"],"clinical_trial":["studie","klinische studie","clinical study","clinical trials","臨床試験","臨床研究","임상시험","임상 연구"],"angiogenesis":["angiogenese","gefäßneubildung","vascularization","血管新生","혈관신생","혈관 신생"],"invasion":["invasionsfront","invasivität","invasive growth","浸潤","浸潤先進部","침윤","침윤 전선"],"tumor_budding":["tumour budding","tumorbudding","budding","腫瘍簇出","腫瘍出芽","종양 싹형성","종양 출아"],"emt":["epithelial mesenchymal transition","epithelial-mesenchymal transition","epithelial mesenchymale transition","上皮間葉転換","상피 간엽 전이","상피간엽전이"],"hallmarks":["hallmarks of cancer","krebs hallmarks","がんの特性","がんのホールマーク","암의 특징","암의 홀마크"],"hypoxia":["hypoxie","低酸素","저산소"],"stroma":["stromal","stromabarriere","stromal barrier","間質","間質性バリア","기질","기질 장벽"],"tumor_purity":["tumour purity","tumorzellgehalt","tumoranteil","腫瘍純度","腫瘍細胞含有率","종양 순도","종양세포 비율"],"clonal_hematopoiesis":["klonale hämatopoese","clonal haematopoiesis","clonal hematopoiesis","クローン性造血","클론성 조혈"],"genomic_instability":["genomische instabilität","genomic instability","ゲノム不安定性","유전체 불안정성"],"therapy_related":["therapieassoziiert","therapieassoziierte","therapy related","post cytotoxic therapy","治療関連","치료 관련"],"integrated_diagnosis":["integrierte diagnose","integrated diagnosis","統合診断","통합 진단"],"response":["therapieansprechen","pseudoresponse","treatment response","治療反応","치료 반응"],"transformation":["histologische transformation","histologic transformation","small cell transformation","kleinzellige transformation","組織型転換","조직형 전환"],"radiology":["radiologie","ct","mrt","mri","放射線画像","画像診断","영상의학","영상 진단"],"resource":["ressourcen","ressourcenschonung","資源","資源管理","자원","자원 관리"],"communication":["kommunikation","mtb kommunikation","befundkommunikation","コミュニケーション","所見伝達","의사소통","결과 전달"],"patient_material":["patientenmaterial","patient tissue","患者由来検体","환자 유래 검체"],"proof_of_concept":["proof of concept","machbarkeitsnachweis","概念実証","実現可能性","개념 증명","실행 가능성"],"imt":["inflammatorischer myofibroblastischer tumor","inflammatory myofibroblastic tumor","inflammatory myofibroblastic tumour","炎症性筋線維芽細胞腫瘍","염증성 근섬유모세포 종양"],"hgap":["high-grade astrocytoma with piloid features","hochgradiges astrozytom mit piloiden merkmalen","毛様突起性特徴を伴う高悪性度星細胞腫","털세포성 특성을 보이는 고등급 성상세포종"],"msh2":["msh-2","MSH2"],"msh6":["msh-6","MSH6"]};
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
