/* A6.16 dot13: presentation for LAB_POST_004 only. */
(function () {
  'use strict';
  const ID = 'LAB_POST_004_v1_3', DIR = 'assets/lab_post_004/';
  const active = () => typeof activeCase !== 'undefined' && activeCase?.id === ID;
  const locale=()=>{
    const l=document.body?.getAttribute('data-molpath-lang') || localStorage.getItem('molpath_lang') || 'de';
    return window.MolPathLanguageRegistry?.normalize?.(l) || l;
  };
  const assets =
{"01_lis_negativbefund": ["LIS-Befundauszug · DNA-Untersuchung", "LIS report extract · DNA testing", 1161, 1326], "02_telefonnotiz": ["Telefonnotiz · Rückfrage vor dem Board", "Phone note · pre-board query", 1317, 800], "03_auftragsstatus": ["LIS-Auftragsansicht · DNA und RNA", "LIS order status · DNA and RNA", 1668, 952], "04_mtb_nachtrag": ["Klinischer Nachtrag zur MTB-Anmeldung", "Clinical addendum to the tumor board referral", 1161, 1200], "05_coverage_worklist": ["Coverage-Worklist · Statusgruppen", "Coverage worklist · status groups", 1668, 987], "06_vorlagenpflege": ["LIS-Befundvorlage · Änderungsentwurf", "LIS report template · draft change", 1161, 1365], "07_mtb_kurzfassung": ["Molekulare MTB-Kurzfassung · Muster", "Example molecular summary for the tumor board", 1161, 1161]}  ;
  const copy = {
    de:['Was melden wir dem Tumorboard?','RNA-basiert nicht untersucht. Das ist kein negatives Ergebnis.','MTB-Kurzfassung (Muster): Im ausreichend abgedeckten validierten DNA-Zielbereich wurden keine klinisch relevanten SNVs oder kleinen Indels nachgewiesen. RNA-basierte Fusionsdiagnostik wurde nicht durchgeführt. Bei fortbestehendem Fusionsverdacht wird nach Prüfung der Materialeignung eine gezielte RNA-basierte Fusionsdiagnostik empfohlen.'],
    en:['What should we report to the tumor board?','Not assessed by RNA testing. This is not a negative result.','Example tumor board summary: No clinically relevant SNVs or small indels were detected in the adequately covered, validated DNA target regions. RNA-based fusion testing was not performed. If suspicion of a fusion persists, targeted RNA-based fusion testing is recommended after checking material suitability.'],
    ro:['Ce comunicăm comisiei oncologice?','Nu s-a efectuat testare ARN. Acesta nu este un rezultat negativ.','Rezumat pentru comisie (exemplu): În regiunile ADN țintă validate și acoperite adecvat nu s-au detectat SNV-uri sau indeluri mici relevante clinic. Nu s-a efectuat testare a fuziunilor pe bază de ARN. Dacă suspiciunea persistă, se recomandă testarea ARN țintită după verificarea adecvării materialului.'],
    el:['Τι αναφέρουμε στο ογκολογικό συμβούλιο;','Δεν έγινε έλεγχος με RNA. Αυτό δεν είναι αρνητικό αποτέλεσμα.','Υπόδειγμα για το ογκολογικό συμβούλιο: Δεν ανιχνεύθηκαν κλινικά σημαντικές SNV ή μικρές indel στις επαρκώς καλυμμένες, επικυρωμένες περιοχές DNA. Δεν έγινε έλεγχος συντήξεων με RNA. Εάν παραμένει η υποψία σύντηξης, συνιστάται στοχευμένος έλεγχος RNA αφού ελεγχθεί η καταλληλότητα του υλικού.'],
    es:['¿Qué comunicamos al comité de tumores?','No estudiado mediante ARN. Esto no es un resultado negativo.','Resumen para el comité (ejemplo): No se detectaron SNV ni indels pequeños clínicamente relevantes en las regiones diana de ADN validadas y con cobertura adecuada. No se realizó un estudio de fusiones mediante ARN. Si persiste la sospecha, se recomienda un estudio dirigido de fusiones mediante ARN tras comprobar la idoneidad del material.'],
    fr:['Que communiquons-nous à la réunion de concertation pluridisciplinaire ?','Non étudié par analyse de l’ARN. Ce n’est pas un résultat négatif.','Exemple de synthèse pour la RCP : Aucun SNV ni petit indel cliniquement pertinent n’a été détecté dans les régions cibles de l’ADN validées et suffisamment couvertes. La recherche de fusions sur ARN n’a pas été réalisée. Si la suspicion de fusion persiste, une recherche ciblée sur ARN est recommandée après vérification de l’adéquation du matériel.'],
    ru:['Что сообщить онкологическому консилиуму?','Исследование на основе РНК не проводилось. Это не отрицательный результат.','Пример резюме для консилиума: В валидированных и достаточно покрытых участках ДНК клинически значимых SNV и малых инделов не выявлено. Исследование слияний на основе РНК не проводилось. При сохраняющемся подозрении на слияние рекомендуется целевой анализ РНК после проверки пригодности материала.'],
    tr:['Tümör konseyine ne bildiririz?','RNA ile incelenmedi. Bu negatif bir sonuç değildir.','Tümör konseyi özeti (örnek): Yeterli kapsama sahip, doğrulanmış DNA hedef bölgelerinde klinik olarak anlamlı SNV veya küçük indel saptanmadı. RNA temelli füzyon testi yapılmadı. Füzyon şüphesi sürüyorsa materyalin uygunluğu değerlendirildikten sonra hedefli RNA temelli füzyon testi önerilir.'],
    ar:['ما الذي نبلغه لمجلس الأورام؟','لم يُجرَ فحص على أساس الحمض النووي الريبي. هذه ليست نتيجة سلبية.','مثال لملخص مجلس الأورام: لم تُكتشف متغيرات SNV أو إدخالات أو حذوفات صغيرة ذات أهمية سريرية في مناطق DNA المستهدفة التي تم التحقق منها وتغطيتها بشكل كافٍ. لم يُجرَ فحص الاندماجات باستخدام RNA. إذا استمر الاشتباه، يُوصى بفحص اندماجات موجَّه باستخدام RNA بعد التحقق من ملاءمة العينة.'],
    fa:['چه چیزی را به شورای تومور گزارش می‌کنیم؟','با آزمون RNA بررسی نشده است. این نتیجهٔ منفی نیست.','نمونهٔ خلاصه برای شورای تومور: در نواحی هدف معتبر DNA با پوشش کافی، SNV یا درج و حذف کوچک با اهمیت بالینی شناسایی نشد. آزمون همجوشی مبتنی بر RNA انجام نشد. در صورت تداوم شک به همجوشی، پس از بررسی مناسب بودن نمونه، آزمون هدفمند همجوشی مبتنی بر RNA توصیه می‌شود.'],
    uk:['Що повідомити онкологічному консиліуму?','Дослідження на основі РНК не проводили. Це не негативний результат.','Приклад резюме для консиліуму: У валідованих і достатньо покритих цільових ділянках ДНК клінічно значущих SNV або малих інделів не виявлено. Дослідження злиттів на основі РНК не проводили. Якщо підозра залишається, після оцінки придатності матеріалу рекомендовано цільове дослідження злиттів на основі РНК.']
  };
  const projection = window.MolPathPresentationA6;
  projection.register(ID, function (projectedCase, deep, l) {
    const t=copy[l] || copy.en;
    if (projectedCase) projectedCase.optimal_summary = t[2];
    if (!deep) return;
    const q2=deep.reasoning_gate_upgrade?.find?.(q=>q.id==='not_tested');
    const correct=q2?.options?.find?.(o=>o.id==='not_assessed');
    if (correct) correct.label=t[1];
    const optimal=deep.result_packages?.find?.(p=>p.id==='optimal');
    if (optimal) optimal.result=t[2];
  });
  projection.refresh(ID);
  const twist = v17TwistBlock;
  v17TwistBlock = function () {
    if (active() && state.step === 'qc_event') {
      return '<div class="v18-twist-placeholder" data-labpost4-pending="1">'
        +esc(locale()==='de'?'Der klinische Nachtrag folgt bei Frage 4.':'The clinical addendum follows at question 4.')+'</div>';
    }
    return twist.apply(this, arguments);
  };
  function section(key, heading) {
    const [de,en,width,height]=assets[key], title=esc(locale()==='de'?de:en), src=DIR+key+'.webp';
    return '<aside class="labpre-a616-evidence labpost4-a616-evidence" aria-label="'+esc(heading)+'"><h4>'+esc(heading)+'</h4>'
      +'<div class="labpre-a616-grid"><figure><figcaption>'+title+'</figcaption><a href="'+src+'" aria-label="'+title+'" data-asset-title="'+title+'"><img width="'+width+'" height="'+height+'" decoding="async" lang="de" src="'+src+'" alt="'+title+'"></a></figure></div></aside>';
  }
  const prior = renderContent;
  renderContent = function () {
    const html = prior.apply(this, arguments);
    if (!active() || typeof html !== 'string') return html;
    const step = state.step, l=locale(), de=l==='de', records=de?'Unterlagen zum Fall':'Case records';
    let extra='';
    if (step === 'run_overview') extra=section('01_lis_negativbefund',records);
    else if (step === 'qc_event') extra=section('02_telefonnotiz',records);
    else if (step === 'reasoning') {
      return html
        .replace(/<div class="gate-question"><h4>2\.[\s\S]*?<\/h4>/,h=>h+section('03_auftragsstatus',de?'Unterlage zu Frage 2':'Evidence for question 2'))
        .replace(/<div class="gate-question"><h4>4\.[\s\S]*?<\/h4>/,h=>h+section('04_mtb_nachtrag',de?'Unterlage zu Frage 4':'Evidence for question 4'));
    } else if (step === 'decision') {
      return html.replace('<h3>Run freigeben oder sperren?</h3>','<h3>'+esc((copy[l] || copy.en)[0])+'</h3>');
    } else if (step === 'root_cause') extra=section('05_coverage_worklist',records);
    else if (step === 'capa') extra=section('06_vorlagenpflege',records);
    else if (step === 'audit' && state.finalized && state.lab.finalized && state.lab.decision === 'precise_negative') {
      extra=section('07_mtb_kurzfassung',de?'Muster für den gewählten Pfad':'Example for the selected route');
    }
    if (!extra) return html;
    const end=html.lastIndexOf('</section>');
    return end<0 ? html+extra : html.slice(0,end)+extra+html.slice(end);
  };
})();
