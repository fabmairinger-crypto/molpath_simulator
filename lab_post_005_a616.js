/* A6.16 dot14: presentation for LAB_POST_005 only. */
(function () {
  'use strict';
  const ID = 'LAB_POST_005_v1_3', DIR = 'assets/lab_post_005/';
  const active = () => typeof activeCase !== 'undefined' && activeCase?.id === ID;
  const locale=()=>{
    const l=document.body?.getAttribute('data-molpath-lang') || localStorage.getItem('molpath_lang') || 'de';
    return window.MolPathLanguageRegistry?.normalize?.(l) || l;
  };
  const assets =
{"01_run_monitor": ["Run-Monitor · globale Qualitätskontrolle", "Run monitor · global quality control", 1911, 975], "02_coverage_workbench": ["Target Review · lokale MET-Abdeckung", "Target review · local MET coverage", 1911, 1044], "03_materialakte": ["LIMS-Materialakte · Probenbewertung", "LIMS specimen record · material assessment", 1911, 1018], "04_coverage_historie": ["Target-Historie · Auszug über sechs Läufe", "Target history · six-run extract", 1911, 1073], "05_pruefvermerk": ["Prüfvermerk · Ursachenabklärung", "Deviation review · root cause inquiry", 1161, 1381], "06_change_control": ["Change-Control-Antrag · Entwurf", "Change-control request · draft", 1911, 1022], "07_lis_befundauszug": ["Limitierter LIS-Befund · Muster", "Example LIS report with regional limitation", 1161, 1387]}  ;
  const copy = {
    de:['Welche Befundanteile sind freigabefähig?','Regionale Limitation und gezielte Abklärung','Der betroffene DNA-Zielabschnitt an MET Exon 14 ist bei 42× unique depth gegenüber der validierten lokalen Mindestabdeckung von 150× nicht zuverlässig beurteilbar. Die übrigen validen Befundanteile können gemäß SOP differenziert freigegeben werden. Die Unterdeckung trat wiederholt auf; die Ursache ist offen. Empfohlen sind eine gezielte Abklärung nach Prüfung der Materialeignung und eine separate Ursachenprüfung. Ein Nachtestergebnis liegt nicht vor.'],
    en:['Which parts of the report can be released?','Regional limitation and targeted follow-up','The affected MET exon 14 DNA target cannot be reliably assessed at 42× unique depth against its validated local minimum of 150×. Other valid findings may be released separately if the SOP allows it. Undercoverage has recurred, but its cause remains undetermined. Review material suitability, plan targeted follow-up testing, and investigate the cause. No follow-up result is available.'],
    ro:['Ce părți ale raportului pot fi eliberate?','Limitare regională și clarificare țintită','Regiunea ADN MET din jurul exonului 14 nu poate fi evaluată fiabil la o acoperire unică de 42× față de minimul local validat de 150×. Celelalte rezultate valide pot fi eliberate separat conform SOP. Acoperirea insuficientă a recidivat, dar cauza rămâne neclară. Se recomandă verificarea materialului, testare țintită și investigarea cauzei. Nu există un rezultat al retestării.'],
    el:['Ποια τμήματα της έκθεσης μπορούν να αποδεσμευτούν;','Τοπικός περιορισμός και στοχευμένη διερεύνηση','Η περιοχή DNA του εξονίου 14 του MET δεν αξιολογείται αξιόπιστα με μοναδικό βάθος 42× έναντι επικυρωμένου τοπικού ελαχίστου 150×. Τα υπόλοιπα έγκυρα ευρήματα μπορούν να αποδεσμευτούν χωριστά σύμφωνα με τη διαδικασία. Η ανεπαρκής κάλυψη επαναλήφθηκε, αλλά η αιτία παραμένει άγνωστη. Συνιστάται έλεγχος του υλικού, στοχευμένος επανέλεγχος και διερεύνηση της αιτίας. Δεν υπάρχει αποτέλεσμα επανελέγχου.'],
    es:['¿Qué partes del informe pueden autorizarse?','Limitación regional y estudio dirigido','La región diana de ADN de MET exón 14 no se puede evaluar de forma fiable con 42× de profundidad única frente al mínimo local validado de 150×. Los demás resultados válidos pueden emitirse por separado conforme al procedimiento. La cobertura insuficiente es recurrente, pero su causa no se ha determinado. Se recomienda revisar la idoneidad del material, realizar un estudio dirigido e investigar la causa. No consta un resultado posterior.'],
    fr:['Quelles parties du compte rendu peuvent être validées ?','Limitation régionale et investigation ciblée','La région cible ADN de l’exon 14 de MET ne peut pas être évaluée de façon fiable à 42× de profondeur unique, pour un minimum local validé de 150×. Les autres résultats valides peuvent être rendus séparément si la procédure le permet. La sous-couverture est récurrente, mais sa cause reste indéterminée. Il est recommandé de vérifier le matériel, de prévoir une analyse ciblée et d’investiguer la cause. Aucun résultat de contrôle n’est disponible.'],
    ru:['Какие части заключения можно выдать?','Региональное ограничение и целевое уточнение','Участок ДНК MET в области экзона 14 нельзя надёжно оценить при уникальной глубине 42× и валидированном локальном минимуме 150×. Другие валидные результаты можно выдать отдельно, если процедура это допускает. Недостаточное покрытие повторялось, но причина не установлена. Рекомендуются проверка пригодности материала, целевое исследование и выяснение причины. Результата дополнительного анализа нет.'],
    tr:['Raporun hangi bölümleri onaylanabilir?','Bölgesel sınırlama ve hedefli inceleme','MET ekzon 14 DNA hedefi 42× benzersiz derinlikte güvenilir biçimde değerlendirilemez; doğrulanmış yerel alt sınır 150×. Diğer geçerli bulgular prosedüre göre ayrı raporlanabilir. Yetersiz kapsama tekrarlandı, ancak nedeni belirlenmedi. Materyal uygunluğunun değerlendirilmesi, hedefli ek test ve neden incelemesi önerilir. Ek test sonucu mevcut değildir.'],
    ar:['ما الأجزاء التي يمكن اعتمادها من التقرير؟','محدودية موضعية وفحص موجّه','لا يمكن تقييم الجزء المستهدف من DNA قرب الإكسون 14 من MET بشكل موثوق عند عمق فريد قدره 42× مقابل الحد الأدنى الموضعي المعتمد 150×. يمكن إصدار النتائج الصالحة الأخرى بشكل منفصل إذا سمحت الإجراءات. تكرر نقص التغطية ولكن السبب غير معروف. يوصى بمراجعة ملاءمة العينة وفحص موجّه وتقصي السبب. لا تتوفر نتيجة لفحص إضافي.'],
    fa:['کدام بخش‌های گزارش را می‌توان تأیید کرد؟','محدودیت موضعی و بررسی هدفمند','ناحیهٔ هدف DNA نزدیک اگزون ۱۴ ژن MET با عمق یکتای 42× در برابر حداقل موضعی معتبر 150× به‌طور قابل اعتماد ارزیابی نمی‌شود. سایر یافته‌های معتبر را می‌توان طبق رویه جداگانه گزارش کرد. پوشش ناکافی تکرار شده، اما علت مشخص نیست. بررسی مناسب بودن نمونه، آزمون هدفمند و بررسی علت توصیه می‌شود. نتیجهٔ آزمون تکمیلی در دست نیست.'],
    uk:['Які частини висновку можна видати?','Регіональне обмеження і цільове уточнення','Ділянку ДНК біля екзона 14 MET неможливо надійно оцінити за унікальної глибини 42× при валідованому локальному мінімумі 150×. Інші валідні результати можна видати окремо відповідно до процедури. Недостатнє покриття повторювалося, але його причину не встановлено. Рекомендовано оцінити придатність матеріалу, запланувати цільове дослідження та з’ясувати причину. Результату додаткового тесту немає.']
  };
  const projection = window.MolPathPresentationA6;
  projection.register(ID, function (projectedCase, deep, l) {
    const t=copy[l] || copy.en;
    if (projectedCase) projectedCase.optimal_summary = t[2];
    const optimal=deep?.result_packages?.find?.(p=>p.id==='optimal');
    if (optimal) {
      optimal.title=t[1];
      optimal.result=t[2];
    }
  });
  projection.refresh(ID);
  const twist = v17TwistBlock;
  v17TwistBlock = function () {
    if (active() && state.step === 'qc_event') {
      return '<div class="v18-twist-placeholder" data-labpost5-pending="1">'
        +esc(locale()==='de'?'Die historische Target-Abfrage folgt bei Frage 4.':'The historical target review follows at question 4.')+'</div>';
    }
    return twist.apply(this, arguments);
  };
  function section(key, heading) {
    const [de,en,width,height]=assets[key], title=esc(locale()==='de'?de:en), src=DIR+key+'.webp';
    return '<aside class="labpre-a616-evidence labpost5-a616-evidence" aria-label="'+esc(heading)+'"><h4>'+esc(heading)+'</h4>'
      +'<div class="labpre-a616-grid"><figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="'+width+'" height="'+height+'" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure></div></aside>';
  }
  const prior = renderContent;
  renderContent = function () {
    const html = prior.apply(this, arguments);
    if (!active() || typeof html !== 'string') return html;
    const step = state.step, l=locale(), de=l==='de', records=de?'Unterlagen zum Fall':'Case records';
    let extra='';
    if (step === 'run_overview') extra=section('01_run_monitor',records);
    else if (step === 'qc_event') extra=section('02_coverage_workbench',records);
    else if (step === 'reasoning') {
      return html
        .replace(/<div class="gate-question"><h4>3\.[\s\S]*?<\/h4>/,h=>h+section('03_materialakte',de?'Unterlage zu Frage 3':'Evidence for question 3'))
        .replace(/<div class="gate-question"><h4>4\.[\s\S]*?<\/h4>/,h=>h+section('04_coverage_historie',de?'Unterlage zu Frage 4':'Evidence for question 4'));
    } else if (step === 'decision') {
      return html.replace('<h3>Run freigeben oder sperren?</h3>','<h3>'+esc((copy[l] || copy.en)[0])+'</h3>');
    } else if (step === 'root_cause') extra=section('05_pruefvermerk',records);
    else if (step === 'capa') extra=section('06_change_control',records);
    else if (step === 'audit' && state.finalized && state.lab.finalized && state.lab.decision === 'regional_limit_retest') {
      extra=section('07_lis_befundauszug',de?'Muster für den gewählten Pfad':'Example for the selected route');
    }
    if (!extra) return html;
    const end=html.lastIndexOf('</section>');
    return end<0 ? html+extra : html.slice(0,end)+extra+html.slice(end);
  };
})();
