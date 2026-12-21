/* A6.16 dot16: presentation for LAB_AUDIT_001 only. */
(function () {
  'use strict';
  const ID = 'LAB_AUDIT_001_v1_3', DIR = 'assets/lab_audit_001/';
  const active = () => typeof activeCase !== 'undefined' && activeCase?.id === ID;
  const locale=()=>{
    const l=document.body?.getAttribute('data-molpath-lang') || localStorage.getItem('molpath_lang') || 'de';
    return window.MolPathLanguageRegistry?.normalize?.(l) || l;
  };
  const assets =
{"01_audit_stichprobe": ["Audit-Stichprobenzettel · historischer Nachweis", "Audit sampling sheet · historical evidence", 1161, 1248], "02_kompetenzakte": ["Kompetenzakte · dokumentierter Stand", "Competence record · documented status", 1911, 1030], "03_dms_historie": ["DMS-Versionshistorie · Tätigkeitsbezug", "DMS version history · activity date", 1911, 1022], "04_sop_vergleich": ["SOP-Revisionsvergleich · neuer Hard-Stop", "SOP revision comparison · new hard stop", 1911, 1026], "05_impact_arbeitsliste": ["Impact-Arbeitsliste · Auditfall und Grenzfälle", "Impact review worklist · sample and borderline cases", 1911, 1036], "06_change_control": ["Change-Control-Antrag · Entwurf", "Change-control request · draft", 1911, 1124], "07_auditantwort": ["Fallbezogene Auditantwort · Muster", "Example case-specific audit response", 1161, 1371]}  ;
  const copy = {
    de:{
      heading:'Was legen wir im Audit vor?',
      guard:'Der fallbezogene Impact-Abgleich folgt in der Ursachenanalyse.',
      decision:'Historisch gültige SOP und unveränderte Kompetenzakte zeigen. Den fehlenden separaten Nachweis zur Änderung in v4.3 offen benennen, Änderungsinhalt und Auswirkungen prüfen und bei Bedarf Abweichung, Nachqualifizierung und CAPA einleiten.',
      cause:'Prüfen, wie die entscheidungsrelevante Revision ohne nachvollziehbaren separaten Qualifizierungsnachweis wirksam wurde.',
      causeFeedback:'Richtig: Das ist ein Prüfauftrag für Change Control und keine bereits nachgewiesene systemische Ursache.',
      task:'Beantworten Sie die Auditfrage zum damaligen SOP-Stand und zum Kompetenznachweis. Prüfen Sie, ob die Nachweislücke bei dieser Änderung fachliche Auswirkungen haben kann.',
      twist:'v4.3 führte einen neuen Hard-Stop für eine klinisch kritische Coverage-Region ein. Im geprüften Fall war die Coverage dort gut; die Stoppregel griff nicht. Zwei weitere Fälle derselben Woche lagen im Grenzbereich und werden einzeln geprüft. Ein fehlerhafter Befund ist damit nicht nachgewiesen.',
      why:'Die neue Entscheidungsregel ist für die Kompetenzprüfung relevant. Der Nachweis fehlt, aber daraus folgt weder fehlende Kompetenz oder Autorisierung noch automatisch ein fehlerhafter Befund.',
      summary:'Für die Auswertung und Befundvorbereitung am 04.08.2026 galt NGS-AN-014 v4.3. Historische Gültigkeit und Kompetenzakte unverändert zeigen: v4.2 qualifiziert, für die Änderung in v4.3 kein separater Nachweis. Kompetenz und Rollenfreigabe getrennt prüfen. Der Hard-Stop griff im Stichprobenfall nicht; zwei Grenzfälle bleiben in der Impact-Prüfung. Nachqualifizierung mit tatsächlichem Datum dokumentieren. Ursachenprüfung, Maßnahmen und Wirksamkeitsprüfung sind nicht abgeschlossen.'
    },
    en:{
      heading:'What evidence should we present at the audit?',
      guard:'The case-specific impact review follows in the root cause analysis.',
      decision:'Present the SOP valid at the time and the unaltered competence record. Disclose the missing separate record for the v4.3 change, assess the change and its impact, and initiate a deviation, competency reassessment and CAPA if needed.',
      cause:'Investigate how the revision affecting decisions came into effect without a traceable separate competence record for the change.',
      causeFeedback:'Correct: this calls for change-control investigation; it is not an established systemic root cause.',
      task:'Answer the audit question about the SOP valid at the time and the competence evidence. Assess whether the evidence gap for this change may have affected the work.',
      twist:'v4.3 introduced a new hard stop for a clinically critical coverage region. Coverage was good in the sampled case, so the stop did not apply. Two other cases from the same week were borderline and require individual review. No erroneous report has been established on this basis.',
      why:'The new decision rule matters to competency assessment. The missing record alone does not establish a lack of competence or authorisation, or an erroneous report.',
      summary:'NGS-AN-014 v4.3 was in effect for the analysis and report preparation on 4 August 2026. Present the historical validity record and the unaltered competence record: qualified for v4.2, no separate record for the v4.3 change. Assess competence and role authorisation separately. The hard stop did not apply to the audit sample; two borderline cases remain under impact review. Document any subsequent qualification using the actual date. Root cause investigation, corrective actions and effectiveness checks are not complete.'
    }
  };
  const headingByLocale={ro:'Ce dovezi prezentăm la audit?',el:'Τι παρουσιάζουμε στον έλεγχο;',es:'¿Qué presentamos en la auditoría?',fr:'Quels éléments présentons-nous à l’audit ?',ru:'Что предъявить при аудите?',tr:'Denetimde hangi kayıtları sunarız?',ar:'ما الأدلة التي نقدمها في التدقيق؟',fa:'چه مدارکی در ممیزی ارائه می‌کنیم؟',uk:'Які докази надаємо під час аудиту?'};
  const projection = window.MolPathPresentationA6;
  projection.register(ID, function (projectedCase, deep, l) {
    const t=copy[l] || copy.en;
    if (projectedCase) {
      projectedCase.optimal_summary = t.summary;
      const decision = projectedCase.decision_options?.find?.(o => o.id==='show_historic_assess');
      if(decision) decision.label=t.decision;
      const change=projectedCase.root_cause_options?.find?.(o=>o.id==='change_control');
      if(change) {change.label=t.cause;change.feedback=t.causeFeedback;}
    }
    if (!deep) return;
    deep.decision_task=t.task;
    if (deep.twist) {deep.twist.content=t.twist;deep.twist.why_critical=t.why;}
    const optimal=deep.result_packages?.find?.(p=>p.id==='transparent_scope');
    if (optimal) optimal.result=t.summary;
    if (deep.instructor_notes) deep.instructor_notes.model_answer=t.summary;
  });
  projection.refresh(ID);
  const twist = v17TwistBlock;
  v17TwistBlock = function () {
    if (active() && ['run_overview','qc_event','reasoning','decision'].includes(state.step)) {
      return '<div class="v18-twist-placeholder" data-labaudit1-pending="1">'
        +esc((copy[locale()]||copy.en).guard)+'</div>';
    }
    return twist.apply(this, arguments);
  };
  function section(key, heading) {
    const [de,en,width,height]=assets[key], title=esc(locale()==='de'?de:en), src=DIR+key+'.webp';
    return '<aside class="labpre-a616-evidence labaudit1-a616-evidence" aria-label="'+esc(heading)+'"><h4>'+esc(heading)+'</h4>'
      +'<div class="labpre-a616-grid"><figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="'+width+'" height="'+height+'" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure></div></aside>';
  }
  const prior = renderContent;
  renderContent = function () {
    const html = prior.apply(this, arguments);
    if (!active() || typeof html !== 'string') return html;
    const step = state.step, l=locale(), de=l==='de', records=de?'Unterlagen zum Audit':'Audit records';
    let extra='';
    if (step === 'run_overview') extra=section('01_audit_stichprobe',records);
    else if (step === 'qc_event') extra=section('02_kompetenzakte',records);
    else if (step === 'reasoning') {
      return html
        .replace(/<div class="gate-question"><h4>1\.[\s\S]*?<\/h4>/,h=>h+section('03_dms_historie',de?'Unterlage zu Frage 1':'Evidence for question 1'))
        .replace(/<div class="gate-question"><h4>2\.[\s\S]*?<\/h4>/,h=>h+section('04_sop_vergleich',de?'Unterlage zu Frage 2':'Evidence for question 2'));
    } else if (step === 'decision') {
      return html.replace('<h3>Run freigeben oder sperren?</h3>','<h3>'+esc(headingByLocale[l] || (copy[l] || copy.en).heading)+'</h3>');
    } else if (step === 'root_cause') {
      extra=section('05_impact_arbeitsliste',records);
    } else if (step === 'capa') extra=section('06_change_control',records);
    else if (step === 'audit' && state.finalized && state.lab.finalized && state.lab.decision === 'show_historic_assess') {
      extra=section('07_auditantwort',de?'Muster für den gewählten Pfad':'Example for the selected route');
    }
    if (!extra) return html;
    const end=html.lastIndexOf('</section>');
    return end<0 ? html+extra : html.slice(0,end)+extra+html.slice(end);
  };
})();
