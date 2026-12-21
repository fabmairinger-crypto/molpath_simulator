/* A6.16 dot08 — LAB_RUN_003 only. Presentation overlay and dot04 document layout. */
(function () {
  'use strict';
  const ID = 'LAB_RUN_003_v1_3', DIR = 'assets/lab_run_003/';
  const active = () => typeof activeCase !== 'undefined' && activeCase?.id === ID;
  const locale = () => {
    const l = document.body?.getAttribute('data-molpath-lang') || localStorage.getItem('molpath_lang') || 'de';
    return typeof window.MolPathLanguageRegistry?.normalize === 'function' ? window.MolPathLanguageRegistry.normalize(l) : l;
  };
  // Heading, pending detail, metric wording, case briefing, disposition, audit check, CAPA check.
  const text = {
    de:['Welche Befundanteile sind freigabefähig?','Die Detailansicht des kritischen Targets folgt bei Frage 3.','Mittlere Target-Tiefe vor Filterung / nutzbare Target-Tiefe nach Deduplication und QC-Filtern','Bei Probe A sind die meisten klinisch relevanten Regionen ausreichend abgedeckt. Bei Probe B liegen mehrere Targets unter der lokal geforderten Abdeckung. Beide Proben haben niedrigen DNA-Input und stark fragmentiertes FFPE-Material.','Probe A ist erst nach vollständiger Prüfung aller für die jeweilige Aussage relevanten Regionen und der übrigen lokalen Kriterien freigabefähig. Für das unterdeckte Exon von Probe B ist kein negativer Ausschluss möglich. Gezielte Nachtestung oder Alternativmaterial werden geprüft. Niedriger Input, Fragmentierung und zusätzliche PCR-Zyklen sind plausible Beiträge, aber keine gesicherte Ursache.','Tumoranteil und validierte analytische Nachweisgrenze werden bei der Aussagegrenze berücksichtigt.','Unterdeckte Regionen und die daraus folgende Aussagegrenze im Befund transparent dokumentieren.'],
    en:['Which parts of the results can be released?','The critical target detail is shown with question 3.','Mean target depth before filtering / usable target depth after deduplication and QC filters','Most clinically relevant regions are adequately covered in specimen A. Several targets in specimen B fall below the local coverage requirement. Both specimens have low DNA input and strongly fragmented FFPE material.','Specimen A is eligible for release only after checking every region relevant to the specific statement and all other local criteria. A negative result cannot rule out alterations in the undercovered exon of specimen B. Targeted retesting or alternative material is being considered. Low input, fragmentation and extra PCR cycles are plausible contributors, not established causes.','Consider tumour fraction and the validated analytical detection limit when defining what can be reported.','Document undercovered regions and the resulting limits of interpretation in the report.'],
    ro:['Ce părți ale rezultatului pot fi validate?','Detaliul țintei critice apare la întrebarea 3.','Profunzimea medie pe ținte înainte de filtrare / profunzimea utilizabilă după deduplicare și filtrele QC','Majoritatea regiunilor relevante clinic sunt acoperite adecvat în proba A. Mai multe ținte din proba B sunt sub pragul local. Ambele probe au aport redus de ADN și material FFPE puternic fragmentat.','Proba A poate fi validată numai după verificarea tuturor regiunilor relevante și a celorlalte criterii locale. Pentru exonul insuficient acoperit din proba B nu se pot exclude alterări. Se evaluează retestarea țintită sau un material alternativ. Aportul redus, fragmentarea și ciclurile PCR suplimentare sunt factori plauzibili, nu cauze demonstrate.','Luați în considerare fracția tumorală și limita analitică de detecție validată.','Documentați în raport regiunile insuficient acoperite și limitele de interpretare.'],
    el:['Ποια μέρη του αποτελέσματος μπορούν να εγκριθούν;','Το κρίσιμο τμήμα εμφανίζεται στην ερώτηση 3.','Μέσο βάθος στόχων πριν από το φιλτράρισμα / αξιοποιήσιμο βάθος μετά την αφαίρεση διπλοτύπων και τα φίλτρα QC','Στο δείγμα Α οι περισσότερες κλινικά σημαντικές περιοχές καλύπτονται επαρκώς. Στο Β αρκετοί στόχοι είναι κάτω από το τοπικό όριο. Και τα δύο δείγματα έχουν χαμηλή ποσότητα DNA και έντονα κατακερματισμένο υλικό FFPE.','Το δείγμα Α εγκρίνεται μόνο μετά τον έλεγχο όλων των σχετικών περιοχών και των άλλων τοπικών κριτηρίων. Στο εξώνιο του δείγματος Β με ανεπαρκή κάλυψη δεν μπορούν να αποκλειστούν αλλοιώσεις. Εξετάζεται στοχευμένος επανέλεγχος ή εναλλακτικό υλικό. Η χαμηλή ποσότητα, ο κατακερματισμός και οι επιπλέον κύκλοι PCR είναι πιθανοί και όχι αποδεδειγμένοι παράγοντες.','Λάβετε υπόψη το κλάσμα όγκου και το επικυρωμένο αναλυτικό όριο ανίχνευσης.','Τεκμηριώστε τις περιοχές με ανεπαρκή κάλυψη και τα όρια ερμηνείας στην έκθεση.'],
    es:['¿Qué partes del resultado pueden autorizarse?','El detalle de la región crítica aparece en la pregunta 3.','Profundidad media en dianas antes del filtrado / profundidad utilizable tras deduplicación y filtros de calidad','La mayoría de las regiones clínicamente relevantes están bien cubiertas en A. En B, varias dianas no alcanzan el criterio local. Ambas muestras tienen poco ADN y material FFPE muy fragmentado.','La muestra A solo puede autorizarse tras revisar todas las regiones relevantes para la afirmación y los demás criterios locales. No se pueden descartar alteraciones en el exón de B con cobertura insuficiente. Se evalúa una repetición dirigida o material alternativo. La poca cantidad, la fragmentación y los ciclos PCR adicionales son factores plausibles, no causas comprobadas.','Considere la fracción tumoral y el límite de detección analítico validado.','Documente las regiones mal cubiertas y el límite de interpretación en el informe.'],
    fr:['Quels éléments du résultat peuvent être validés ?','Le détail de la cible critique apparaît à la question 3.','Profondeur moyenne des cibles avant filtrage / profondeur exploitable après déduplication et filtres de qualité','La plupart des régions cliniquement pertinentes sont suffisamment couvertes dans A. Dans B, plusieurs cibles sont sous le seuil local. Les deux prélèvements ont un faible apport d’ADN et un matériel FFPE très fragmenté.','Le résultat de A ne peut être rendu qu’après examen de toutes les régions pertinentes pour la conclusion et des autres critères locaux. Une anomalie ne peut être exclue dans l’exon insuffisamment couvert de B. Un contrôle ciblé ou un matériel alternatif est à l’étude. Le faible apport, la fragmentation et les cycles PCR supplémentaires sont des facteurs plausibles, pas des causes démontrées.','Tenir compte de la fraction tumorale et de la limite analytique de détection validée.','Documenter les régions sous-couvertes et les limites d’interprétation dans le compte rendu.'],
    ru:['Какие части результата можно выдать?','Данные по критическому участку приведены в вопросе 3.','Средняя глубина по мишеням до фильтрации / пригодная глубина после удаления дубликатов и фильтров качества','У образца А большинство клинически важных областей покрыты достаточно. У образца Б несколько мишеней не достигают локального порога. В обоих образцах мало ДНК и сильно фрагментированный материал FFPE.','Результат по образцу А можно выдавать лишь после проверки всех относящихся к заключению областей и остальных локальных критериев. Для недостаточно покрытого экзона Б исключить изменения нельзя. Рассматривают целевую повторную проверку или другой материал. Низкий вход, фрагментация и дополнительные циклы ПЦР являются возможными, но не доказанными факторами.','Учитывайте долю опухолевых клеток и валидированный аналитический предел обнаружения.','Документируйте участки с недостаточным покрытием и ограничения интерпретации.'],
    tr:['Sonucun hangi bölümleri raporlanabilir?','Kritik hedefin ayrıntısı 3. soruda gösterilir.','Filtreleme öncesi ortalama hedef derinliği / duplikasyon giderimi ve kalite filtreleri sonrası kullanılabilir hedef derinliği','A örneğinde klinik açıdan önemli bölgelerin çoğu yeterince örtülmüştür. B örneğinde birkaç hedef yerel eşiğin altındadır. İki örnekte de düşük DNA girdisi ve belirgin parçalanmış FFPE materyali vardır.','A örneğinde sonuç ancak ilgili tüm bölgeler ve diğer yerel kriterler doğrulandıktan sonra raporlanabilir. B örneğinde yetersiz örtülen ekzondaki değişiklikler dışlanamaz. Hedefli tekrar testi veya alternatif materyal değerlendirilmektedir. Düşük girdi, parçalanma ve ek PCR döngüleri olası katkılardır; neden olarak doğrulanmamıştır.','Yorum sınırında tümör oranını ve valide edilmiş analitik saptama sınırını dikkate alın.','Yetersiz örtülen bölgeleri ve yorum sınırlarını rapora yazın.'],
    ar:['ما أجزاء النتيجة التي يمكن اعتمادها؟','تظهر تفاصيل المنطقة الحرجة في السؤال الثالث.','متوسط عمق المناطق المستهدفة قبل الترشيح / العمق القابل للاستخدام بعد إزالة القراءات المكررة ومرشحات الجودة','معظم المناطق المهمة سريريًا في العينة A مغطاة بشكل كافٍ. في العينة B توجد عدة مناطق دون متطلبات التغطية المحلية. المدخل منخفض من الحمض النووي في العينتين ومادة FFPE شديدة التجزؤ.','لا تعتمد نتيجة العينة A إلا بعد مراجعة المناطق ذات الصلة كلها وسائر المعايير المحلية. لا يمكن استبعاد تغيرات في إكسون العينة B غير المغطى بما يكفي. تُبحث إعادة فحص موجهة أو مادة بديلة. قلة المدخل والتجزؤ ودورات PCR الإضافية عوامل محتملة غير مثبتة.','راعِ نسبة الورم وحد الكشف التحليلي المعتمد عند تحديد حدود التفسير.','وثّق المناطق ذات التغطية غير الكافية وحدود التفسير في التقرير.'],
    fa:['کدام بخش‌های نتیجه قابل تأیید هستند؟','جزئیات هدف بحرانی در پرسش سوم نمایش داده می‌شود.','میانگین عمق اهداف پیش از فیلتر / عمق قابل استفاده پس از حذف خوانش‌های تکراری و فیلترهای کیفیت','بیشتر نواحی بالینی مهم در نمونه A پوشش کافی دارند. در نمونه B چند هدف پایین‌تر از حد محلی‌اند. هر دو نمونه ورودی DNA کم و ماده FFPE به‌شدت قطعه‌قطعه دارند.','نتیجه A فقط پس از بررسی همه نواحی مرتبط و سایر معیارهای محلی قابل تأیید است. تغییرات در اگزون با پوشش ناکافی نمونه B قابل رد نیستند. آزمایش مجدد هدفمند یا نمونه جایگزین در دست بررسی است. ورودی کم، قطعه‌قطعه شدن و چرخه‌های اضافی PCR عوامل محتمل، نه علت اثبات‌شده، هستند.','سهم تومور و حد تشخیص تحلیلی اعتبارسنجی‌شده را در تعیین محدودیت تفسیر لحاظ کنید.','نواحی با پوشش ناکافی و محدودیت تفسیر را در گزارش مستند کنید.'],
    uk:['Які частини результату можна видати?','Дані про критичну ділянку наведено в запитанні 3.','Середня глибина мішеней до фільтрації / придатна глибина після видалення дублікатів і фільтрів якості','У зразку A більшість клінічно значущих ділянок покриті достатньо. У B кілька мішеней не досягають локального порога. Обидва зразки мають малу кількість вхідної ДНК та сильно фрагментований матеріал FFPE.','Результат A можна видати лише після перевірки всіх відповідних ділянок та виконання інших локальних критеріїв. Для недостатньо покритого екзона B не можна виключити зміни. Розглядають цільове повторне дослідження чи альтернативний матеріал. Мала кількість ДНК, фрагментація та додаткові цикли ПЛР є імовірними, а не доведеними чинниками.','Враховуйте частку пухлини та валідовану аналітичну межу виявлення.','Документуйте ділянки з недостатнім покриттям і обмеження інтерпретації.']
  };
  const assets = {
  "01_batch_dashboard": [
    "Batch-Dashboard · Hybrid Capture",
    "Hybrid-capture batch dashboard",
    1950,
    1328
  ],
  "02_qc_export": [
    "QC-Export · Metriken vor und nach Filterung",
    "QC export · metrics before and after filtering",
    1950,
    1328
  ],
  "03_library_laufzettel": [
    "Proben- und Library-Laufzettel",
    "Specimen and library worksheet",
    1950,
    1328
  ],
  "04_coverage_viewer": [
    "Coverage Viewer · kritisches Exon der Probe B",
    "Coverage viewer · critical exon of specimen B",
    1950,
    1328
  ],
  "05_ursachenpruefung": [
    "Library-QC-Prüfblatt",
    "Library QC review sheet",
    1950,
    1328
  ],
  "06_capa_entwurf": [
    "CAPA-Entwurf · Target-Abdeckung",
    "CAPA draft · target coverage",
    1950,
    1328
  ],
  "07_lis_befundgrenze": [
    "LIS-Muster · Befundgrenze",
    "Example LIS note · reporting limitation",
    1161,
    1642
  ]
};
  const isDe = () => locale() === 'de';
  const w = () => text[locale()] || text.en;
  const projection = window.MolPathPresentationA6;
  projection.register(ID, function (projectedCase, deep, l) {
    // All changes are to display copies; starting metrics, IDs, options and scoring are untouched.
    const copy = text[l] || text.en, de = l === 'de';
    if (deep) {
      deep.case_briefing = copy[3];
      const metric = deep.context_cards?.[0];
      if (metric) metric.content = copy[2] + ': A 1.120× / 230× · B 1.260× / 175×.';
      const optimal = deep.result_packages?.find?.(pkg => pkg.id === 'optimal');
      if (optimal) optimal.result = copy[4];
    }
    const audit = projectedCase?.audit_checks?.find?.(o => o.id === 'lod');
    if (audit) audit.label = copy[5];
    const report = projectedCase?.capa_components?.find?.(o => o.id === 'report');
    if (report) report.label = copy[6];
    // Internal source field has German keys in every locale. The QC cockpit uses the Deep-Dive view.
    if (projectedCase?.qc_event) {
      const nums = de?'Zwei von 20 Libraries zeigen 68 % bzw. 74 % Duplikate. ':'2 / 20 libraries · Duplicate rate: A 68%, B 74%. ';
      projectedCase.qc_event.Ereignis = nums + copy[2] + ': A 1.120× / 230× · B 1.260× / 175×.';
    }
  });
  projection.refresh(ID);
  const twist = v17TwistBlock;
  v17TwistBlock = function () {
    if (active() && state.step === 'qc_event') return '<div class="v18-twist-placeholder" data-labrun3-pending="1">'+esc(w()[1])+'</div>';
    return twist.apply(this, arguments);
  };
  function section(keys, heading) {
    return '<aside class="labpre-a616-evidence labrun3-a616-evidence" aria-label="'+esc(heading)+'"><h4>'+esc(heading)+'</h4>'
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
    if (step === 'run_overview') extra = section(['01_batch_dashboard'],records);
    else if (step === 'qc_event') extra = section(['02_qc_export','03_library_laufzettel'],records);
    else if (step === 'reasoning') {
      const q3 = /<div class="gate-question"><h4>3\.[\s\S]*?<\/h4>/;
      const evidence = section(['04_coverage_viewer'],de?'Unterlage zu Frage 3':'Evidence for question 3');
      return html.replace(q3, h=>h+evidence);
    } else if (step === 'decision') {
      return html.replace('<h3>Run freigeben oder sperren?</h3>','<h3>'+esc(w()[0])+'</h3>');
    } else if (step === 'root_cause') extra = section(['05_ursachenpruefung'],records);
    else if (step === 'capa') extra = section(['06_capa_entwurf'],records);
    else if (step === 'audit' && state.finalized && state.lab.finalized && state.lab.decision === 'assess_unique') {
      extra = section(['07_lis_befundgrenze'],de?'Muster für den gewählten Pfad':'Example for the selected route');
    }
    if (!extra) return html;
    const end = html.lastIndexOf('</section>');
    return end<0 ? html+extra : html.slice(0,end)+extra+html.slice(end);
  };
})();
