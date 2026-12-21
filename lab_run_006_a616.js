/* A6.16 dot10 — LAB_RUN_006 only. Individual WebP documents, native zoom and existing dot04 document layout. */
(function () {
  'use strict';
  const ID = 'LAB_RUN_006_v1_3', DIR = 'assets/lab_run_006/';
  const active = () => typeof activeCase !== 'undefined' && activeCase?.id === ID;
  const locale = () => {
    const l = document.body?.getAttribute('data-molpath-lang') || localStorage.getItem('molpath_lang') || 'de';
    return typeof window.MolPathLanguageRegistry?.normalize === 'function' ? window.MolPathLanguageRegistry.normalize(l) : l;
  };
  // Decision heading, staged note, temporal scope, Q4 rationale, follow-up, and final disposition.
  const text = {
    de:['Prä-PCR-Zone sperren, Exposition abgrenzen und Neustart qualifizieren','Der erste Qualifizierungstest folgt bei Frage 4.','Die beim Ereignis bereits laufenden zwölf Prä-PCR-Ansätze sowie alle weiteren im Expositionszeitfenster potenziell betroffenen Ansätze, Kontrollen und offenen Reagenzien identifizieren und quarantänisieren.','Der erste Qualifizierungstest erfüllt die Neustart-Kriterien nicht. Die negative Oberflächenkontrolle ersetzt keinen unauffälligen NTC; das schwache Signal beweist keine einzelne Quelle.','Nach initialer Dekontamination bleibt eine Oberflächenkontrolle ohne Signal, der NTC im ersten Qualifizierungstest zeigt jedoch ein schwaches Signal. In der Rückverfolgung fällt eine gemeinsam genutzte, nicht vollständig dekontaminierte Tischzentrifuge als zusätzlicher Kontaktpunkt auf. Sie ist keine nachgewiesene alleinige Quelle des Signals.','Der erste Qualifizierungstest scheitert. Nach erweitertem Scope und erneuten Maßnahmen besteht der zweite Test die lokal definierten Kontrollen. Die formale Wiederfreigabe gilt nur für neue Ansätze in der Prä-PCR-Zone; die zwölf potenziell exponierten Ansätze bleiben separat zu bewerten.'],
    en:['Stop pre-PCR work, define the exposure scope and qualify the restart','The first qualification test is shown with question 4.','Identify and quarantine the twelve pre-PCR preparations already under way at the time of the incident, along with any other potentially exposed preparations, controls and open reagents in the exposure window.','The first qualification test does not meet the restart criteria. A negative surface check does not replace an acceptable NTC; the weak signal does not identify a single source.','After initial decontamination, one surface check has no signal, but the first qualification test shows a weak NTC signal. Tracing identifies a shared benchtop centrifuge that was not fully decontaminated as an additional contact point, not a proven sole source of the signal.','The first qualification test fails. After investigation and further measures, the second test passes locally defined controls. Formal reopening applies only to new preparations in the pre-PCR area; the twelve potentially exposed preparations require separate disposition.'],
    ro:['Opriți activitatea pre-PCR, delimitați expunerea și validați reluarea','Primul test de calificare apare la întrebarea 4.','Identificați și puneți în carantină cele douăsprezece preparări deja în lucru, precum și celelalte preparări, controale și reactivi deschiși potențial expuși în interval.','Primul test nu îndeplinește criteriile de reluare. Un control de suprafață negativ nu înlocuiește un NTC acceptabil; semnalul slab nu identifică o sursă unică.','După decontaminarea inițială, controlul de suprafață este fără semnal, dar NTC din primul test are un semnal slab. Centrifuga de banc folosită în comun și incomplet decontaminată este un punct de contact suplimentar, nu o sursă unică demonstrată.','După extinderea investigației și măsuri suplimentare, al doilea test trece controalele locale. Redeschiderea se aplică numai preparărilor noi; cele douăsprezece preparări potențial expuse se evaluează separat.'],
    el:['Διακοπή της προ-PCR εργασίας, οριοθέτηση έκθεσης και έλεγχος επανεκκίνησης','Ο πρώτος έλεγχος επανεκκίνησης εμφανίζεται στην ερώτηση 4.','Εντοπίστε και απομονώστε τις δώδεκα παρασκευές που ήταν ήδη σε εξέλιξη, καθώς και τυχόν άλλες παρασκευές, μάρτυρες και ανοικτά αντιδραστήρια που ενδέχεται να εκτέθηκαν.','Ο πρώτος έλεγχος δεν πληροί τα κριτήρια. Ο αρνητικός έλεγχος επιφάνειας δεν υποκαθιστά αποδεκτό NTC· το ασθενές σήμα δεν αποδεικνύει μοναδική πηγή.','Αρνητικός έλεγχος επιφάνειας, αλλά ασθενές σήμα στον NTC του πρώτου ελέγχου. Η κοινόχρηστη, ατελώς απολυμασμένη επιτραπέζια φυγόκεντρος είναι πρόσθετο σημείο επαφής, όχι αποδεδειγμένη μοναδική πηγή.','Μετά την επέκταση της διερεύνησης και πρόσθετα μέτρα, ο δεύτερος έλεγχος πληροί τα τοπικά κριτήρια. Η επαναλειτουργία αφορά μόνο νέες παρασκευές· οι δώδεκα δυνητικά εκτεθειμένες αξιολογούνται ξεχωριστά.'],
    es:['Parar el área pre-PCR, delimitar la exposición y cualificar la reanudación','El primer ensayo de cualificación aparece en la pregunta 4.','Identificar y poner en cuarentena las doce preparaciones que ya estaban en curso y las demás preparaciones, controles y reactivos abiertos potencialmente expuestos.','El primer ensayo no cumple los criterios de reanudación. Un control de superficie negativo no sustituye a un NTC aceptable; la señal débil no identifica una fuente única.','Tras la descontaminación inicial, el control de superficie no presenta señal, pero el primer ensayo muestra un NTC con señal débil. La centrífuga de sobremesa compartida y descontaminada de forma incompleta es un contacto adicional, no una fuente única demostrada.','Tras ampliar el alcance y aplicar medidas adicionales, el segundo ensayo supera los controles locales. La reapertura solo permite nuevas preparaciones; las doce potencialmente expuestas se evalúan por separado.'],
    fr:['Suspendre le pré-PCR, délimiter l’exposition et qualifier la reprise','Le premier test de qualification apparaît à la question 4.','Identifier et mettre en quarantaine les douze préparations déjà en cours ainsi que les autres préparations, témoins et réactifs ouverts potentiellement exposés dans cet intervalle.','Le premier test ne satisfait pas aux critères de reprise. Un contrôle de surface négatif ne remplace pas un NTC acceptable ; le signal faible ne prouve pas une source unique.','Après la décontamination initiale, le contrôle de surface est sans signal, mais le NTC du premier test présente un signal faible. La centrifugeuse de paillasse partagée, incomplètement décontaminée, est un point de contact supplémentaire, pas une source unique prouvée.','Après élargissement du périmètre et mesures supplémentaires, le second essai satisfait aux contrôles locaux. La réouverture ne concerne que de nouvelles préparations ; les douze préparations exposées restent à évaluer séparément.'],
    ru:['Остановить работу в пре-ПЦР, определить круг воздействия и проверить перезапуск','Первый квалификационный тест приведён в вопросе 4.','Изолировать двенадцать уже начатых постановок, а также другие потенциально затронутые постановки, контроли и открытые реагенты за период воздействия.','Первый квалификационный тест не соответствует критериям. Отрицательный контроль поверхности не заменяет приемлемый NTC; слабый сигнал не доказывает единственный источник.','После первичной деконтаминации контроль поверхности без сигнала, но первый NTC даёт слабый сигнал. Общая настольная центрифуга с неполной деконтаминацией — дополнительная точка контакта, а не доказанный единственный источник.','После расширения проверки и дополнительных мер второй тест проходит локальные контроли. Возобновление работы касается лишь новых постановок; двенадцать ранее затронутых оценивают отдельно.'],
    tr:['Pre-PCR çalışmalarını durdurun, maruziyeti belirleyin ve yeniden başlatmayı doğrulayın','İlk yeterlilik testi 4. soruda gösterilir.','Olay sırasında devam eden on iki hazırlığı ve maruziyet penceresinde etkilenmiş olabilecek diğer hazırlıkları, kontrolleri ve açık reaktifleri belirleyip karantinaya alın.','İlk test yeniden başlatma kriterlerini karşılamıyor. Negatif yüzey kontrolü uygun bir NTC yerine geçmez; zayıf sinyal tek bir kaynağı kanıtlamaz.','İlk dekontaminasyondan sonra yüzey kontrolünde sinyal yoktur ancak ilk testin NTC’sinde zayıf sinyal vardır. Eksik dekontamine edilen ortak masa santrifüjü ek bir temas noktasıdır, kanıtlanmış tek kaynak değildir.','Kapsam genişletilip ek önlemler uygulandıktan sonra ikinci test yerel kontrolleri geçer. Yeniden açılış yalnız yeni hazırlıklar içindir; potansiyel olarak etkilenmiş on iki hazırlık ayrıca değerlendirilir.'],
    ar:['أوقف أعمال ما قبل PCR وحدد نطاق التعرض وتحقق من شروط الاستئناف','يظهر اختبار التأهيل الأول في السؤال الرابع.','حدد واعزل التحضيرات الاثني عشر التي كانت جارية، وكذلك التحضيرات والضوابط والكواشف المفتوحة التي يحتمل تعرضها خلال الفترة المعنية.','لم يحقق الاختبار الأول معايير الاستئناف. لا يحل ضبط السطح السلبي محل NTC مقبول، والإشارة الضعيفة لا تحدد مصدرًا وحيدًا.','بعد إزالة التلوث الأولية لا إشارة في فحص السطح، لكن يظهر في NTC للاختبار الأول إشارة ضعيفة. جهاز الطرد المركزي المشترك الذي لم يُطهر كاملًا نقطة تلامس إضافية وليس مصدرًا وحيدًا مثبتًا.','بعد توسيع نطاق التحقيق واتخاذ تدابير إضافية نجح الاختبار الثاني في الضوابط المحلية. يقتصر الاستئناف على التحضيرات الجديدة؛ تقيّم التحضيرات الاثنا عشر المحتمل تعرضها على حدة.'],
    fa:['کار پیش از PCR را متوقف و دامنه مواجهه و راه‌اندازی مجدد را ارزیابی کنید','نخستین آزمون احراز شرایط در پرسش چهارم است.','دوازده آماده‌سازی در حال انجام هنگام رخداد و سایر آماده‌سازی‌ها، کنترل‌ها و معرف‌های بازِ احتمالاً در معرض را شناسایی و قرنطینه کنید.','نخستین آزمون معیارهای راه‌اندازی مجدد را برآورده نمی‌کند. کنترل سطح منفی جایگزین NTC قابل قبول نیست و سیگنال ضعیف یک منشأ واحد را اثبات نمی‌کند.','پس از آلودگی‌زدایی اولیه، کنترل سطح بدون سیگنال است، اما در NTC آزمون اول سیگنال ضعیفی دیده می‌شود. سانتریفیوژ رومیزی مشترک که کامل پاک‌سازی نشده یک نقطه تماس دیگر است، نه منشأ منحصر و اثبات‌شده.','پس از بررسی گسترده‌تر و اقدامات تکمیلی، آزمون دوم معیارهای محلی را برآورده می‌کند. بازگشایی فقط برای آماده‌سازی‌های جدید است و دوازده مورد احتمالاً در معرض جداگانه ارزیابی می‌شوند.'],
    uk:['Зупинити пре-ПЛР, визначити межі впливу та кваліфікувати відновлення','Перший кваліфікаційний тест наведено в запитанні 4.','Визначте та ізолюйте дванадцять постановок, що вже тривали під час події, а також інші потенційно затронуті постановки, контролі й відкриті реагенти.','Перший тест не відповідає критеріям відновлення. Негативний контроль поверхні не замінює прийнятний NTC; слабкий сигнал не доводить єдиного джерела.','Після первинної деконтамінації поверхневий контроль без сигналу, але NTC першого тесту дає слабкий сигнал. Спільна настільна центрифуга з неповною деконтамінацією є додатковою точкою контакту, а не доведеним єдиним джерелом.','Після розширення перевірки й додаткових заходів другий тест відповідає локальним критеріям. Відновлення стосується лише нових постановок; дванадцять потенційно затронутих оцінюють окремо.']
  };
  const assets = {
  "01_abweichungsmeldung": [
    "Abweichungsmeldung · Freitag 09:10",
    "Deviation report · Friday 09:10",
    1161,
    1642
  ],
  "02_zonenplan": [
    "SOP-Zonenplan und Kontaktpunkte",
    "SOP zoning plan and contact points",
    2184,
    1346
  ],
  "03_lims_arbeitsliste": [
    "LIMS-Arbeitsliste · zwölf Ansätze",
    "LIS worklist · twelve preparations",
    2184,
    1346
  ],
  "04_sop_neustart": [
    "SOP-Auszug · Neustartkriterien",
    "SOP excerpt · restart criteria",
    1161,
    1642
  ],
  "05_kontrolllauf_1": [
    "Kontrollauswertung · Qualifizierungstest 1",
    "Control review · qualification test 1",
    2184,
    1346
  ],
  "06_kontaktnachtrag": [
    "Kontakt- und Gerätenachtrag",
    "Contact and equipment trace addendum",
    2184,
    1346
  ],
  "07_capa_massnahmenblatt": [
    "CAPA-Maßnahmenblatt · Entwurf",
    "CAPA action sheet · draft",
    1161,
    1642
  ],
  "08_wiederfreigabe": [
    "Wiederfreigabeprotokoll · empfohlener Pfad",
    "Controlled restart record · recommended route",
    2184,
    1346
  ]
};
  const isDe = () => locale() === 'de';
  const w = () => text[locale()] || text.en;
  const projection = window.MolPathPresentationA6;
  projection.register(ID, function (projectedCase, deep, l) {
    const copy = text[l] || text.en;
    const batches = projectedCase?.root_cause_options?.find?.(o => o.id === 'active_batches');
    if (batches) batches.label = copy[2];
    if (!deep) return;
    const q4 = deep.reasoning_gate_upgrade?.find?.(q => q.id === 'twist');
    if (q4) q4.rationale = copy[3];
    if (deep.twist) { deep.twist.content = copy[4]; deep.twist.why_critical = copy[3]; }
    const optimal = deep.result_packages?.find?.(pkg => pkg.id === 'optimal');
    if (optimal) optimal.result = copy[5];
    if (deep.instructor_notes && typeof deep.instructor_notes.model_answer === 'string') {
      deep.instructor_notes.model_answer = (l==='de'
        ? 'Prä-PCR-Arbeiten sofort stoppen, Kontaktpfad und Zeitfenster rekonstruieren, Ansätze und offene Materialien risikobasiert sperren und nach lokal validiertem Verfahren sanieren. Die CAPA adressiert die Zonenbarrieren, den Material- und Personenfluss und die Wirksamkeitskontrolle. '
        : 'Stop pre-PCR work immediately, trace contacts and the exposure window, quarantine affected preparations and open materials as appropriate, and use the locally validated decontamination workflow. CAPA addresses zoning barriers, material and personnel flow, and effectiveness checks. ')+copy[5];
    }
  });
  projection.refresh(ID);
  const twist = v17TwistBlock;
  v17TwistBlock = function () {
    if (active() && state.step === 'qc_event') return '<div class="v18-twist-placeholder" data-labrun6-pending="1">'+esc(w()[1])+'</div>';
    return twist.apply(this, arguments);
  };
  function section(keys, heading) {
    return '<aside class="labpre-a616-evidence labrun6-a616-evidence" aria-label="'+esc(heading)+'"><h4>'+esc(heading)+'</h4>'
      +'<div class="labpre-a616-grid">'+keys.map(key=>{
        const [de,en,width,height]=assets[key], title=isDe()?de:en, src=DIR+key+'.webp';
        return '<figure><figcaption>'+esc(title)+'</figcaption><a href="'+src+'" aria-label="'+esc(title)+'" data-asset-title="'+esc(title)+'"><img width="'+width+'" height="'+height+'" decoding="async" lang="de" src="'+src+'" alt="'+esc(title)+'"></a></figure>';
      }).join('')+'</div></aside>';
  }
  const priorRender = renderContent;
  renderContent = function () {
    const html = priorRender.apply(this, arguments);
    if (!active() || typeof html !== 'string') return html;
    const step = state.step, de = isDe(), records = de?'Unterlagen zum Ereignis':'Incident records';
    let extra = '';
    if (step === 'run_overview') extra = section(['01_abweichungsmeldung'],records);
    else if (step === 'qc_event') extra = section(['02_zonenplan','03_lims_arbeitsliste'],records);
    else if (step === 'reasoning') {
      return html
        .replace(/<div class="gate-question"><h4>3\.[\s\S]*?<\/h4>/,h=>h+section(['04_sop_neustart'],de?'Unterlage zu Frage 3':'Evidence for question 3'))
        .replace(/<div class="gate-question"><h4>4\.[\s\S]*?<\/h4>/,h=>h+section(['05_kontrolllauf_1'],de?'Unterlage zu Frage 4':'Evidence for question 4'));
    } else if (step === 'decision') {
      return html.replace('<h3>Run freigeben oder sperren?</h3>','<h3>'+esc(w()[0])+'</h3>');
    } else if (step === 'root_cause') extra = section(['06_kontaktnachtrag'],records);
    else if (step === 'capa') extra = section(['07_capa_massnahmenblatt'],records);
    else if (step === 'audit' && state.finalized && state.lab.finalized && state.lab.decision === 'quarantine_scope_restart') {
      extra = section(['08_wiederfreigabe'],de?'Muster für den gewählten Pfad':'Example for the selected route');
    }
    if (!extra) return html;
    const end = html.lastIndexOf('</section>');
    return end<0 ? html+extra : html.slice(0,end)+extra+html.slice(end);
  };
})();
