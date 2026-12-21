/* A6.16 dot15: presentation for LAB_DOC_002 only. */
(function () {
  'use strict';
  const ID = 'LAB_DOC_002_v1_3', DIR = 'assets/lab_doc_002/';
  const active = () => typeof activeCase !== 'undefined' && activeCase?.id === ID;
  const locale=()=>{
    const l=document.body?.getAttribute('data-molpath-lang') || localStorage.getItem('molpath_lang') || 'de';
    return window.MolPathLanguageRegistry?.normalize?.(l) || l;
  };
  const assets =
{"01_lis_entwurf": ["LIS-Befundentwurf · Zweitfreigabe offen", "Draft LIS report · second review pending", 1161, 1364], "02_dateiserver": ["Datei-Explorer · zwei FASTQ-Ordner", "File explorer · two FASTQ directories", 1911, 952], "03_lims_manifest": ["Kontrollierter LIMS- und Laufmanifest-Auszug", "Controlled LIMS and run manifest extract", 1911, 1011], "04_pruefauftrag": ["Interner Prüfauftrag zur Zweitfreigabe", "Internal reconstruction request", 1161, 1258], "05_importprotokoll": ["Protokollabgleich · Manifest, Pipeline und Import", "Reconcile logs · run manifest, pipeline and import", 1911, 1180], "06_change_control": ["Change-Control-Antrag · Entwurf", "Change-control request · draft", 1911, 1085], "07_freigabevermerk": ["Fallbezogener Freigabevermerk · Muster", "Example case-level release record", 1161, 1434]}  ;
  const copy = {
    de:{
      heading:'Befund halten oder freigeben?',
      closeTitle:'Identitätskette rekonstruiert, Systemmaßnahme eingeleitet',
      guard:'Archivierte Analyse- und Importbelege folgen in der Ursachenanalyse.',
      twistTitle:'Der zweite Ordner war kein Duplikat',
      twist:'LUNG_047 gehört zum Initiallauf mit nicht bestandener Library-QC, LUNG_047_repeat zur gültigen Wiederholung. Das Run-Manifest und das Pipeline-Log belegen den FASTQ-Satz der Wiederholung und den daraus erzeugten Output. Der archivierte Übernahmebeleg der LIS-Schnittstelle verknüpft diesen Output über OUT-SIM-18473-01 mit der konkreten Entwurfsrevision BEF-SIM-18473 / E02. Im sichtbaren Entwurf fehlt die Analysis-ID weiterhin.',
      why:'Das Analyseprotokoll allein belegt nicht, welcher Output im Befundentwurf verwendet wurde. Der unabhängige Importbeleg schließt diese letzte Kante. Die fehlende durchgängige Referenz im Routineprozess bleibt eine Systemabweichung.',
      closed:'Der analysierte FASTQ-Satz der gültigen Wiederholung und der in den konkreten Befundentwurf übernommene Output sind durch archivierte Belege eindeutig zugeordnet. Damit ist eine dokumentierte fachliche Zweitfreigabe in diesem Fall möglich. Die Systemabweichung ist adressiert; Scope-Prüfung, technische CAPA und Wirksamkeitsprüfung sind nicht abgeschlossen.',
      summary:'Befund halten. Probe, Extraktion, Library/Index und Lauf anhand kontrollierter Metadaten verfolgen. Die konkrete Pipelineinstanz den FASTQs und dem erzeugten Output zuordnen. Die letzte Kante zum Befundentwurf mit dem archivierten Importbeleg prüfen. Nur bei geschlossener Kette fachlich freigeben; andernfalls ab dem letzten eindeutig zugeordneten und analytisch geeigneten Punkt wiederholen. Die fallbezogene Freigabe und der Abschluss der System-CAPA sind getrennt.'
    },
    en:{
      heading:'Hold or release the report?',
      closeTitle:'Identity chain reconstructed; system corrective action initiated',
      guard:'Archived analysis and import evidence will follow in the root cause review.',
      twistTitle:'The second directory was not a duplicate',
      twist:'LUNG_047 belongs to the initial run that failed library QC; LUNG_047_repeat is the valid repeat. The run manifest and pipeline execution log establish the input FASTQ set and its resulting output. The archived LIS interface receipt links that output, OUT-SIM-18473-01, to the specific draft revision BEF-SIM-18473 / E02. The displayed draft still has no analysis ID.',
      why:'The pipeline log alone does not establish which output was used in the draft report. The independent import receipt establishes this last link. The missing end-to-end reference in the routine workflow remains a systemic deviation.',
      closed:'Archived evidence identifies the FASTQ set used from the valid repeat and the output imported into the specific report revision. Documented second clinical review and release are possible for this case. The systemic deviation is addressed, but scope assessment, technical corrective action and effectiveness checks are not complete.',
      summary:'Hold the report. Trace specimen, extraction, library/index and run using controlled metadata. Link the actual pipeline execution to the FASTQs and its output. Verify the last link to the draft report through the archived import receipt. Release only with a complete chain; otherwise repeat from the last unambiguously identified and analytically suitable point. Case release and closure of system corrective action are separate.'
    }
  };
  const headingByLocale={
    ro:'Blocăm sau eliberăm raportul?',el:'Κρατάμε ή αποδεσμεύουμε την έκθεση;',es:'¿Retener o autorizar el informe?',fr:'Bloquer ou valider le compte rendu ?',ru:'Задержать или выдать заключение?',tr:'Rapor bekletilsin mi, onaylansın mı?',ar:'هل نوقف التقرير أم نعتمده؟',fa:'گزارش متوقف شود یا تأیید شود؟',uk:'Призупинити чи видати висновок?'
  };
  const projection = window.MolPathPresentationA6;
  projection.register(ID, function (projectedCase, deep, l) {
    const t=copy[l] || copy.en;
    if (projectedCase) projectedCase.optimal_summary = t.summary;
    if (!deep) return;
    if (deep.twist) {
      deep.twist.title=t.twistTitle;
      deep.twist.content=t.twist;
      deep.twist.why_critical=t.why;
    }
    const optimal=deep.result_packages?.find?.(p=>p.id==='closed_chain');
    if (optimal) {
      optimal.title=t.closeTitle;
      optimal.result=t.closed;
    }
    if (deep.instructor_notes) deep.instructor_notes.model_answer=t.summary+' '+t.closed;
  });
  projection.refresh(ID);
  const twist = v17TwistBlock;
  v17TwistBlock = function () {
    if (active() && ['run_overview','qc_event','reasoning','decision'].includes(state.step)) {
      return '<div class="v18-twist-placeholder" data-labdoc2-pending="1">'
        +esc((copy[locale()]||copy.en).guard)+'</div>';
    }
    return twist.apply(this, arguments);
  };
  function section(key, heading) {
    const [de,en,width,height]=assets[key], title=esc(locale()==='de'?de:en), src=DIR+key+'.webp';
    return '<aside class="labpre-a616-evidence labdoc2-a616-evidence" aria-label="'+esc(heading)+'"><h4>'+esc(heading)+'</h4>'
      +'<div class="labpre-a616-grid"><figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="'+width+'" height="'+height+'" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure></div></aside>';
  }
  const prior = renderContent;
  renderContent = function () {
    let html = prior.apply(this, arguments);
    if (!active() || typeof html !== 'string') return html;
    const step = state.step, l=locale(), de=l==='de', records=de?'Unterlagen zum Fall':'Case records';
    let extra='';
    if (step === 'run_overview') extra=section('01_lis_entwurf',records);
    else if (step === 'qc_event') extra=section('02_dateiserver',records);
    else if (step === 'reasoning') {
      return html.replace(/<div class="gate-question"><h4>2\.[\s\S]*?<\/h4>/,h=>h+section('03_lims_manifest',de?'Unterlage zu Frage 2':'Evidence for question 2'));
    } else if (step === 'decision') {
      html=html.replace('<h3>Run freigeben oder sperren?</h3>','<h3>'+esc(headingByLocale[l] || (copy[l] || copy.en).heading)+'</h3>');
      extra=section('04_pruefauftrag',records);
    } else if (step === 'root_cause') {
      extra=section('05_importprotokoll',records);
    } else if (step === 'capa') extra=section('06_change_control',records);
    else if (step === 'audit' && state.finalized && state.lab.finalized && state.lab.decision === 'hold_reconstruct') {
      extra=section('07_freigabevermerk',de?'Muster für den gewählten Pfad':'Example for the selected route');
    }
    if (!extra) return html;
    const end=html.lastIndexOf('</section>');
    return end<0 ? html+extra : html.slice(0,end)+extra+html.slice(end);
  };
})();
