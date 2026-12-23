/* Explicit, append-only canonical extension; dot65 records untouched. */
(function(){
'use strict';
const id='MTB_COMPLEX_MAMMA_001_v1_0',base='MTB_COMPLEX_MAMMA_001',title='Das Rezidiv in der bestrahlten Brust',course='course_realistic_complex';
const goals=['Rezeptorstatus bei Rezidiv und Metastase neu erheben','Tumorprofil und BRCA-Keimbahnabklärung unterscheiden','Präanalytische Abweichung bei Liquid Biopsy erkennen','ESR1 und endokrine Resistenz im Verlauf interpretieren'];
const meta={case_id:id,base_id:base,title,domain:'MTB',met_addon_type:'no',subdomain:'MTB / LAB · Mammakarzinom und Liquid Biopsy',case_type:'clinical_planspiel',length_class:'Planspiel',estimated_minutes:{min:45,max:60},difficulty:'Advanced',status:'curated-core',review_flag:'Flagship Planspiel',review_priority:'high',core_decision:'Rezidiv – Präanalytik – ESR1 im Verlauf',learning_objectives:goals,tags:['Mamma','ER','HER2','ESR1','Liquid Biopsy','BRCA','MTB','LAB'],ap1b_decision:'MTB/LAB; komplexes Planspiel'};
const c={id,base_id:base,title,short:title,mode:'patient_care',logic:'complex_mamma_67',difficulty:'advanced',estimated_time_min:'45–60',budget:{points_max:2400,sections_max:30,tat_goal:16},allowed_tests:[],optimal_tests:[],acceptable_alternatives:[],bad_tests:[],required_groups:[],story:[{id:'intake',title:'Klinischer Auftrag',items:[['Einsender','Onkologie / Brustzentrum'],['Fragestellung','Mamma-Ca, V. a. Rezidiv. Abklärung zur Therapieplanung.']]}],result_truth:{},tags:[...meta.tags,'Signature Case'],v15:meta,domain:meta.domain,subdomain:meta.subdomain,length_class:'Planspiel',estimated_minutes:meta.estimated_minutes,difficulty_label:'Advanced',case_status:meta.status,review_flag:meta.review_flag,review_priority:'high',core_decision:meta.core_decision,learning_objectives:goals,met_addon_type:'no',signature_case:true,deep_dive:true,deep_dive_title:title,method_filter_eligible:false,method_focus_domains:[],method_issue_types:[],course_case:true,mtb_checks:[],optimal_summary:'Rezeptorprofil aktuell bestimmen, Tumor- und Keimbahnbefunde unterscheiden, präanalytische Eignung sichern und ESR1-Verlauf im klinischen Kontext einordnen.'};
const deep={version:'dot67',case_id:id,title,domain:'MTB',target_course:'Molekularpathologie im klinischen Verlauf',deep_dive_priority:'signature',target_role:'Pathologie / Klinik / Labor',estimated_minutes_deep:'45–60',is_signature_case:true,learning_objectives:goals,opening_scene:'Tastbarer Knoten im früheren Bestrahlungsgebiet.',case_briefing:'Mehrstufige Diagnostik vom Probenproblem bis zur Resistenzanalyse.',context_cards:[],pre_results:[],material_or_resource_constraints:[],reasoning_gate_upgrade:[],instructor_notes:{model_answer:c.optimal_summary}};
const gate={case_id:id,base_id:base,required:true,position:'Mehrstufig',gate_count:9,question_types:'Single Choice; Multi Select; Auftragsschein',questions:[],score_domain:'clinical_reasoning',decision:'native planspiel workflow'};
const cap={case_id:id,base_id:base,error_class:'critical',critical_error_count:1,strictest_score_cap:55,combination_rule:'Präanalytische Sicherheit hat Vorrang',pass_fail_flag_logic:'passed / borderline / critical_fail / incomplete'};
const method={case_id:id,base_id:base,recommended:[],acceptable_alternatives:[],method_review_flag:'dot67 phased specimen-specific orders'};
const r={id,base_id:base,meta:meta,taxonomy:{signature_case:true,course_case:true,course_ids:[course],method_focus:null},case:c,deep_dive:deep,evaluation:{clinical_reasoning_gate:gate,score_cap:cap,method_rules:method},assets:{},asset_runtime_meta:null,provenance:{source:'dot67 approved synthetic clinical teaching case',case_consistency_curation_2026_09_25:false}};
if(!MolPathCanonicalDataA4b.cases.some(x=>x.id===id))MolPathCanonicalDataA4b.cases.push(r);
const cr=MolPathCanonicalCoursesA5.courses.find(x=>x.id===course);
if(!cr)throw Error('dot67 requires dot66 course');
if(!cr.cases.includes(id))cr.cases.push(id);
cr.estimated_minutes=110;
cr.title='Expert Level – Molekularpathologie im klinischen Verlauf';
cr.label='Expert Level – Realitätsnahe komplexe Fälle';
cr.difficulty='Expert';
if(!window.MolPathComplexExtension66.ids.includes(id))window.MolPathComplexExtension66.ids.push(id);
})();
