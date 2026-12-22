/* A6.16 dot49: MTB_TAML_001 only; post-cytotoxic context, qualified AML classification. */
(function(){
'use strict';
const CASE='MTB_TAML_001_v1_3',FOLDER='assets/mtb_taml_001/',P=window.MolPathPresentationA6;
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===CASE;
const de=()=>(window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de')==='de';
const W={de:{
title:'AML nach zytotoxischer Therapie – Genominstabilität als Risikokontext',
short:'AML nach zytotoxischer Therapie',
order:'Zytopenie, V. a. myeloische Neoplasie. Molekulare Zusatzdiagnostik.',
opening:'Acht Jahre nach Chemotherapie und Bestrahlung wegen Mammakarzinoms entwickelt die Patientin eine Panzytopenie. Das Knochenmark zeigt 27 % myeloische Blasten, der Karyotyp ist komplex. Welche zusätzliche molekulare Information ist sinnvoll?',
morph:'27 % myeloische Blasten mit Dysplasie; hyperzelluläres Knochenmark.',
cyto:'Komplexer Karyotyp mit -5/del(5q), -7 und 17p-Verlust; keine vollständige ISCN-Formel dokumentiert.',
exposure:'Zytotoxische Chemotherapie und Radiotherapie acht Jahre zuvor.',
ngs:'TP53 p.R273H, VAF 43 %; DNMT3A p.R882H, VAF 4 %. Fokussiertes hämatologisches NGS, keine vollständige AML-Klassifikation aus diesem Panel allein.',
pan:'Solide-tumororientiertes Pan-Cancer-Panel einschließlich TMB/MSI ist für die konkrete myeloische Fragestellung niedrigwertig. Keine validierten hämatologischen oder quantitativen TMB/MSI-Ergebnisse aus dieser Auswahl dokumentiert.',
complete:'AML-Konstellation nach zytotoxischer Therapie mit TP53-Alteration und komplexer Zytogenetik. Sofern übergeordnete genetisch definierte Entitäten ausgeschlossen sind: WHO 5 AML-MR; ICC AML mit mutiertem TP53. Exposition als Qualifier dokumentieren, keine monokausale Zuordnung.',
partial:'Teilbefund: Morphologie und Zytogenetik zeigen eine AML-Konstellation nach zytotoxischer Therapie. Das fokussierte hämatologische NGS fehlt; keine eigene Aussage zu TP53/DNMT3A möglich.',
risk:'Die bereits vorliegende komplexe Zytogenetik zeigt ein adverses genetisches Risikoprofil (ELN 2022, insbesondere für intensiv behandelte AML). Den endgültigen Risikokontext in der vollständigen hämatologischen Diagnostik bestimmen.',
clones:'TP53 p.R273H bei 43 % VAF plus 17p-Verlust spricht für hochriskante Biologie und mögliche biallelische Inaktivierung; Allelstatus und Klonzugehörigkeit sind nicht allelspezifisch bewiesen. DNMT3A p.R882H bei 4 % VAF kann kleinere CH-Klonalität repräsentieren. Kein formaler CHIP-Nachweis bei manifester AML und kein isolierter Neoplasiebeweis.',
limits:'Fokussiertes Panel ergänzt Morphologie, Immunphänotyp und Zytogenetik, ersetzt aber keinen vollständigen AML-Klassifikationsworkup. Nicht erhobene genetisch definierende Veränderungen bleiben offen; keine pauschale PARP-/IO-/TMB-Indikation aus Genominstabilität ableiten.',
summary:'Aktuelle Morphologie und Genetik priorisieren, Exposition als Qualifier dokumentieren. Myeloisches Panel im Kontext des komplexen Karyotyps bewerten. Klonarchitektur nicht allein aus VAF ableiten und Genominstabilität nicht als pauschalen Targetmarker interpretieren.',
material:'Das simulierte Ressourcenlimit wurde überschritten; kein vollständiger Lauf aus der gewählten Anforderung ableitbar. Auftrag korrigieren.',
turn:'AML-Klassifikation und Risikobiologie',documents:'Klinische Unterlagen',
hemeInfo:'Fokussiertes Panel der vier angegebenen Gene; kein vollständiges AML-Panel. Vorliegende Morphologie/Zytogenetik integrieren.',
panInfo:'Für diese hämatologische Fragestellung nicht der geeignete Primäransatz; kein validierter TMB/MSI-Targetkontext.',
ngsLabel:'Hämatologisches NGS',panLabel:'Pan-Cancer-Panel',morphLabel:'Morphologie',cytoLabel:'Zytogenetik',exposureLabel:'Exposition',recommended:'Fallbezogen empfohlen',low:'Niedrige Priorität'
},en:{
title:'AML following cytotoxic therapy – genomic instability as risk context',
short:'AML following cytotoxic therapy',
order:'Cytopenia, suspected myeloid neoplasm. Additional molecular testing.',
opening:'Eight years after chemotherapy and radiotherapy for breast cancer the patient develops pancytopenia. Marrow shows 27% myeloid blasts and a complex karyotype. What additional molecular information is useful?',
morph:'27% myeloid blasts with dysplasia; hypercellular marrow.',
cyto:'Complex karyotype with -5/del(5q), -7 and 17p loss; complete ISCN not documented.',
exposure:'Cytotoxic chemotherapy and radiotherapy eight years previously.',
ngs:'TP53 p.R273H, VAF 43%; DNMT3A p.R882H, VAF 4%. Focused hematologic NGS, not complete AML classification from this panel alone.',
pan:'Solid-tumor-oriented pan-cancer panel including TMB/MSI is low value for the myeloid question. No validated hematologic or quantitative TMB/MSI findings documented from this selection.',
complete:'AML constellation following cytotoxic therapy with TP53 alteration and complex cytogenetics. If higher-priority genetically defined entities are excluded: WHO 5 AML-MR; ICC AML with mutated TP53. Record exposure as a qualifier, not proof of single causation.',
partial:'Partial report: morphology and cytogenetics support an AML constellation following cytotoxic therapy. Focused hematologic NGS is missing; no own TP53/DNMT3A findings.',
risk:'Pre-existing complex cytogenetics indicate an adverse genetic risk profile (ELN 2022, principally for intensively treated AML). Establish final risk in the complete hematologic workup.',
clones:'TP53 p.R273H at 43% VAF plus 17p loss suggests high-risk biology and possible biallelic inactivation; allele status and clonal membership are not allele-specifically proven. DNMT3A p.R882H at 4% VAF may represent smaller CH clonality. Not formal CHIP in overt AML and not independent proof of neoplasia.',
limits:'Focused panel complements morphology, immunophenotype and cytogenetics but cannot replace complete AML classification workup. Untested defining genetic lesions remain unresolved; genomic instability alone is not a generic PARP/IO/TMB indication.',
summary:'Prioritize current morphology and genetics, document exposure as qualifier. Evaluate myeloid panel with complex karyotype. Do not infer clonal architecture solely from VAF or use instability as a generic therapeutic target.',
material:'Simulated resource limit exceeded; no complete run can be inferred from this request. Revise order.',
turn:'AML classification and risk biology',documents:'Clinical documents',
hemeInfo:'Focused panel of the four listed genes; not a comprehensive AML panel. Integrate existing morphology/cytogenetics.',
panInfo:'Not appropriate as the primary myeloid workup; no validated TMB/MSI target context.',
ngsLabel:'Hematologic NGS',panLabel:'Pan-cancer panel',morphLabel:'Morphology',cytoLabel:'Cytogenetics',exposureLabel:'Exposure',recommended:'Case-specific recommendation',low:'Low priority'
}};
const words=()=>W[de()?'de':'en'];
P.register(CASE,(c,d,lang)=>{const w=W[lang==='de'?'de':'en'];c.title=w.title;c.short=w.short;if(c.v15)c.v15.title=w.title;const m=P.meta(CASE);if(m)m.title=w.title;const intake=c.story.find(s=>s.id==='intake');if(intake?.items?.[2])intake.items[2][1]=w.order;
 if(c.result_sections?.[0])c.result_sections[0].result=w.ngs;if(c.result_sections?.[1])c.result_sections[1].result=w.pan;
 c.complete_interpretation=w.complete+' '+w.clones+' '+w.limits;c.partial_interpretation=w.partial;c.optimal_summary=w.summary;
 if(d){d.opening_scene=w.opening;if(d.twist){d.twist.title=w.turn;d.twist.content=w.summary;}if(d.instructor_notes)d.instructor_notes.model_answer=w.complete+' '+w.clones+' '+w.limits;
 for(const [id,prompt] of [['tp53_context',lang==='de'?'Angenommen, TP53 liegt bei hoher VAF zusammen mit 17p-Verlust und komplexem Karyotyp vor. Wie ist das zu bewerten?':'Suppose TP53 is found at high VAF with 17p loss and complex karyotype. How should this be interpreted?'],['dnmt3a_low_vaf',lang==='de'?'Angenommen, eine DNMT3A-Alteration liegt mit niedriger VAF vor. Was ist die beste Interpretation?':'Suppose a DNMT3A alteration is found at low VAF. What is the best interpretation?']]){const g=d.reasoning_gate_upgrade?.find(x=>x.id===id);if(g)g.prompt=prompt;}
 }
});P.refresh(CASE);
const evidence=new WeakMap(),data=()=>state.report&&evidence.get(state.report);
function observe(){const t=totals(),ok=t.sections<=10;return {ok,ngs:ok&&state.selected.has('epigenetic_heme_panel'),pan:state.selected.has('broad_pan_panel')};}
const missing=missingTests;missingTests=function(){if(!active())return missing.apply(this,arguments);return observe().ngs?[]:['epigenetic_heme_panel'];};
const stat=methodStatus;methodStatus=function(id){if(!active())return stat.apply(this,arguments);if(id==='epigenetic_heme_panel')return{kind:'recommended',label:words().recommended};if(id==='broad_pan_panel')return{kind:'low_value',label:words().low};return stat.apply(this,arguments);};
const rule=v15RuleRec;v15RuleRec=function(){const r=rule.apply(this,arguments);if((arguments[0]||activeCase)?.id!==CASE)return r;return {...r,low_value_examples:[...new Set([...(r.low_value_examples||[]),'broad_pan_panel'])]};};
const score=patientScore;patientScore=function(){if(!active())return score.apply(this,arguments);const c=activeCase,e=observe();try{activeCase={...c,required_groups:c.required_groups.map(g=>({...g,tests:e.ok?[...g.tests]:[]}))};return score.apply(this,arguments);}finally{activeCase=c;}};
const build=buildReport;buildReport=function(){if(!active())return build.apply(this,arguments);const original=activeCase,w=words(),e=observe();let r;try{activeCase=P.case(CASE)||original;r=build.apply(this,arguments);}finally{activeCase=original;}
 r.kind=e.ngs?'complete':'partial';r.findings=[[w.morphLabel,w.morph],[w.cytoLabel,w.cyto],[w.exposureLabel,w.exposure]];if(e.ngs)r.findings.push([w.ngsLabel,w.ngs]);if(e.pan)r.findings.push([w.panLabel,w.pan]);r.interpretation=[e.ngs?w.complete:w.partial,w.risk];if(e.ngs)r.interpretation.push(w.clones);if(!e.ok)r.interpretation.push(w.material);r.interpretation.push(w.limits);evidence.set(r,e);return r;};
const mb=missingButton;missingButton=function(){if(active()&&data()&&!data().ok)return '';return mb.apply(this,arguments);};
function resultText(){const r=state.report,w=words();return (r?r.interpretation:[w.partial]).map(x=>'<p>'+esc(x)+'</p>').join('');}
const twist=v17TwistBlock;v17TwistBlock=function(){if(!active())return twist.apply(this,arguments);return state.report&&state.finalized?'<div class="v17-twist"><h4>'+esc(words().turn)+'</h4>'+resultText()+'</div>':'';};
const debrief=v17DebriefBlock;v17DebriefBlock=function(){if(!active())return debrief.apply(this,arguments);if(state.step==='report'||!state.finalized)return '';return '<div class="v17-debrief"><h3>Deep-Dive Debrief</h3>'+resultText()+'<p>'+esc(words().summary)+'</p></div>';};
const exportTwist=v18TwistHtml;v18TwistHtml=function(){if(!active())return exportTwist.apply(this,arguments);return state.report?'<h2>'+esc(words().turn)+'</h2>'+resultText():'';};
const optimal=optimalSummaryText;optimalSummaryText=function(){return active()?words().summary:optimal.apply(this,arguments);};
const caps={'01_order':['Anforderungsschein','Referral form'],'02_cbc':['Blutbild / Differenzial','CBC / differential'],'03_marrow':['Aspirat und Trepanat','Aspirate and trephine'],'04_cyto':['Zytogenetischer Vorbefund','Prior cytogenetics'],'05_material':['Materialprüfung','Specimen assessment'],'06_ngs':['Myeloisches NGS','Myeloid NGS'],'07_mtb':['Integrierter Befund','Integrated report']},prelim={intake:['01_order'],history:['02_cbc'],histo:['03_marrow','04_cyto'],material:['05_material']};
function figures(keys){if(!keys.length)return '';const lang=de()?0:1;return '<aside class="taml49-evidence"><h4>'+esc(words().documents)+'</h4><div class="taml49-grid">'+keys.map(k=>{const title=caps[k][lang],url=FOLDER+k+'.webp';return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+url+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+url+'" alt="'+esc(title)+'"></a></figure>';}).join('')+'</div></aside>';}
const content=renderContent;renderContent=function(){let html=content.apply(this,arguments);if(!active()||typeof html!=='string')return html;const w=words(),e=data();if(state.step==='order'){for(const [id,info] of [['epigenetic_heme_panel',w.hemeInfo],['broad_pan_panel',w.panInfo]]){const start=html.indexOf("toggleTest('"+id+"')");if(start<0)continue;const end=html.indexOf('</label>',start);if(end<0)continue;const part=html.slice(start,end).replace(/(<div class="small muted(?: method-info)?">)[\s\S]*?(<\/div>)/,'$1'+esc(info)+'$2');html=html.slice(0,start)+part+html.slice(end);}}
 let keys=[...(prelim[state.step]||[])];if(state.step==='report'&&e?.ngs)keys.push('06_ngs');if(state.step==='mtb'&&state.finalized&&e?.ngs)keys.push('07_mtb');
 const correction=state.step==='report'&&e&&!e.ok?'<div class="warnbox"><p>'+esc(w.material)+'</p><button class="btn primary" onclick="gotoStep(\'order\')">'+(de()?'Auftrag korrigieren':'Revise order')+'</button></div>':'';
 const more=figures(keys)+correction;if(!more)return html;const end=html.lastIndexOf('</section>');return end>=0?html.slice(0,end)+more+html.slice(end):html+more;};
const css=document.createElement('style');css.id='taml49-evidence-css';css.textContent='.taml49-evidence{margin:18px 0 4px;border-top:1px solid #d5e0e9;padding-top:10px}.taml49-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:14px}.taml49-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}.taml49-grid figcaption{font-weight:750;padding:9px 11px;background:white}.taml49-grid a{display:block}.taml49-grid img{display:block;width:100%;height:auto;object-fit:contain}.taml49-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}';document.head.appendChild(css);
})();
