/* A6.16 dot18: LAB_QM_001 presentation only. */
(function(){
'use strict';
const ID='LAB_QM_001_v1_3',DIR='assets/lab_qm_001/';
const active=()=>typeof activeCase!=='undefined'&&activeCase?.id===ID;
const locale=()=>{const l=document.body?.getAttribute('data-molpath-lang')||localStorage.getItem('molpath_lang')||'de';return window.MolPathLanguageRegistry?.normalize?.(l)||l};
const de=()=>locale()==='de',tr=(a,b)=>de()?a:b;
const assets={
 '01_lims':['LIMS · Identitätssicherung','LIMS · identity verification',1600,905],
 '02_nachdruck':['Druckprotokoll · Etikettennachdruck','Print log · label reprint',1600,855],
 '03_rekonstruktion':['Gesprächsnotiz · rekonstruierte Vorkommnisse','Interview note · reconstructed events',1131,1349],
 '04_meldung':['Nachträgliche Near-Miss-Meldung · Muster','Example retrospective near-miss report',1131,1444],
 '05_nachverfolgung':['QM-Nachverfolgung · offene Prüfung','QM follow-up · review open',1131,1387]
};
const copy={
 de:{core:'Near Miss sachlich erfassen und auswerten',title:'Abweichung informell gelöst, nicht gemeldet → Near Miss sachlich erfassen',proc:'Technische oder workflowbezogene Ursache des Barcodeproblems prüfen und eine geeignete Maßnahme festlegen. Bei wiederkehrendem Trend Bedarf einer formalen CAPA bewerten.',effect:'Angemessene Nachverfolgung der festgelegten Maßnahmen: zeitnahe Meldeerfassung und Trend der Barcodeprobleme prüfen.',event:'Hinweis im Team auf einen weiteren ähnlichen Vorfall in dieser Woche.',twist:'Im Gespräch nennen Mitarbeitende drei weitere ähnliche, bisher informell gelöste Barcode-Workarounds im vergangenen Monat. Eines dieser früheren Ereignisse fällt laut Team ebenfalls in diese Woche. Die Angaben sind zunächst mündlich rekonstruiert und anhand verfügbarer Unterlagen abzugleichen.',why:'Ein wiederkehrendes Prozesssignal wird sichtbar, das mangels früherer Meldungen nicht systematisch im QM-Trend erkennbar war. Die konkrete Ursache und der Bedarf einer formalen CAPA sind zu prüfen.',summary:'Near Miss nachträglich sachlich erfassen; erfolgreiche Doppelkontrolle, korrekte Identität und fehlenden Patientenimpact dokumentieren. Weitere gleichartige Vorkommnisse rekonstruieren, technische und workflowbezogene Ursachen prüfen, Meldekriterien und Lernzweck klären. Bei bestätigter Systematik angemessene Maßnahmen und Bedarf einer formalen CAPA bewerten; Wirksamkeit festgelegter Maßnahmen nachverfolgen. Keine bewusste Vertuschung oder individuelle Schuld aus der unterlassenen Meldung ableiten.'},
 en:{core:'Record and review the near miss factually',title:'Deviation resolved informally but not reported → record the near miss',proc:'Investigate technical or workflow-related causes of the barcode issue and determine appropriate action. If recurrence is confirmed, assess the need for formal CAPA.',effect:'Follow up on the actions defined: review timely reporting and the trend in barcode issues.',event:'The team recalls another similar incident this week.',twist:'During the discussion, staff recall three further similar barcode workarounds in the past month, previously resolved informally. The team recalls one of those earlier events in the same week. These are initially reconstructed verbal reports, to be checked against available records.',why:'A recurring process signal becomes visible that was not captured systematically in the QM trend because earlier events had not been reported. The specific cause and need for formal CAPA must be assessed.',summary:'Record the near miss retrospectively and factually. Document the effective double check, correct identity and absence of patient impact. Reconstruct similar events, investigate technical and workflow-related causes, and clarify reporting criteria and the learning purpose. Where recurrence is substantiated, assess appropriate action and the need for formal CAPA; follow the effectiveness of defined measures. Do not infer deliberate concealment or individual blame from the omitted report.'}
};
const projection=window.MolPathPresentationA6;
projection.register(ID,(c,d,l)=>{
 const t=copy[l]||copy.en;
 if(c){c.core_decision=t.core;c.optimal_summary=t.summary;
 if(c.v15){c.v15.core_decision=t.core;c.v15.title=t.title}
 const proc=c.capa_components?.find(x=>x.id==='process_fix');if(proc)proc.label=t.proc;
 const eff=c.capa_components?.find(x=>x.id==='effectiveness');if(eff)eff.label=t.effect;
 }
 const meta=projection.meta(ID);if(meta){meta.core_decision=t.core;meta.title=t.title}
 if(!d)return;
 const e=d.pre_results?.find(x=>x.label==='Drucker'||x.title==='Drucker'||x.label==='Printer'||x.title==='Printer')||d.pre_results?.[3];
 if(e){e.value=t.event;e.content=t.event}
 if(d.twist){d.twist.content=t.twist;d.twist.why_critical=t.why}
 if(d.instructor_notes)d.instructor_notes.model_answer=t.summary;
});
projection.refresh(ID);
const prevTwist=v17TwistBlock;
v17TwistBlock=function(){if(active()&&!state.finalized&&['run_overview','qc_event','reasoning','decision'].includes(state.step))return '<div class="v18-twist-placeholder">'+esc(tr('Weitere Angaben aus dem Teamgespräch folgen bei der Ursachenanalyse.','Further details from the team discussion follow during root cause analysis.'))+'</div>';return prevTwist.apply(this,arguments)};
function asset(key,heading,notice=''){
 const [a,b,w,h]=assets[key],title=esc(tr(a,b)),src=DIR+key+'.webp';
 return '<aside class="labpre-a616-evidence labqm1-a616-evidence"><h4>'+esc(heading)+'</h4>'+(notice?'<p class="small muted">'+esc(notice)+'</p>':'')+'<div class="labpre-a616-grid"><figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="'+w+'" height="'+h+'" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure></div></aside>';
}
const prior=renderContent;
renderContent=function(){
 let html=prior.apply(this,arguments);
 if(!active()||typeof html!=='string')return html;
 const step=state.step,head=tr('Unterlagen zum Vorgang','Supporting records');
 let extra='';
 if(step==='run_overview')extra=asset('01_lims',head);
 else if(step==='qc_event')extra=asset('02_nachdruck',head);
 else if(step==='decision')return html.replace('<h3>Run freigeben oder sperren?</h3>','<h3>'+esc(tr('Wie gehen Sie mit dem Near Miss um?','How should the near miss be handled?'))+'</h3>');
 else if(step==='root_cause')extra=asset('03_rekonstruktion',tr('Nachfrage beim Team','Team interview'));
 else if(step==='capa')extra=asset('04_meldung',tr('QM-Unterlage zur Bearbeitung','QM record for review'),tr('Muster einer nachträglichen Erfassung; keine Bewertung Ihrer bisherigen Entscheidung.','Example of retrospective documentation; not an evaluation of your previous choice.'));
 else if(step==='audit')extra=asset('05_nachverfolgung',tr('QM-Nachverfolgung','QM follow-up'),tr('Offene Prüfungen sind noch nicht abgeschlossen.','Outstanding reviews have not yet been completed.'));
 if(!extra)return html;
 const end=html.lastIndexOf('</section>');return end<0?html+extra:html.slice(0,end)+extra+html.slice(end);
};
})();
