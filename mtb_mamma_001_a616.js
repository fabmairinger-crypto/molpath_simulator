/* A6.16 dot48: MTB_MAMMA_001 only; HER2 2+ must be resolved by ISH. */
(function(){
'use strict';
const CASE='MTB_MAMMA_001_v1_3',FOLDER='assets/mtb_mamma_001/',P=window.MolPathPresentationA6;
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===CASE;
const de=()=>(window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de')==='de';
const W={de:{
order:'Molekulare Zusatzdiagnostik zur Therapieplanung.',
clinical:'56-jährige Patientin mit vor sechs Jahren behandeltem invasivem Mammakarzinom, inzwischen Leber- und Knochenmetastasen; hepatischer Progress unter endokriner Therapie plus CDK4/6-Inhibition.',
opening:'Bei hepatischem Progress liegt die aktuelle Leberbiopsie mit ER/PgR-positiver Tumorbiologie und HER2-IHC 2+ vor. Welche weiteren diagnostischen Ebenen sind für die Therapieplanung und Familienrelevanz notwendig?',
prior:'Aktuelle Metastase: ER 80 %, PgR 5 %, HER2-IHC 2+ (äquivok bezüglich klassischer HER2-Positivität). ISH-Klärung erforderlich.',
qc:'FFPE-Leberbiopsie L3, ca. 45 % Tumor, DNA ausreichend; elf Schnitte verfügbar.',
ihc:'Erneute HER2-IHC 2+; keine Aussage zur Genamplifikation ohne ISH.',
ish:'ERBB2-ISH/FISH: keine Amplifikation. Mit vorliegender IHC 2+ HER2-low, klassisch HER2-negativ.',
pi:'PIK3CA p.H1047R, pathogen/aktivierend.',
brca:'Pathogene BRCA2-Frameshift-Variante (Loss of function), VAF 47 % im Tumor. Keimbahnherkunft nicht bestimmt.',
ref:'Humangenetische Beratung und getrennte Keimbahnabklärung aus geeigneter Normalprobe empfohlen; keine Keimbahnuntersuchung durchgeführt.',
hrd:'HRD-Score ist in diesem Mammakarzinom-Lehrfall kein obligatorischer prädiktiver Test und kein Surrogat für den Keimbahn-BRCA-Status. Kein HRD-Ergebnis dokumentiert.',
complete:'Aktuelle Rezeptorbiologie und molekulare Zusatzmarker integriert: HR-positiv, HER2-low (IHC 2+/ISH nicht amplifiziert), PIK3CA p.H1047R und pathogene BRCA2-Frameshift-Variante im Tumor. Tumor-only beweist keine Keimbahnmutation.',
partial:'Teilbefund: Die Aussage ist auf die vorhandenen und tatsächlich neu erhobenen Befunde begrenzt.',
noIsh:'Amplifikationsklärung ausstehend; HER2-IHC 2+ allein genügt weder für klassische HER2-Positivität noch für eine gesicherte HER2-low-Einordnung.',
noPi:'PIK3CA nicht untersucht.',noBrca:'Tumor-BRCA/HRR nicht untersucht.',
piTherapy:'Bei geklärtem klassisch HER2-negativem HR-positiven Kontext: Capivasertib + Fulvestrant nach endokrinbasierter Therapie oder Alpelisib + Fulvestrant gemäß EU-Zulassung (postmenopausale Frauen/Männer); Menopausenstatus und klinische Eignung prüfen.',
piPending:'PIK3CA ist ein möglicher zusätzlicher Targetkontext; die HER2-Amplifikationsklärung ist vor vollständiger prädiktiver Einordnung ausstehend.',
her2Therapy:'HER2-low: Trastuzumab-Deruxtecan ist bei HR-positivem fortgeschrittenem Mammakarzinom nach mindestens einer endokrinen Therapie im metastasierten Setting zugelassen, sofern weitere endokrine Therapie als nächste Linie nicht geeignet ist.',
brcaTherapy:'Tumor-BRCA2 ist eine relevante Spur; für die zugelassene gBRCA-PARP-Indikation beim metastasierten Mammakarzinom muss die Keimbahnmutation bestätigt und der Vorbehandlungskontext geprüft werden. Keine Keimbahnherkunft aus 47 % VAF ableiten.',
family:'Aufgrund der Familienanamnese humangenetische Beratung und separate Normalprobenanalyse anbieten.',
material:'Elf verfügbare Schnitte überschritten. Aus diesem Material kein vollständiger Lauf ableitbar; Anforderung korrigieren oder weitere Materialgewinnung klären.',
pan:'PAN (acht Schnitte) + ISH (zwei Schnitte) ist technisch möglich, überschreitet aber das Kostenbudget. Fokussierte PIK3CA + BRCA/HRR + ISH benötigt acht Schnitte.',
budget:'Didaktisches Kostenbudget von 1050 Punkten überschritten.',
summary:'Aktuelle Metastasenbiologie mit ISH klären, PIK3CA und BRCA/HRR ergänzen. HER2-low erst bei IHC 2+/ISH negativ; Tumor-BRCA2 nicht als Keimbahnstatus interpretieren. Humangenetik separat empfehlen.',
turn:'Proteinexpression, Amplifikation und Keimbahn',documents:'Klinische Unterlagen',
reflex:'IHC 2+ ist bereits dokumentiert: ISH/FISH zur Klärung erforderlich.',repeat:'Bereits vorliegende IHC 2+; Wiederholung allein ersetzt ISH/FISH nicht.',
recommended:'Fallbezogen empfohlen',optional:'Optional / Kontext',notPriority:'Niedrige Priorität',priorLabel:'Vorliegende Rezeptorbiologie',ishLabel:'ERBB2-ISH/FISH',ihcLabel:'Eigene HER2-IHC',piLabel:'PIK3CA-Analyse',brcaLabel:'Tumor-BRCA/HRR',refLabel:'Humangenetische Weiterleitung',hrdLabel:'HRD-Score'
},en:{
order:'Additional molecular testing for treatment planning.',
clinical:'56-year-old woman with invasive breast carcinoma treated six years ago, now with liver and bone metastases; hepatic progression on endocrine therapy plus CDK4/6 inhibition.',
opening:'The current liver biopsy at progression shows ER/PgR-positive tumor biology and HER2 IHC 2+. Which additional diagnostic levels are needed for treatment planning and familial implications?',
prior:'Current metastasis: ER 80%, PgR 5%, HER2 IHC 2+ (equivocal for classical HER2 positivity). ISH clarification required.',
qc:'FFPE liver biopsy L3, approximately 45% tumor, adequate DNA; eleven sections available.',
ihc:'Repeat HER2 IHC 2+; no gene amplification conclusion without ISH.',
ish:'ERBB2 ISH/FISH: no amplification. Together with existing IHC 2+, HER2-low, classically HER2-negative.',
pi:'PIK3CA p.H1047R, pathogenic/activating.',
brca:'Pathogenic BRCA2 frameshift variant (loss of function), tumor VAF 47%. Germline origin undetermined.',
ref:'Genetic counseling and separate germline assessment using suitable normal tissue recommended; no germline test performed.',
hrd:'HRD score is not a mandatory predictive test in this breast cancer case and is not a surrogate for germline BRCA. No HRD result documented.',
complete:'Current receptor biology integrated with molecular markers: HR-positive, HER2-low (IHC 2+/ISH non-amplified), PIK3CA p.H1047R and pathogenic tumor BRCA2 frameshift. Tumor-only does not establish germline origin.',
partial:'Partial report: interpretation is limited to available and actually obtained results.',
noIsh:'Amplification status unresolved; HER2 IHC 2+ alone establishes neither classical HER2 positivity nor definitive HER2-low status.',
noPi:'PIK3CA not tested.',noBrca:'Tumor BRCA/HRR not tested.',
piTherapy:'With confirmed classically HER2-negative HR-positive disease: capivasertib plus fulvestrant after endocrine-based therapy or alpelisib plus fulvestrant per EU indication (postmenopausal women/men); check menopausal status and suitability.',
piPending:'PIK3CA is a potential additional target context; HER2 amplification status still needs clarification before integrated predictive interpretation.',
her2Therapy:'HER2-low: trastuzumab deruxtecan is EU-authorized in HR-positive advanced breast cancer after at least one endocrine therapy in the metastatic setting when further endocrine therapy is not suitable as the next line.',
brcaTherapy:'Tumor BRCA2 is an important clue; the approved gBRCA PARP indication in metastatic breast cancer requires confirmed germline mutation and review of prior treatments. VAF 47% does not establish germline origin.',
family:'Offer genetic counseling and separate normal sample testing given the family history.',
material:'Eleven available sections exceeded. No complete run can be inferred from this material; revise the order or clarify additional tissue.',
pan:'Pan panel (eight sections) plus ISH (two) is technically possible but exceeds the cost budget. Focused PIK3CA + BRCA/HRR + ISH requires eight sections.',
budget:'Didactic cost budget of 1050 points exceeded.',
summary:'Resolve current metastatic biology by ISH; add PIK3CA and BRCA/HRR. HER2-low requires IHC 2+/negative ISH; do not identify tumor BRCA2 as germline. Recommend separate genetic counseling.',
turn:'Protein expression, amplification and germline',documents:'Clinical documents',
reflex:'IHC 2+ already documented: ISH/FISH required for clarification.',repeat:'IHC 2+ already known; repeat IHC alone does not replace ISH/FISH.',
recommended:'Case-specific recommendation',optional:'Optional / contextual',notPriority:'Low priority',priorLabel:'Existing receptor biology',ishLabel:'ERBB2 ISH/FISH',ihcLabel:'Own HER2 IHC',piLabel:'PIK3CA assay',brcaLabel:'Tumor BRCA/HRR',refLabel:'Genetic counseling referral',hrdLabel:'HRD score'
}};
const words=()=>W[de()?'de':'en'];
P.register(CASE,(c,d,lang)=>{const w=W[lang==='de'?'de':'en'],intake=c.story.find(s=>s.id==='intake');if(intake?.items?.[1])intake.items[1][1]=w.clinical;if(intake?.items?.[2])intake.items[2][1]=w.order;
 if(c.result_sections){const results=[w.reflex,w.pi,w.brca,w.ref];c.result_sections.forEach((s,i)=>{if(results[i])s.result=results[i];});}
 c.complete_interpretation=w.complete;c.partial_interpretation=w.partial;c.optimal_summary=w.summary;
 if(d){d.opening_scene=w.opening;if(d.twist){d.twist.title=w.turn;d.twist.content=w.summary;}if(d.instructor_notes)d.instructor_notes.model_answer=w.summary+' '+w.brcaTherapy;
 const g=d.reasoning_gate_upgrade?.find(x=>x.id==='brca_origin');if(g)g.prompt=lang==='de'?'Angenommen, eine Tumor-NGS-Analyse zeigt eine pathogene BRCA2-Frameshift-Variante mit VAF nahe 50 %. Was darf daraus geschlossen werden?':'Suppose tumor NGS shows a pathogenic BRCA2 frameshift variant with VAF near 50%. What can be concluded?';}
});P.refresh(CASE);
const evidence=new WeakMap(),data=()=>state.report&&evidence.get(state.report);
function observe(){const t=totals(),ok=t.sections<=11,sel=new Set(state.selected),has=x=>ok&&sel.has(x),ish=has('her2_fish'),pi=has('pik3ca')||has('broad_pan_panel'),brca=has('tumor_brca_hrr')||has('broad_pan_panel');return {ok,ish,pi,brca,ihc:has('her2_ihc'),hrd:has('hrd_score'),ref:sel.has('germline_referral'),pan:sel.has('broad_pan_panel'),points:t.points,complete:ish&&pi&&brca};}
const missing=missingTests;missingTests=function(){if(!active())return missing.apply(this,arguments);let e=observe(),out=[];if(!e.ish)out.push('her2_fish');if(!e.pi)out.push('pik3ca');if(!e.brca)out.push('tumor_brca_hrr');return out;};
const score=patientScore;patientScore=function(){if(!active())return score.apply(this,arguments);const c=activeCase,e=observe();try{activeCase={...c,budget:{...c.budget,sections_max:11},required_groups:c.required_groups.map(g=>({...g,tests:e.ok?(g.id==='her2_status'?['her2_fish']:[...g.tests]):[]}))};return score.apply(this,arguments);}finally{activeCase=c;}};
const warn=warnings;warnings=function(){if(!active())return warn.apply(this,arguments);const c=activeCase;try{activeCase={...c,budget:{...c.budget,sections_max:11}};return warn.apply(this,arguments);}finally{activeCase=c;}};
const stat=methodStatus;methodStatus=function(id){if(!active())return stat.apply(this,arguments);const w=words();if(['her2_fish','pik3ca','tumor_brca_hrr','germline_referral'].includes(id))return{kind:'recommended',label:w.recommended};if(id==='hrd_score')return{kind:'low_value',label:w.notPriority};if(['her2_ihc','broad_pan_panel'].includes(id))return{kind:'optional',label:w.optional};return stat.apply(this,arguments);};
const rule=v15RuleRec;v15RuleRec=function(){const r=rule.apply(this,arguments);if((arguments[0]||activeCase)?.id!==CASE)return r;return {...r,recommended:['her2_fish','pik3ca','tumor_brca_hrr','germline_referral'],low_value_examples:[...new Set([...(r.low_value_examples||[]),'hrd_score'])]};};
const build=buildReport;
buildReport=function(){if(!active())return build.apply(this,arguments);const original=activeCase,w=words(),e=observe();let r;try{activeCase=P.case(CASE)||original;r=build.apply(this,arguments);}finally{activeCase=original;}
 r.kind=e.complete?'complete':'partial';r.findings=[[w.priorLabel,w.prior],['QC',w.qc]];
 if(e.ihc)r.findings.push([w.ihcLabel,w.ihc]);if(e.ish)r.findings.push([w.ishLabel,w.ish]);if(e.pi)r.findings.push([w.piLabel,w.pi]);if(e.brca)r.findings.push([w.brcaLabel,w.brca]);if(e.ref)r.findings.push([w.refLabel,w.ref]);if(e.hrd)r.findings.push([w.hrdLabel,w.hrd]);
 r.interpretation=[e.complete?w.complete:w.partial];if(!e.ok)r.interpretation.push(w.material);
 else {if(!e.ish)r.interpretation.push(w.noIsh);if(!e.pi)r.interpretation.push(w.noPi);if(!e.brca)r.interpretation.push(w.noBrca);if(e.pi)r.interpretation.push(e.ish?w.piTherapy:w.piPending);if(e.ish)r.interpretation.push(w.her2Therapy);if(e.brca)r.interpretation.push(w.brcaTherapy);}
 if(!e.ref)r.interpretation.push(w.family);if(e.points>1050)r.interpretation.push(w.budget);if(e.pan)r.interpretation.push(w.pan);evidence.set(r,e);return r;};
const mb=missingButton;missingButton=function(){if(active()&&data()&&!data().ok)return '';return mb.apply(this,arguments);};
function resultText(){const r=state.report,w=words();if(!r)return '<p>'+esc(w.partial)+'</p>';return r.interpretation.map(x=>'<p>'+esc(x)+'</p>').join('');}
const twist=v17TwistBlock;v17TwistBlock=function(){if(!active())return twist.apply(this,arguments);return state.report&&state.finalized?'<div class="v17-twist"><h4>'+esc(words().turn)+'</h4>'+resultText()+'</div>':'';};
const debrief=v17DebriefBlock;v17DebriefBlock=function(){if(!active())return debrief.apply(this,arguments);if(state.step==='report'||!state.finalized)return '';return '<div class="v17-debrief"><h3>Deep-Dive Debrief</h3>'+resultText()+'<p>'+esc(words().summary)+'</p></div>';};
const exportTwist=v18TwistHtml;v18TwistHtml=function(){if(!active())return exportTwist.apply(this,arguments);return state.report?'<h2>'+esc(words().turn)+'</h2>'+resultText():'';};
const optimal=optimalSummaryText;optimalSummaryText=function(){return active()?words().summary:optimal.apply(this,arguments);};
const caps={'01_order':['Anforderungsschein','Referral form'],'02_prior':['Initialer Rezeptorbefund','Baseline receptor report'],'03_ct':['CT Leber','Liver CT'],'04_histo':['HE und Rezeptorprofil','H&E and receptor profile'],'05_material':['Materialprüfung L3','L3 tissue inventory'],'06_fish':['ERBB2-ISH/FISH','ERBB2 ISH/FISH'],'07_pik3ca':['PIK3CA-Befund','PIK3CA result'],'08_brca':['Tumor-BRCA2','Tumor BRCA2'],'09_mtb':['Integrierter MTB-Befund','Integrated MTB report']},prelim={intake:['01_order'],history:['02_prior','03_ct'],histo:['04_histo'],material:['05_material']};
function figures(keys){if(!keys.length)return '';const lang=de()?0:1;return '<aside class="mamma48-evidence"><h4>'+esc(words().documents)+'</h4><div class="mamma48-grid">'+keys.map(k=>{const title=caps[k][lang],url=FOLDER+k+'.webp';return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+url+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+url+'" alt="'+esc(title)+'"></a></figure>';}).join('')+'</div></aside>';}
const content=renderContent;renderContent=function(){let html;const c=activeCase;if(active()&&state.step==='order'){try{activeCase={...c,budget:{...c.budget,sections_max:11}};html=content.apply(this,arguments);}finally{activeCase=c;}}else html=content.apply(this,arguments);if(!active()||typeof html!=='string')return html;const w=words(),e=data();if(state.step==='order'){for(const [id,info] of [['her2_ihc',w.repeat],['her2_fish',w.reflex],['hrd_score',w.hrd],['broad_pan_panel',w.pan]]){const start=html.indexOf("toggleTest('"+id+"')");if(start<0)continue;const end=html.indexOf('</label>',start);if(end<0)continue;const part=html.slice(start,end).replace(/(<div class="small muted(?: method-info)?">)[\s\S]*?(<\/div>)/,'$1'+esc(info)+'$2');html=html.slice(0,start)+part+html.slice(end);}}
 let keys=[...(prelim[state.step]||[])];if(state.step==='report'&&e?.ok){if(e.ish)keys.push('06_fish');if(e.pi)keys.push('07_pik3ca');if(e.brca)keys.push('08_brca');}if(state.step==='mtb'&&state.finalized&&e?.complete)keys.push('09_mtb');
 const correction=state.step==='report'&&e&&!e.ok?'<div class="warnbox"><p>'+esc(w.material)+'</p><button class="btn primary" onclick="gotoStep(\'order\')">'+(de()?'Auftrag korrigieren':'Revise order')+'</button></div>':'';
 const more=figures(keys)+correction;if(!more)return html;const end=html.lastIndexOf('</section>');return end>=0?html.slice(0,end)+more+html.slice(end):html+more;};
const css=document.createElement('style');css.id='mamma48-evidence-css';css.textContent='.mamma48-evidence{margin:18px 0 4px;border-top:1px solid #d5e0e9;padding-top:10px}.mamma48-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:14px}.mamma48-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}.mamma48-grid figcaption{font-weight:750;padding:9px 11px;background:white}.mamma48-grid a{display:block}.mamma48-grid img{display:block;width:100%;height:auto;object-fit:contain}.mamma48-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}';document.head.appendChild(css);
})();
