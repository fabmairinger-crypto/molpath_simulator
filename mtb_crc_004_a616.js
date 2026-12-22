/* A6.16 dot46: MTB_CRC_004 only. Active archived-block request and no clinical biomarker release. */
(function(){
'use strict';
const CASE='MTB_CRC_004_v1_3', FOLDER='assets/mtb_crc_004/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===CASE;
const P=window.MolPathPresentationA6;
const de=()=> (window.MolPathI18n?.getLang?.()||document.documentElement.lang||'de')==='de';
const W={de:{
 order:'RAS/BRAF, MMR/MSI vor Systemtherapiebeginn. Repräsentatives Tumorgewebe, Block A1.',
 pre:'Anforderung, Blockbezeichnung und Histologie sind diskordant: A1 gehört zur früheren Polypektomie, B7 zum Resektat desselben Patienten. Kein prädiktiver Befund aus A1 für das invasive Karzinom freigabefähig.',
 he:'Kontroll-HE A1: tubulovillöses Adenom mit hochgradiger intraepithelialer Neoplasie. Kein sicher invasives Karzinom.',
 req:'Resektionsblock B7 aus dem Archiv aktiv angefordert. Eingang, Identität und Repräsentativität noch zu prüfen; keine neue invasive Biopsie erforderlich, solange geeignetes Archivmaterial verfügbar ist.',
 noHe:'Kontroll-HE/Blockabgleich als aktiver Arbeitsschritt fehlt.',noReq:'B7 ist im Archiv dokumentiert, aber noch nicht aktiv angefordert.',
 noProfile:'Molekulare Freigabe am A1 gestoppt. RAS/BRAF/MMR/MSI für das invasive Karzinom ausstehend; erst am eingegangenen, überprüften B7 untersuchen.',
 unsafe:'Molekulare Untersuchungen am nicht repräsentativen Block A1 sind zu stoppen. Auftrag korrigieren; kein vorliegender B7-Befund und keine Freigabe aus A1.',
 raw:'Hypothetisches, gesperrtes NGS-Rohbefund-Beispiel am Adenom A1: plausible APC-Alteration, beispielhaft kein RAS/BRAF-Treiber. Keine Messdaten oder tatsächlich validierte Assayabdeckung belegt. Darf keinesfalls als Profil des invasiven CRC ausgegeben werden.',
 complete:'Kontroll-HE und aktive Archivblock-Nachforderung erfolgt; prädiktive Analytik/Freigabe an A1 gestoppt. B7 noch nicht eingegangen. Materialdiskrepanz, Nachforderungsgrund und Kommunikation dokumentieren.',
 partial:'Materialklärung unvollständig. Kein prädiktives Tumorprofil des metastasierten invasiven CRC freigeben.',
 timing:'MTB in vier Tagen, reguläre Nachforderungs-TAT fünf Arbeitstage: Zwischeninformation an die Klinik; endgültige Analytik erst nach geprüftem Eingang von B7.',
 requestLabel:'Archivblock B7 nachfordern',requestInfo:'Hier Archivblock B7 aus der vorhandenen Sigmaresektion anfordern, nicht automatisch eine erneute invasive Biopsie. Eingang und Kontroll-HE anschließend prüfen.',
 summary:'Kontroll-HE/Blockidentität prüfen, prädiktive Diagnostik am A1 stoppen, B7 aktiv aus dem Archiv nachfordern und Diskrepanz kommunizieren. Erst nach Eingang und Kontrolle von B7 reguläre RAS/BRAF/MMR/MSI-Diagnostik durchführen.',
 stop:'Freigabestopp',preLabel:'Präanalytik',heLabel:'Kontroll-HE A1',rawLabel:'Hypothetisches gesperrtes NGS-Beispiel',turn:'Materialidentität und klinische Validität',documents:'Klinische Unterlagen',
 instructor:'Musterpfad: HE-Reevaluation A1, Blockidentität/Materialdiskrepanz dokumentieren; keine prädiktive Freigabe aus A1. B7 aktiv aus dem Archiv nachfordern, bis zum Eingang Zwischeninformation. Keine molekularen Ergebnisse von B7 vorwegnehmen.'
},en:{
 order:'RAS/BRAF, MMR/MSI before systemic therapy. Representative tumor tissue, block A1.',
 pre:'Order, block identifier and histology are discordant: A1 belongs to the prior polypectomy, B7 to the resection from the same patient. No predictive finding from A1 can be released for invasive carcinoma.',
 he:'Review H&E A1: tubulovillous adenoma with high-grade intraepithelial neoplasia. No definite invasive carcinoma.',
 req:'Resection block B7 actively requested from the archive. Receipt, identity and representativeness still need verification; no new invasive biopsy required while suitable archival tissue exists.',
 noHe:'Active H&E review/block check has not been performed.',noReq:'B7 is documented in the archive but has not been actively requested.',
 noProfile:'Molecular release from A1 stopped. RAS/BRAF/MMR/MSI of invasive carcinoma pending; test only after verified receipt of B7.',
 unsafe:'Stop molecular testing on non-representative A1. Revise order; no B7 result available and no clinical release from A1.',
 raw:'Hypothetical quarantined NGS raw-result example from adenoma A1: plausible APC alteration, illustrative absence of RAS/BRAF driver. No measured data or actual validated assay coverage established. Must never be released as invasive CRC profile.',
 complete:'H&E review and active archival-block request performed; predictive testing/release on A1 stopped. B7 not yet received. Document discrepancy, reason for request and communication.',
 partial:'Material clarification incomplete. Do not release a predictive tumor profile for metastatic invasive CRC.',
 timing:'MTB in four days, routine material-request turnaround five working days: interim information to the clinic; definitive testing only after verified receipt of B7.',
 requestLabel:'Request archived block B7',requestInfo:'Request archived B7 from the existing sigmoid resection, not automatically a new invasive biopsy. Verify receipt and H&E before testing.',
 summary:'Review H&E/block identity, stop predictive testing on A1, actively request B7 from the archive, and communicate the discrepancy. Perform RAS/BRAF/MMR/MSI only after receipt and verification of B7.',
 stop:'Release hold',preLabel:'Preanalytics',heLabel:'Review H&E A1',rawLabel:'Hypothetical quarantined NGS example',turn:'Material identity and clinical validity',documents:'Clinical documents',
 instructor:'Model pathway: review H&E A1, document identity/material discrepancy, no predictive release from A1. Actively request B7 from the archive and give interim information until receipt. Do not anticipate B7 molecular results.'
}};
const words=()=>W[de()?'de':'en'];const SAFE=['he_review','rebiopsy_tissue'];
P.register(CASE,(c,d,lang)=>{const w=W[lang==='de'?'de':'en'];const intake=c.story.find(s=>s.id==='intake');if(intake?.items?.[2])intake.items[2][1]=w.order;
 if(c.result_sections?.[0])c.result_sections[0].result=w.he;if(c.always_findings?.[0])c.always_findings[0]=[w.preLabel,w.pre];c.complete_interpretation=w.complete;c.partial_interpretation=w.partial;c.optimal_summary=w.summary;
 if(d){if(d.twist){d.twist.title=w.turn;d.twist.content=lang==='de'?'Technisch plausible Daten können bei nicht repräsentativem Material klinisch unbrauchbar sein.':'Technically plausible data can be clinically unusable when material is not representative.';}
  const raw=d.result_packages?.find(x=>x.id==='premature');if(raw)raw.result=w.raw;
  if(d.instructor_notes)d.instructor_notes.model_answer=w.instructor;
 }
});P.refresh(CASE);
const evidence=new WeakMap();const data=()=>state.report&&evidence.get(state.report);
function observe(){const selected=new Set(state.selected),he=selected.has('he_review'),request=selected.has('rebiopsy_tissue'),unsafe=[...selected].some(x=>!SAFE.includes(x)),raw=unsafe&&['colon_ngs_panel','broad_pan_panel'].some(x=>selected.has(x));return {he,request,unsafe,raw,safe:he&&request&&!unsafe};}
// Clinical completion requires two active actions. Use the existing score formula
// and cap mechanism with a detached, case-local group view, never mutate canonical data.
const miss=missingTests;missingTests=function(){if(!active())return miss.apply(this,arguments);const e=observe(),out=[];if(!e.he)out.push('he_review');if(!e.request)out.push('rebiopsy_tissue');if(e.unsafe&&out.length===0)out.push('he_review');return out;};
const score=patientScore;patientScore=function(){if(!active())return score.apply(this,arguments);const c=activeCase;try{activeCase={...c,required_groups:[...c.required_groups,{id:'archive_request',label:words().requestLabel,tests:['rebiopsy_tissue'],suggest:'rebiopsy_tissue'}]};return score.apply(this,arguments);}finally{activeCase=c;}};
const status=methodStatus;methodStatus=function(id){if(!active())return status.apply(this,arguments);if(id==='rebiopsy_tissue')return {kind:'recommended',label:de()?'Archivblock-Nachforderung':'archive request'};if(id==='he_review')return status.apply(this,arguments);return {kind:'invalid',label:de()?'Nicht am A1 durchführen':'Do not perform on A1'};};
const rule=v15RuleRec;v15RuleRec=function(){const r=rule.apply(this,arguments);if((arguments[0]||activeCase)?.id!==CASE)return r;return {...r,recommended:[...new Set([...(r.recommended||[]),'rebiopsy_tissue'])]};};
const labels=labelsFor;labelsFor=function(ids){const out=labels.apply(this,arguments);if(!active())return out;return out.map((x,i)=>ids[i]==='rebiopsy_tissue'?words().requestLabel:x);};
const row=testRow;testRow=function(t){if(!active()||t.id!=='rebiopsy_tissue')return row.apply(this,arguments);const w=words();const html=row.call(this,t);return html.replace(/<b>[^<]*<\/b>/,'<b>'+esc(w.requestLabel)+'</b>').replace(/(<div class="small muted method-info">)[\s\S]*?(<\/div>)/,'$1'+esc(w.requestInfo)+'$2');};
const build=buildReport;
buildReport=function(){if(!active())return build.apply(this,arguments);const original=activeCase,w=words(),e=observe();let r;try{activeCase=P.case(CASE)||original;r=build.apply(this,arguments);}finally{activeCase=original;}
 r.kind=e.safe?'complete':'partial';r.findings=[[w.preLabel,w.pre]];if(e.he)r.findings.push([w.heLabel,w.he]);if(e.request)r.findings.push([w.requestLabel,w.req]);if(e.raw)r.findings.push([w.rawLabel,w.raw]);r.findings.push([w.stop,w.noProfile]);r.interpretation=[e.safe?w.complete:w.partial];if(!e.he)r.interpretation.push(w.noHe);if(!e.request)r.interpretation.push(w.noReq);if(e.unsafe)r.interpretation.push(w.unsafe);if(e.request)r.interpretation.push(w.timing);r.warnings.push([e.unsafe?'bad':'warn',w.noProfile]);evidence.set(r,e);return r;};
const missingUi=missingButton;missingButton=function(){if(active()&&data()?.unsafe)return '';return missingUi.apply(this,arguments);};
function resultText(){const e=data(),w=words();if(!e)return '<p>'+esc(w.partial)+'</p>';const out=[e.safe?w.complete:w.partial,w.noProfile];if(!e.he)out.push(w.noHe);if(!e.request)out.push(w.noReq);if(e.unsafe)out.push(w.unsafe);if(e.raw)out.push(w.raw);if(e.request)out.push(w.timing);return out.map(x=>'<p>'+esc(x)+'</p>').join('');}
const twist=v17TwistBlock;v17TwistBlock=function(){if(!active())return twist.apply(this,arguments);return state.report&&state.finalized?'<div class="v17-twist"><h4>'+esc(words().turn)+'</h4>'+resultText()+'</div>':'';};
const debrief=v17DebriefBlock;v17DebriefBlock=function(){if(!active())return debrief.apply(this,arguments);if(state.step==='report'||!state.finalized)return '';return '<div class="v17-debrief"><h3>Deep-Dive Debrief</h3>'+resultText()+'<p>'+esc(words().summary)+'</p></div>';};
const exportTwist=v18TwistHtml;v18TwistHtml=function(){if(!active())return exportTwist.apply(this,arguments);return state.report?'<h2>'+esc(words().turn)+'</h2>'+resultText():'';};
const optimal=optimalSummaryText;optimalSummaryText=function(){return active()?words().summary:optimal.apply(this,arguments);};
const captions={'01_order':['Anforderungsschein','Referral form'],'02_lis':['LIS-Blockabgleich A1/B7','LIS block reconciliation A1/B7'],'03_a1_he':['Kontroll-HE A1','Review H&E A1'],'04_b7_archive':['Archivbefund B7','Archived B7 histology'],'05_qc':['Materialprüfung / QC','Material assessment / QC'],'06_quarantine':['Gesperrtes NGS-Beispiel','Quarantined NGS example'],'07_request':['Archivblock-Nachforderung','Archived block request']};
const prelim={intake:['01_order'],history:['02_lis'],histo:['03_a1_he','04_b7_archive'],material:['05_qc']};
function figures(keys){if(!keys.length)return '';const lang=de()?0:1;return '<aside class="crc46-evidence"><h4>'+esc(words().documents)+'</h4><div class="crc46-grid">'+keys.map(k=>{const title=captions[k][lang],url=FOLDER+k+'.webp';return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+url+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+url+'" alt="'+esc(title)+'"></a></figure>';}).join('')+'</div></aside>';}
const content=renderContent;renderContent=function(){let html=content.apply(this,arguments);if(!active()||typeof html!=='string')return html;if(state.step==='order'){const marker=html.indexOf("toggleTest('rebiopsy_tissue')");if(marker>=0){const end=html.indexOf('</label>',marker);if(end>marker){const part=html.slice(marker,end).replace(/<b>[^<]*<\/b>/,'<b>'+esc(words().requestLabel)+'</b>').replace(/(<div class="small muted method-info">)[\s\S]*?(<\/div>)/,'$1'+esc(words().requestInfo)+'$2');html=html.slice(0,marker)+part+html.slice(end);}}}let keys=[...(prelim[state.step]||[])];const e=data();if(state.step==='report'&&e?.raw)keys.push('06_quarantine');if(state.step==='report'&&e?.safe)keys.push('07_request');if(state.step==='mtb'&&state.finalized&&state.report?.kind==='complete'&&e?.safe)keys.push('07_request');const correction=(state.step==='report'&&e?.unsafe)?'<div class="warnbox"><p>'+esc(words().unsafe)+'</p><button class="btn primary" onclick="gotoStep(\'order\')">'+(de()?'Auftrag korrigieren':'Revise order')+'</button></div>':'';const notice=(state.step==='report'||state.step==='lab')&&e?'<div class="warnbox"><b>'+esc(de()?'Materialklärung – keine prädiktive Befundfreigabe':'Material clarification – no predictive result release')+'</b><p>'+esc(words().noProfile)+'</p></div>':'';if(state.step==='report'&&e?.safe)html=html.replace(/<h3>Vollständiger Befund<\/h3>|<h3>Complete report<\/h3>/gi,'<h3>'+esc(de()?'Materialklärung abgeschlossen – Biomarker ausstehend':'Material clarification complete – biomarkers pending')+'</h3>');const more=notice+figures(keys)+correction;if(!more)return html;const end=html.lastIndexOf('</section>');return end>=0?html.slice(0,end)+more+html.slice(end):html+more;};
const css=document.createElement('style');css.id='crc46-evidence-css';css.textContent='.crc46-evidence{margin:18px 0 4px;border-top:1px solid #d5e0e9;padding-top:10px}.crc46-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:14px}.crc46-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}.crc46-grid figcaption{font-weight:750;padding:9px 11px;background:white}.crc46-grid a{display:block}.crc46-grid img{display:block;width:100%;height:auto;object-fit:contain}.crc46-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}';document.head.appendChild(css);
})();
