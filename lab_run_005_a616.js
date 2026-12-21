/* A6.16 dot09 — LAB_RUN_005 only. Presentation overlay and dot04 document layout. */
(function () {
  'use strict';
  const ID = 'LAB_RUN_005_v1_3', DIR = 'assets/lab_run_005/';
  const active = () => typeof activeCase !== 'undefined' && activeCase?.id === ID;
  const locale = () => {
    const l = document.body?.getAttribute('data-molpath-lang') || localStorage.getItem('molpath_lang') || 'de';
    return typeof window.MolPathLanguageRegistry?.normalize === 'function' ? window.MolPathLanguageRegistry.normalize(l) : l;
  };
  // Title, heading, staged note, rest material, A260/A230, Q2, repeat finding, Q3, correct answer, repeat heading.
  const text = {
    de:['Verdacht auf PCR-Inhibition nach verkürztem Dry-spin','Betroffene Befunde zurückhalten oder nach Aufarbeitung freigeben?','Verdünnungsversuch und Nachtest werden im Clinical Reasoning gezeigt.','Bei einer Probe ist Restmaterial knapp.','Erniedrigt; unspezifischer Hinweis auf Restbestandteile, kein Ethanolnachweis.','Warum ist die 1:5-Verdünnung trotz gebesserter interner Kontrolle nicht automatisch die optimale Endlösung?','Nach Aufarbeitung normalisiert sich die interne Kontrolle der nachgetesteten Probe. Die KRAS-Variante ist bei 3,2 % VAF reproduzierbar nachweisbar. Der erste Ansatz ohne Targetsignal bei verzögerter Kontrolle war nicht auswertbar.','Welche Schlussfolgerung ist aus dem Nachtest richtig?','Die gestörte Kontrolle markiert ein klinisch relevantes Falsch-negativ-Risiko. Der ursprüngliche Ansatz war nicht auswertbar und durfte nicht als negativ freigegeben werden.','Nachtest aus aufgearbeitetem Material'],
    en:['Suspected PCR inhibition after a shortened dry spin','Withhold affected results or release after reprocessing?','The dilution trial and repeat test are shown in Clinical Reasoning.','Remaining material is limited for one specimen.','Low; nonspecific indication of residual substances, not evidence that ethanol was present.','Why is 1:5 dilution not automatically the best final solution, even though the internal control improved?','After reprocessing, the internal control returns to normal for the retested specimen. A KRAS variant is reproducibly detected at 3.2% VAF. The initial reaction without target signal and with a delayed control was invalid.','Which conclusion from the repeat test is correct?','The abnormal control indicates a clinically relevant false-negative risk. The initial reaction was invalid and could not be released as a negative result.','Repeat test on reprocessed material'],
    ro:['Suspiciune de inhibiție PCR după scurtarea centrifugării de uscare','Se rețin rezultatele afectate sau se eliberează după reprelucrare?','Testul de diluție și repetarea sunt prezentate la raționamentul clinic.','Materialul rămas este limitat pentru una dintre probe.','Scăzut; semn nespecific de reziduuri, nu confirmă prezența etanolului.','De ce diluția 1:5 nu este automat soluția finală optimă, chiar dacă s-a îmbunătățit controlul intern?','După reprelucrare, controlul intern se normalizează în proba retestată. O variantă KRAS este detectată reproductibil la 3,2% VAF. Reacția inițială fără semnal țintă și cu control întârziat era neinterpretabilă.','Care este concluzia corectă după retestare?','Controlul anormal indică un risc clinic de rezultat fals negativ. Reacția inițială era neinterpretabilă și nu putea fi raportată ca negativă.','Retestare a materialului reprelucrat'],
    el:['Υποψία αναστολής PCR μετά από συντομευμένη φυγοκέντρηση ξήρανσης','Αναστολή των αποτελεσμάτων ή έγκριση μετά από επανεπεξεργασία;','Η αραίωση και ο επανέλεγχος παρουσιάζονται στις ερωτήσεις κλινικού συλλογισμού.','Το υπόλοιπο υλικό είναι περιορισμένο για ένα δείγμα.','Χαμηλός λόγος· μη ειδική ένδειξη υπολειμμάτων, όχι απόδειξη αιθανόλης.','Γιατί η αραίωση 1:5 δεν είναι αυτόματα η βέλτιστη λύση, αν και βελτιώνεται ο εσωτερικός μάρτυρας;','Μετά την επανεπεξεργασία ο εσωτερικός μάρτυρας του επανελεγχθέντος δείγματος ομαλοποιήθηκε. Ανιχνεύθηκε επαναλήψιμα παραλλαγή KRAS με VAF 3,2%. Η αρχική αντίδραση χωρίς σήμα στόχου και με καθυστερημένο μάρτυρα δεν ήταν αξιολογήσιμη.','Ποιο συμπέρασμα από τον επανέλεγχο είναι σωστό;','Ο παθολογικός μάρτυρας υποδεικνύει κλινικά σημαντικό κίνδυνο ψευδώς αρνητικού αποτελέσματος. Η αρχική αντίδραση δεν ήταν αξιολογήσιμη και δεν μπορούσε να αναφερθεί ως αρνητική.','Επανέλεγχος επανεπεξεργασμένου υλικού'],
    es:['Sospecha de inhibición de PCR tras acortar la centrifugación de secado','¿Retener los resultados afectados o autorizarlos tras reprocesar la muestra?','La prueba de dilución y la repetición se presentan en razonamiento clínico.','Una de las muestras tiene poco material remanente.','Disminuido; indicio inespecífico de residuos, no prueba de etanol.','¿Por qué la dilución 1:5 no es automáticamente la mejor solución final, aunque mejore el control interno?','Tras el reprocesamiento se normalizó el control interno de la muestra reevaluada. Se detectó de forma reproducible una variante KRAS con VAF del 3,2%. La reacción inicial sin señal diana y con control retrasado no era interpretable.','¿Qué conclusión del análisis repetido es correcta?','El control anómalo indica riesgo clínico de falso negativo. La reacción inicial no era interpretable y no podía informarse como negativa.','Repetición con material reprocesado'],
    fr:['Suspicion d’inhibition de la PCR après une centrifugation de séchage écourtée','Suspendre les résultats concernés ou les valider après retraitement ?','La dilution et le nouveau test sont présentés dans le raisonnement clinique.','Il reste peu de matériel pour un prélèvement.','Bas ; indice non spécifique de résidus, pas une preuve de présence d’éthanol.','Pourquoi la dilution au 1/5 n’est-elle pas automatiquement la meilleure solution finale malgré l’amélioration du contrôle interne ?','Après retraitement, le contrôle interne de l’échantillon retesté s’est normalisé. Un variant KRAS est détecté de façon reproductible à 3,2 % de VAF. La réaction initiale sans signal cible et avec contrôle retardé était non interprétable.','Quelle conclusion tirée du nouveau test est correcte ?','Le contrôle anormal indique un risque clinique de faux négatif. La réaction initiale n’était pas interprétable et ne pouvait pas être rendue comme négative.','Nouveau test sur matériel retraité'],
    ru:['Подозрение на ингибирование ПЦР после сокращённого этапа сушки','Приостановить выдачу результатов или выдать их после повторной обработки?','Данные о разведении и повторном анализе приведены в клинических вопросах.','Для одного образца остаток материала ограничен.','Снижен; неспецифический признак остаточных веществ, не доказательство присутствия этанола.','Почему разведение 1:5 не обязательно оптимально, хотя внутренний контроль улучшился?','После обработки внутренний контроль повторно исследованного образца нормализовался. Вариант KRAS воспроизводимо выявлен при VAF 3,2%. Первичная реакция без сигнала мишени и с поздним контролем была неинтерпретируема.','Каков правильный вывод из повторного анализа?','Нарушение внутреннего контроля указывает на риск клинически значимого ложноотрицательного результата. Первичная реакция неинтерпретируема и не может быть выдана как отрицательная.','Повторный анализ обработанного материала'],
    tr:['Kısaltılmış kurutma santrifüjü sonrası PCR inhibisyonu şüphesi','Etkilenen sonuçlar bekletilsin mi, işlem sonrası onaylansın mı?','Seyreltme denemesi ve tekrar testi klinik sorularda gösterilir.','Bir örnekte kalan materyal azdır.','Düşük; kalıntılar için özgül olmayan ipucu, etanol varlığının kanıtı değildir.','İç kontrol düzelse bile 1:5 seyreltme neden otomatik olarak en iyi nihai çözüm değildir?','Yeniden işlenen örnekte iç kontrol normale döndü. KRAS varyantı %3,2 VAF ile tekrarlanabilir biçimde saptandı. Hedef sinyali olmayan ve iç kontrolü gecikmiş ilk reaksiyon yorumlanamazdı.','Tekrar testinden çıkarılan doğru sonuç hangisidir?','Anormal kontrol klinik açıdan önemli yanlış negatif riskini gösterir. İlk reaksiyon yorumlanamazdı ve negatif olarak raporlanamazdı.','Yeniden işlenen materyalde tekrar test'],
    ar:['اشتباه بتثبيط PCR بعد تقصير الطرد المركزي للتجفيف','هل تُعلّق النتائج المتأثرة أم تُعتمد بعد إعادة المعالجة؟','يظهر اختبار التخفيف وإعادة الفحص في أسئلة الاستدلال السريري.','المادة المتبقية محدودة في عينة واحدة.','منخفض؛ مؤشر غير نوعي على بقايا ولا يثبت وجود الإيثانول.','لماذا لا يكون التخفيف 1:5 أفضل حل نهائي تلقائيًا رغم تحسن الضبط الداخلي؟','عاد الضبط الداخلي إلى طبيعته بعد إعادة معالجة العينة المعاد فحصها. كُشف عن متغير KRAS بنسبة VAF قدرها 3.2% على نحو قابل للتكرار. التفاعل الأول بلا إشارة للهدف ومع تأخر الضبط لم يكن صالحًا للتفسير.','ما الاستنتاج الصحيح من إعادة الفحص؟','اضطراب الضبط يشير إلى خطر نتيجة سلبية كاذبة ذات أهمية سريرية. التفاعل الأول لم يكن صالحًا للتفسير ولا يمكن الإبلاغ عنه كسالب.','إعادة الفحص بعد إعادة المعالجة'],
    fa:['شک به مهار PCR پس از کوتاه شدن سانتریفیوژ خشک‌کردن','نتایج متاثر متوقف شوند یا پس از بازفرآوری تأیید شوند؟','آزمون رقت و آزمایش مجدد در بخش استدلال بالینی نمایش داده می‌شوند.','ماده باقی‌مانده در یک نمونه محدود است.','پایین؛ نشانه غیراختصاصی بقایا، نه اثبات وجود اتانول.','چرا با وجود بهبود کنترل داخلی، رقت ۱:۵ لزوماً بهترین راه‌حل نهایی نیست؟','پس از بازفرآوری، کنترل داخلی نمونه بازآزمایی‌شده طبیعی شد. یک واریانت KRAS با VAF برابر ۳٫۲٪ به‌شکل تکرارپذیر تشخیص داده شد. واکنش اولیه بدون سیگنال هدف و با کنترل تأخیردار قابل تفسیر نبود.','کدام نتیجه‌گیری از آزمایش مجدد درست است؟','اختلال کنترل نشانه خطر منفی کاذب بالینی است. واکنش اولیه قابل تفسیر نبود و نمی‌توانست منفی گزارش شود.','آزمایش مجدد نمونه بازفرآوری‌شده'],
    uk:['Підозра на інгібування ПЛР після скороченого сушіння центрифугуванням','Затримати результати чи видати після повторної підготовки?','Розведення і повторний тест показані у питаннях клінічного міркування.','Залишок матеріалу однієї проби обмежений.','Знижене; неспецифічна ознака залишків, не доказ присутності етанолу.','Чому розведення 1:5 не є автоматично оптимальним, хоча внутрішній контроль покращився?','Після повторної підготовки внутрішній контроль зразка нормалізувався. Варіант KRAS відтворювано виявлено з VAF 3,2%. Первинна реакція без сигналу мішені й із запізнілим контролем не підлягала інтерпретації.','Який висновок із повторного аналізу правильний?','Порушений контроль вказує на клінічно значущий ризик хибнонегативного результату. Первинна реакція не підлягала інтерпретації, її не можна було видати як негативну.','Повторний аналіз підготовленого матеріалу']
  };
  const assets = {
  "01_chargenuebersicht": [
    "LIMS-Chargenübersicht",
    "LIS batch overview",
    1950,
    1328
  ],
  "02_qpcr_erstlauf": [
    "qPCR-Auswertemaske · Erstlauf",
    "qPCR review screen · initial assay",
    1950,
    1328
  ],
  "03_verduennungsvergleich": [
    "Kontrollvergleich · 1:5-Verdünnung",
    "Control comparison · 1:5 dilution",
    1950,
    1328
  ],
  "04_nachtest_protokoll": [
    "Nachtest-Protokoll · eine Probe",
    "Repeat-test record · one specimen",
    1950,
    1328
  ],
  "05_extraktionsprotokoll": [
    "Extraktionsprotokoll · Prozessabweichung",
    "Extraction log · process deviation",
    1950,
    1328
  ],
  "06_capa_entwurf": [
    "CAPA-Entwurf · verzögerte Kontrollen",
    "CAPA draft · delayed controls",
    1950,
    1328
  ],
  "07_lis_nachtest": [
    "LIS-Muster · Nachtest",
    "Example LIS note · repeat assay",
    1161,
    1642
  ]
};
  const isDe = () => locale() === 'de';
  const w = () => text[locale()] || text.en;
  const projection = window.MolPathPresentationA6;
  projection.register(ID, function (projectedCase, deep, l) {
    const copy = text[l] || text.en, de = l === 'de';
    if (projectedCase) projectedCase.title = copy[0];
    if (!deep) return;
    deep.title = copy[0];
    deep.case_briefing = copy[3];
    // The original intervention card announced the dilution before the learner reached Q2.
    if (deep.context_cards?.[2]) deep.context_cards[2] = {title:de?'Probenreserve':'Remaining material',content:copy[3],teaching_point:''};
    if (deep.pre_results?.[1]) deep.pre_results[1].content = copy[4];
    const q2 = deep.reasoning_gate_upgrade?.find?.(q => q.id === 'dilution');
    if (q2) q2.prompt = copy[5];
    const q3 = deep.reasoning_gate_upgrade?.find?.(q => q.id === 'twist');
    if (q3) {
      q3.prompt = copy[6]+' '+copy[7];
      const best = q3.options?.find?.(o => o.id === 'false_negative_risk');
      if (best) best.label = copy[8];
    }
    if (deep.twist) { deep.twist.title = copy[9]; deep.twist.content = copy[6]; }
    const optimal = deep.result_packages?.find?.(pkg => pkg.id === 'optimal');
    if (optimal) {
      optimal.title = copy[9];
      optimal.result = copy[6]+' '+(de?'Für die übrigen Eluate ist kein Nachtestergebnis dokumentiert.':'No repeat-test result is documented for the remaining eluates.');
    }
    if (deep.instructor_notes) deep.instructor_notes.model_answer =
      (de?'Betroffene Ergebnisse zurückhalten und Charge über den verkürzten Dry-spin abgrenzen. Ethanolübertrag ist plausibel, aber nicht belegt. Cleanup oder Reextraktion anhand des verfügbaren Materials wählen. Verdünnung nur nach lokal validierter Strategie und bei belegter Sensitivität für die klinische Frage. ':
      'Hold affected results and trace the batch using the shortened dry spin. Ethanol carryover is plausible but not proven. Select cleanup or re-extraction according to the available material. Dilution requires a locally validated strategy and adequate demonstrated sensitivity for the clinical question. ')+copy[6];
  });
  projection.refresh(ID);
  const twist = v17TwistBlock;
  v17TwistBlock = function () {
    if (active() && state.step === 'qc_event') return '<div class="v18-twist-placeholder" data-labrun5-pending="1">'+esc(w()[2])+'</div>';
    return twist.apply(this, arguments);
  };
  function section(keys, heading) {
    return '<aside class="labpre-a616-evidence labrun5-a616-evidence" aria-label="'+esc(heading)+'"><h4>'+esc(heading)+'</h4>'
      +'<div class="labpre-a616-grid">'+keys.map(key=>{
        const [de,en,width,height]=assets[key], title=isDe()?de:en, src=DIR+key+'.webp';
        return '<figure><figcaption>'+esc(title)+'</figcaption><a href="'+src+'" aria-label="'+esc(title)+'" data-asset-title="'+esc(title)+'"><img width="'+width+'" height="'+height+'" decoding="async" lang="de" src="'+src+'" alt="'+esc(title)+'"></a></figure>';
      }).join('')+'</div></aside>';
  }
  const priorRender = renderContent;
  renderContent = function () {
    const html = priorRender.apply(this, arguments);
    if (!active() || typeof html !== 'string') return html;
    const step = state.step, de = isDe(), records = de?'Analytische Unterlagen':'Analytical records';
    let extra = '';
    if (step === 'run_overview') extra = section(['01_chargenuebersicht'],records);
    else if (step === 'qc_event') extra = section(['02_qpcr_erstlauf'],records);
    else if (step === 'reasoning') {
      return html
        .replace(/<div class="gate-question"><h4>2\.[\s\S]*?<\/h4>/,h=>h+section(['03_verduennungsvergleich'],de?'Unterlage zu Frage 2':'Evidence for question 2'))
        .replace(/<div class="gate-question"><h4>3\.[\s\S]*?<\/h4>/,h=>h+section(['04_nachtest_protokoll'],de?'Unterlage zu Frage 3':'Evidence for question 3'));
    } else if (step === 'decision') {
      return html.replace('<h3>Run freigeben oder sperren?</h3>','<h3>'+esc(w()[1])+'</h3>');
    } else if (step === 'root_cause') extra = section(['05_extraktionsprotokoll'],records);
    else if (step === 'capa') extra = section(['06_capa_entwurf'],records);
    else if (step === 'audit' && state.finalized && state.lab.finalized && state.lab.decision === 'hold_cleanup') {
      extra = section(['07_lis_nachtest'],de?'Muster für den gewählten Pfad':'Example for the selected route');
    }
    if (!extra) return html;
    const end = html.lastIndexOf('</section>');
    return end<0 ? html+extra : html.slice(0,end)+extra+html.slice(end);
  };
})();
