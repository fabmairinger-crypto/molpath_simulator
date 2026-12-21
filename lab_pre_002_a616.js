/* A6.16 dot04 — LAB_PRE_002 clinical evidence; responsive evidence layout for LAB_PRE_002 and MTB_PROST_001. */
(function () {
  'use strict';
  const CASE = 'LAB_PRE_002_v1_3', DIR = 'assets/lab_pre_002/';
  const active = () => typeof activeCase !== 'undefined' && activeCase?.id === CASE;
  const copy = {
    de:['Welche der folgenden Angaben erfasst die DNA-Menge, sagt für sich genommen aber nichts über ihre Amplifizierbarkeit aus?','Material, Befundumfang und Nachforderung','Die globale QC des Laufs war bestanden. AMP-07 lag dennoch unter der assayspezifischen Mindestcoverage. Für diese Zielregion ist kein Variantenausschluss möglich.'],
    en:['Which of the following describes DNA quantity but, on its own, does not indicate its amplifiability?','Specimen, reporting scope and additional material','Overall run QC passed. AMP-07 was nevertheless below the assay-specific minimum coverage. A variant cannot be ruled out in this target region.'],
    ro:['Care dintre următoarele informații indică cantitatea de ADN, dar singură nu spune nimic despre capacitatea sa de amplificare?','Probă, limitele raportării și material suplimentar','Controlul global al rundei a fost trecut. Totuși, acoperirea AMP-07 a fost sub minimul specific testului. O variantă nu poate fi exclusă în această regiune țintă.'],
    el:['Ποια από τις ακόλουθες πληροφορίες δείχνει την ποσότητα του DNA, αλλά από μόνη της δεν δείχνει αν αυτό μπορεί να ενισχυθεί;','Δείγμα, εύρος αναφοράς και πρόσθετο υλικό','Ο συνολικός ποιοτικός έλεγχος της ανάλυσης ήταν επιτυχής. Ωστόσο, η κάλυψη του AMP-07 ήταν χαμηλότερη από το ελάχιστο όριο της μεθόδου. Δεν μπορεί να αποκλειστεί παραλλαγή στην περιοχή αυτή.'],
    es:['¿Cuál de los siguientes datos indica la cantidad de ADN, pero por sí solo no informa sobre su capacidad de amplificación?','Muestra, alcance del informe y material adicional','El control de calidad global de la corrida fue satisfactorio. Aun así, AMP-07 quedó por debajo de la cobertura mínima del ensayo. No se puede descartar una variante en esta región diana.'],
    fr:['Laquelle de ces informations indique la quantité d’ADN sans renseigner, à elle seule, sur son aptitude à être amplifié ?','Échantillon, portée du compte rendu et matériel complémentaire','Le contrôle qualité global de la série était conforme. La couverture d’AMP-07 restait néanmoins inférieure au minimum propre à la méthode. Une variante ne peut pas être exclue dans cette région cible.'],
    ru:['Какой из следующих показателей отражает количество ДНК, но сам по себе ничего не говорит о её пригодности для амплификации?','Образец, объём заключения и дополнительный материал','Общий контроль качества запуска пройден. Тем не менее покрытие AMP-07 было ниже минимального порога метода. Исключить вариант в этой целевой области нельзя.'],
    tr:['Aşağıdaki bilgilerden hangisi DNA miktarını gösterir, ancak tek başına DNA’nın çoğaltılabilirliği hakkında bilgi vermez?','Örnek, rapor kapsamı ve ek materyal','Çalışma genel kalite kontrolünü geçti. Buna rağmen AMP-07 kapsamı yönteme özgü asgari sınırın altındaydı. Bu hedef bölgede varyant dışlanamaz.'],
    ar:['أيٌّ من المعلومات التالية يبين كمية الحمض النووي، لكنه لا يبيّن بمفرده قابليته للتضخيم؟','العينة ونطاق التقرير والمواد الإضافية','اجتاز التشغيل ضبط الجودة الكلي، لكن تغطية AMP-07 كانت دون الحد الأدنى الخاص بالطريقة. لذلك لا يمكن استبعاد وجود متغير في هذه المنطقة المستهدفة.'],
    fa:['کدام‌یک از اطلاعات زیر مقدار DNA را نشان می‌دهد، اما به‌تنهایی چیزی دربارهٔ قابلیت تکثیر آن نمی‌گوید؟','نمونه، دامنهٔ گزارش و درخواست نمونهٔ تکمیلی','کنترل کیفیت کلی اجرا تأیید شد. با این حال پوشش AMP-07 کمتر از حداقل تعیین‌شده برای روش بود. وجود واریانت در این ناحیهٔ هدف را نمی‌توان رد کرد.'],
    uk:['Який із наведених показників відображає кількість ДНК, але сам по собі не вказує на її придатність до ампліфікації?','Зразок, обсяг висновку та запит на додатковий матеріал','Загальний контроль якості запуску пройдено. Проте покриття AMP-07 було нижчим за мінімум для цього методу. Виключити наявність варіанта в цій цільовій ділянці неможливо.']
  };
  const assets = {
    '01_auftrag':['Anforderungsschein','Referral form',1131,1600],
    '02_probeneingang':['LIMS-Probeneingang','LIMS specimen accession',1710,1311],
    '03_histologie':['HE und Tumorareal','H&E and tumour area',1710,1302],
    '04_dna_qc':['Extraktions-QC','Extraction QC',1710,1311],
    '05_coverage':['NGS-Viewer: regionsbezogene Coverage','NGS viewer: regional coverage',1824,1368],
    '06_nachforderung_entwurf':['Materialnachforderung als Entwurf','Draft request for additional material',1710,1283],
    '07_teilbefund_muster':['Muster-Teilbefund (keine Freigabe)','Example partial report (not a release)',1131,1600]
  };

  function locale() {
    const l = document.body?.getAttribute('data-molpath-lang') || localStorage.getItem('molpath_lang') || 'de';
    return typeof window.MolPathLanguageRegistry?.normalize === 'function' ? window.MolPathLanguageRegistry.normalize(l) : l;
  }
  function strings() { return copy[locale()] || copy.en; }

  // This is a question wording correction, not a change to the answer keys or scoring.
  // Leave both canonical and translated case objects unmodified.
  const gateBefore = v15GateQuestions;
  v15GateQuestions = function () {
    const items = gateBefore.apply(this, arguments);
    return active() ? items.map(q => q.id === 'metric' ? {...q, prompt:strings()[0]} : q) : items;
  };

  function clinicalMedia(files, label, intro) {
    const de = locale() === 'de';
    return '<aside class="labpre-a616-evidence" aria-label="'+esc(label)+'"><h4>'+esc(label)+'</h4>'
      +(intro ? '<p class="labpre-a616-resolution">'+esc(intro)+'</p>' : '')+'<div class="labpre-a616-grid">'
      +files.map(k => {
        const [titleDe,titleEn,w,h] = assets[k];
        const title = de ? titleDe : titleEn, file = DIR+k+'.webp', wide = k === '05_coverage' ? ' class="labpre-a616-wide"' : '';
        return '<figure'+wide+'><figcaption>'+esc(title)+'</figcaption><a href="'+file+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img width="'+w+'" height="'+h+'" decoding="async" lang="de" src="'+file+'" alt="'+esc(title)+'"></a></figure>';
      }).join('')+'</div></aside>';
  }

  const renderBefore = renderContent;
  renderContent = function () {
    let html = renderBefore.apply(this, arguments);
    if (!active() || typeof html !== 'string') return html;
    const step = state.step, de = locale() === 'de', label = de ? 'Klinische Unterlagen' : 'Clinical documents';
    if (step === 'decision') {
      return html.replace('<h3>Run freigeben oder sperren?</h3>', '<h3>'+esc(strings()[1])+'</h3>');
    }
    let addon = '';
    if (step === 'run_overview') addon = clinicalMedia(['01_auftrag','02_probeneingang'], label);
    if (step === 'qc_event') addon = clinicalMedia(['03_histologie','04_dna_qc','05_coverage'], label);
    if (step === 'capa') addon = clinicalMedia(['06_nachforderung_entwurf'], label);
    // The existing audit checklist is not a report-release workflow. Show the worked example
    // only after the actual fall completion, without pretending a report has been approved.
    if (step === 'audit' && state.finalized && state.lab.finalized) {
      addon = clinicalMedia(['07_teilbefund_muster'],de?'Auflösung zum QC-Ereignis':'QC event debrief',strings()[2]);
    }
    if (!addon) return html;
    const end = html.lastIndexOf('</section>');
    return end >= 0 ? html.slice(0,end)+addon+html.slice(end) : html+addon;
  };

  const style = document.createElement('style'); style.id='labpre-a616-fullwidth';
  // Restricted to the two requested asset galleries; all original/Flagship galleries are untouched.
  style.textContent = `
    #content :is(.labpre-a616-evidence,.prost-a616-evidence){container-type:inline-size}
    #content .labpre-a616-evidence{margin-block:18px 4px;border-block-start:1px solid var(--line,#d7e2ea);padding-block-start:10px}
    #content :is(.labpre-a616-grid,.prost-a616-grid){display:grid;grid-template-columns:minmax(0,1fr);align-items:start;gap:14px}
    #content .labpre-a616-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}
    #content .labpre-a616-grid figcaption{font-weight:750;padding:9px 11px;background:#fff}
    #content :is(.labpre-a616-grid,.prost-a616-grid) a{display:block;min-width:0}
    #content :is(.labpre-a616-grid,.prost-a616-grid) img{display:block;width:100%;height:auto;max-height:none;object-fit:contain}
    #content :is(.labpre-a616-grid,.prost-a616-grid) a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}
    #content .labpre-a616-resolution{border-inline-start:3px solid #49738f;padding-inline-start:10px}
    @container (min-width:940px){
      #content :is(.labpre-a616-grid,.prost-a616-grid):has(>figure:nth-child(2)){grid-template-columns:repeat(2,minmax(0,1fr))}
      #content .labpre-a616-wide{grid-column:1/-1}
    }
  `;
  document.head.appendChild(style);
})();
