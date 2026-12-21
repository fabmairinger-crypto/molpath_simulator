/* A6.16 dot12: presentation for LAB_POST_003 only. */
(function () {
  'use strict';
  const ID = 'LAB_POST_003_v1_3', DIR = 'assets/lab_post_003/';
  const active = () => typeof activeCase !== 'undefined' && activeCase?.id === ID;
  const isDe = () => {
    const l = document.body?.getAttribute('data-molpath-lang') || localStorage.getItem('molpath_lang') || 'de';
    return (window.MolPathLanguageRegistry?.normalize?.(l) || l) === 'de';
  };
  const assets =
{"01_auto_report": ["Auto-Befund · nicht freigegebener Entwurf", "Automated report · unapproved draft", 1161, 1642], "02_ngs_qc": ["NGS-Worklist · technischer Call", "NGS worklist · analytical call", 2184, 1346], "03_variantenvergleich": ["Variantenvergleich · gleiches Codon, andere Substitution", "Variant comparison · same codon, different substitution", 2184, 1346], "04_orthogonal": ["Orthogonaler Bestätigungsvermerk", "Orthogonal confirmation note", 1161, 1642], "05_regeltrace": ["Regeltrace und historische QA-Treffer", "Rule trace and historical QA hits", 2184, 1346], "06_change_control": ["Change-Control-Ticket · Entwurf", "Change-control ticket · draft", 2184, 1346], "07_mtb_kurzfassung": ["Fachliche MTB-Kurzfassung · Muster", "Example MTB summary after manual review", 1161, 1642]}  ;
  function htmlAssets(key, heading) {
    const [de,en,width,height] = assets[key], title=esc(isDe()?de:en), src=DIR+key+'.webp';
    return '<aside class="labpre-a616-evidence labpost3-a616-evidence" aria-label="'+esc(heading)+'"><h4>'+esc(heading)+'</h4>'
      +'<div class="labpre-a616-grid"><figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="'+width+'" height="'+height+'" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure></div></aside>';
  }
  const projection = window.MolPathPresentationA6;
  projection.register(ID, function (projectedCase, deep, l) {
    const de = l === 'de';
    const clinical = de
      ? 'Für diese konkrete ERBB2-Variante (VUS) ist in diesem Fall keine belastbare HER2-gerichtete Therapieempfehlung ableitbar.'
      : 'This specific ERBB2 variant (VUS) does not support a HER2-directed treatment recommendation in this case.';
    const scope = de
      ? 'Die fehlerhafte Gen-/Codon-Regel bis zur Verifizierung sperren oder mit verbindlicher fachlicher Prüfung absichern, historische Treffer sichten und das Testset erweitern.'
      : 'Block the faulty gene/codon rule or require qualified review until verified, review historical hits, and expand the test set.';
    if (projectedCase) projectedCase.optimal_summary = (de?'Auto-Entwurf vor Freigabe zurückhalten. ':'Hold the automated draft before release. ')+clinical+' '+scope;
    if (!deep) return;
    deep.opening_scene = de
      ? deep.opening_scene.replace('beim Lesen der HGVS-Zeile','beim Abgleich der Substitutionen').replace('Beim Lesen der HGVS-Zeile','Beim Abgleich der Substitutionen')
      : 'Shortly before the tumor board, a green banner in the automated draft reads “ERBB2 actionable – HER2-directed therapy”. The variant call looks sound. Comparing the substitutions reveals an uncommon missense variant at the same codon, not the known activating substitution.';
    if (deep.pre_results?.[1]) deep.pre_results[1].content = de
      ? 'Hotspot-Referenz: ERBB2-SIM-KB-A. Variante im Fall: ERBB2-SIM-PT-G. Gleiches SIM-CODON-K1, andere Substitution. Interne Lehr-IDs, keine HGVS.'
      : 'Reference hotspot: ERBB2-SIM-KB-A. Case variant: ERBB2-SIM-PT-G. Same SIM-CODON-K1, different substitution. Internal simulation identifiers, not HGVS.';
    const optimal = deep.result_packages?.find?.(p=>p.id === 'optimal');
    if (optimal) optimal.result = (de?'Fachlich geprüfte Aussage für das MTB (Muster): ':'Manually reviewed statement for the tumor board (example): ')+clinical+' '+scope;
  });
  projection.refresh(ID);
  const twist = v17TwistBlock;
  v17TwistBlock = function () {
    if (active() && state.step === 'qc_event') {
      return '<div class="v18-twist-placeholder" data-labpost3-pending="1">'
        +esc(isDe()?'Ein weiterer Befund folgt bei Frage 4; der historische Regelabgleich in der Ursachenanalyse.':'Further evidence is presented at question 4; the historical rule review follows during root cause analysis.')+'</div>';
    }
    return twist.apply(this, arguments);
  };
  const prior = renderContent;
  renderContent = function () {
    let html = prior.apply(this, arguments);
    if (!active() || typeof html !== 'string') return html;
    const step = state.step, de=isDe(), records = de?'Unterlagen zum Fall':'Case records';
    let extra='';
    if (step === 'run_overview') extra=htmlAssets('01_auto_report',records);
    else if (step === 'qc_event') extra=htmlAssets('02_ngs_qc',records);
    else if (step === 'reasoning') {
      return html
        .replace(/<div class="gate-question"><h4>2\.[\s\S]*?<\/h4>/,h=>h+htmlAssets('03_variantenvergleich',de?'Unterlage zu Frage 2':'Evidence for question 2'))
        .replace(/<div class="gate-question"><h4>4\.[\s\S]*?<\/h4>/,h=>h+htmlAssets('04_orthogonal',de?'Unterlage zu Frage 4':'Evidence for question 4'));
    } else if (step === 'decision') {
      return html.replace('<h3>Run freigeben oder sperren?</h3>','<h3>'+esc(de?'Auto-Befund zurückhalten oder fachlich freigeben?':'Hold the automated draft or sign off the report?')+'</h3>');
    } else if (step === 'root_cause') extra=htmlAssets('05_regeltrace',records);
    else if (step === 'capa') extra=htmlAssets('06_change_control',records);
    else if (step === 'audit' && state.finalized && state.lab.finalized && state.lab.decision === 'hold_manual_review') {
      extra=htmlAssets('07_mtb_kurzfassung',de?'Muster für den gewählten Pfad':'Example for the selected route');
    }
    if (!extra) return html;
    const end=html.lastIndexOf('</section>');
    return end<0 ? html+extra : html.slice(0,end)+extra+html.slice(end);
  };
})();
