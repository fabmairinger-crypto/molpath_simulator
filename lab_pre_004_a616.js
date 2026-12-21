/* A6.16 dot06 — LAB_PRE_004 only. Native modal and the existing dot04 document layout. */
(function () {
  'use strict';
  const ID = 'LAB_PRE_004_v1_3', DIR = 'assets/lab_pre_004/';
  const active = () => typeof activeCase !== 'undefined' && activeCase?.id === ID;
  const locale = () => {
    const l = document.body?.getAttribute('data-molpath-lang') || localStorage.getItem('molpath_lang') || 'de';
    return typeof window.MolPathLanguageRegistry?.normalize === 'function' ? window.MolPathLanguageRegistry.normalize(l) : l;
  };
  // [Pending log, disposition heading, correct option wording, result of the recommended route, case-independent limit on rescue]
  const words = {
    de:['Das Histologieprotokoll folgt im Clinical Reasoning.','Material freigeben oder Alternative anfordern?','Geeignetes, nicht dekalzifiziertes Alternativmaterial priorisieren. Ohne Alternative einen limitierten Versuch nur erwägen, wenn der konkrete Analyseweg lokal abgesichert ist.','DNA wurde extrahiert, aber der vorliegende Knochenblock wurde nicht für Routine-NGS freigegeben. Die Verfügbarkeit und Eignung von Alternativmaterial werden geprüft; ein NGS-Ergebnis liegt nicht vor.','Bei unersetzbarem Material kommt ein limitierter Rettungsversuch nur infrage, wenn der konkrete Analyseweg lokal abgesichert ist und die Aussagegrenzen dokumentiert werden.'],
    en:['The histology log follows in Clinical Reasoning.','Release this specimen or request an alternative?','Prioritise suitable non-decalcified alternative material. If no alternative exists, consider a limited attempt only if the specific test workflow is supported by local validation or verification.','DNA was extracted, but the submitted bone block was not released for routine NGS. Availability and suitability of alternative material are being checked; there is no NGS result.','For irreplaceable material, consider a limited rescue attempt only if the specific test workflow is supported by local validation or verification and its reporting limits are documented.'],
    ro:['Protocolul histologic urmează în secțiunea de raționament clinic.','Se acceptă materialul sau se solicită o alternativă?','Prioritizați materialul alternativ adecvat, nedecalcifiat. Fără alternativă, luați în considerare o analiză limitată numai dacă procedura respectivă este validată sau verificată local.','ADN-ul a fost extras, dar blocul osos nu a fost acceptat pentru NGS de rutină. Se verifică disponibilitatea și adecvarea materialului alternativ; nu există un rezultat NGS.','La materialul de neînlocuit, o analiză limitată poate fi luată în considerare numai dacă procedura este validată sau verificată local și dacă limitele raportării sunt documentate.'],
    el:['Το ιστολογικό πρωτόκολλο παρουσιάζεται στην ενότητα κλινικού συλλογισμού.','Έγκριση του υλικού ή αίτημα για εναλλακτικό δείγμα;','Δώστε προτεραιότητα σε κατάλληλο, μη απασβεστωμένο εναλλακτικό υλικό. Χωρίς εναλλακτική, εξετάστε περιορισμένη ανάλυση μόνο εφόσον η συγκεκριμένη διαδικασία είναι τοπικά επικυρωμένη ή επαληθευμένη.','Το DNA εκχυλίστηκε, αλλά το οστικό μπλοκ δεν εγκρίθηκε για NGS ρουτίνας. Η διαθεσιμότητα και καταλληλότητα εναλλακτικού υλικού ελέγχονται· δεν υπάρχει αποτέλεσμα NGS.','Για αναντικατάστατο υλικό, εξετάστε περιορισμένη ανάλυση μόνο με τοπικά επικυρωμένη ή επαληθευμένη διαδικασία και τεκμηριωμένα όρια αναφοράς.'],
    es:['El registro histológico se presenta en el apartado de razonamiento clínico.','¿Autorizar la muestra o solicitar material alternativo?','Priorizar material alternativo adecuado sin descalcificar. Si no existe una alternativa, considerar un análisis limitado solo cuando el procedimiento específico esté validado o verificado localmente.','Se extrajo ADN, pero no se autorizó el bloque óseo para NGS de rutina. Se están comprobando la disponibilidad y la idoneidad del material alternativo; no hay resultado de NGS.','Para material irreemplazable, solo se puede considerar un intento limitado si el procedimiento específico está validado o verificado localmente y se documentan sus límites de notificación.'],
    fr:['Le registre histologique sera présenté dans la section de raisonnement clinique.','Valider le matériel ou demander un autre prélèvement ?','Privilégier un matériel de remplacement adapté, non décalcifié. En l’absence d’alternative, n’envisager une analyse limitée que si la procédure est validée ou vérifiée localement.','L’ADN a été extrait, mais le bloc osseux n’a pas été accepté pour le NGS de routine. La disponibilité et l’adéquation du matériel de remplacement sont à vérifier ; aucun résultat NGS n’est disponible.','Pour un matériel irremplaçable, n’envisager une analyse limitée que si la procédure est validée ou vérifiée localement et ses limites de rendu sont documentées.'],
    ru:['Гистологический протокол представлен в разделе клинического анализа.','Допустить материал или запросить альтернативный образец?','Отдать предпочтение пригодному недекальцинированному материалу. При отсутствии альтернативы ограниченный анализ допустимо рассматривать только при локальной валидации или верификации процедуры.','ДНК выделена, но костный блок не допущен к рутинному NGS. Наличие и пригодность альтернативного материала проверяются; результата NGS нет.','Для незаменимого материала ограниченный анализ допустимо рассматривать лишь при локальной валидации или верификации процедуры и документировании ограничений заключения.'],
    tr:['Histoloji işlem kaydı Klinik Akıl Yürütme bölümünde gösterilir.','Materyal onaylansın mı, alternatif mi istensin?','Uygun, dekalsifiye edilmemiş alternatif materyale öncelik verin. Alternatif yoksa sınırlı bir denemeyi yalnızca ilgili süreç yerel olarak valide veya verifiye edilmişse değerlendirin.','DNA ekstrakte edildi ancak kemik blok rutin NGS için onaylanmadı. Alternatif materyalin varlığı ve uygunluğu değerlendiriliyor; NGS sonucu yok.','Yeri doldurulamayan materyalde sınırlı analiz ancak ilgili süreç yerel olarak valide veya verifiye edilmişse ve raporlama sınırları belgelenmişse değerlendirilebilir.'],
    ar:['يظهر سجل الأنسجة في قسم الاستدلال السريري.','هل تُعتمَد العينة أم يُطلب بديل؟','أعطِ الأولوية لبديل ملائم لم يخضع لإزالة التكلس. عند غياب البديل، لا يُنظر في تحليل محدود إلا إذا كان إجراء الفحص محددًا ومتحققًا من صلاحيته محليًا.','استُخلص الحمض النووي، لكن لم تُعتمد كتلة العظم للتسلسل الروتيني بتقنية NGS. يجري التحقق من توفر العينة البديلة وملاءمتها، ولا توجد نتيجة NGS.','للعينة التي لا يمكن تعويضها، لا يُنظر في تحليل محدود إلا بعد التحقق محليًا من صلاحية الإجراء وتوثيق حدود الإبلاغ.'],
    fa:['گزارش بافت‌شناسی در بخش استدلال بالینی ارائه می‌شود.','نمونه تأیید شود یا نمونه جایگزین درخواست شود؟','نمونه جایگزین مناسب و بدون کلسیم‌زدایی را در اولویت قرار دهید. اگر جایگزینی وجود ندارد، بررسی محدود فقط با روشی که اعتبار آن در آزمایشگاه احراز شده باشد قابل طرح است.','DNA استخراج شد، اما بلوک استخوان برای NGS روتین تأیید نشد. در دسترس بودن و مناسب بودن نمونه جایگزین در دست بررسی است؛ هیچ نتیجه NGS وجود ندارد.','برای نمونه غیرقابل جایگزین، بررسی محدود تنها زمانی قابل طرح است که اعتبار روش در آزمایشگاه احراز و محدودیت‌های گزارش مستند شده باشد.'],
    uk:['Гістологічний протокол буде показано в розділі клінічного міркування.','Допустити матеріал чи запросити альтернативний зразок?','Надайте перевагу придатному недекальцинованому альтернативному матеріалу. За відсутності альтернативи розглядайте обмежений аналіз лише за наявності локальної валідації або верифікації процедури.','ДНК виділено, але кістковий блок не допущено до рутинного NGS. Наявність і придатність альтернативного матеріалу перевіряють; результату NGS немає.','Для незамінного матеріалу обмежений аналіз можливий лише за локально валідованою або верифікованою процедурою та з документуванням меж висновку.']
  };
  const assets = {
  "01_anforderung": [
    "Anforderungsschein",
    "Referral form",
    1161,
    1642
  ],
  "02_he_vorbefund": [
    "Histologischer Vorbefund (HE)",
    "Histology (H&E)",
    1755,
    1287
  ],
  "03_extraktions_qc": [
    "DNA-Extraktions-QC",
    "DNA extraction QC",
    1755,
    1336
  ],
  "04_histologieprotokoll": [
    "Nachgereichtes Histologieprotokoll",
    "Supplementary histology log",
    1755,
    1332
  ],
  "05_validierungsabgleich": [
    "Abgleich mit dem lokalen NGS-Validierungsbereich",
    "Local NGS validation scope",
    1755,
    1313
  ],
  "06_materialanfrage_entwurf": [
    "Materialanfrage · Entwurf, nicht versendet",
    "Request for alternative tissue · draft, not sent",
    1755,
    1321
  ],
  "07_abschlussvermerk": [
    "Muster-Abschlussvermerk: Kein NGS-Variantenbefund",
    "Example disposition: No NGS variant report",
    1161,
    1642
  ]
};
  const w = () => words[locale()] || words.en;
  const isDe = () => locale() === 'de';

  const projection = window.MolPathPresentationA6;
  projection.register(ID, function (_case, deep, l) {
    if (!deep) return;
    const t = words[l] || words.en;
    const q = deep.reasoning_gate_upgrade?.find?.(q => q.id === 'twist');
    const option = q?.options?.find?.(o => o.id === 'alternative');
    if (option) option.label = t[2];
    const optimal = deep.result_packages?.find?.(pkg => pkg.id === 'optimal');
    if (optimal) optimal.result = t[3];
    // This detached display record makes explicit that documentation alone is not validation.
    if (deep.material_or_resource_constraints?.length === 3) deep.material_or_resource_constraints[2] = t[4];
  });
  projection.refresh(ID);

  const priorTwist = v17TwistBlock;
  v17TwistBlock = function () {
    if (active() && state.step === 'qc_event') {
      return '<div class="v18-twist-placeholder" data-lab4-hist-pending="1">'+esc(w()[0])+'</div>';
    }
    return priorTwist.apply(this, arguments);
  };
  function section(keys, heading, detail='') {
    const de = isDe();
    return '<aside class="labpre-a616-evidence lab4-a616-evidence" aria-label="'+esc(heading)+'"><h4>'+esc(heading)+'</h4>'
      +(detail ? '<p class="labpre-a616-resolution">'+esc(detail)+'</p>' : '')+
      '<div class="labpre-a616-grid">'+keys.map(key=>{
        const [deTitle,enTitle,width,height]=assets[key], title=de?deTitle:enTitle, src=DIR+key+'.webp';
        return '<figure><figcaption>'+esc(title)+'</figcaption><a href="'+src+'" aria-label="'+esc(title)+'" data-asset-title="'+esc(title)+'"><img width="'+width+'" height="'+height+'" decoding="async" lang="de" src="'+src+'" alt="'+esc(title)+'"></a></figure>';
      }).join('')+'</div></aside>';
  }
  const priorRender = renderContent;
  renderContent = function () {
    let html = priorRender.apply(this, arguments);
    if (!active() || typeof html !== 'string') return html;
    const step = state.step, de = isDe(), records = de?'Klinische Unterlagen':'Clinical documents';
    let extra = '';
    if (step === 'run_overview') extra = section(['01_anforderung','02_he_vorbefund'], records);
    else if (step === 'qc_event') extra = section(['03_extraktions_qc'], records);
    else if (step === 'reasoning') {
      const q3 = /<div class="gate-question"><h4>3\.[\s\S]*?<\/h4>/;
      const evidence = section(['04_histologieprotokoll','05_validierungsabgleich'],de?'Unterlagen zu Frage 3':'Evidence for question 3');
      return html.replace(q3, h=>h+evidence);
    } else if (step === 'decision') {
      return html.replace('<h3>Run freigeben oder sperren?</h3>','<h3>'+esc(w()[1])+'</h3>');
    } else if (step === 'capa') extra = section(['06_materialanfrage_entwurf'], records);
    else if (step === 'audit' && state.finalized && state.lab.finalized && state.lab.decision === 'reconstruct_alternative') {
      extra = section(['07_abschlussvermerk'],de?'Muster für den gewählten Pfad':'Example for the selected route',w()[3]);
    }
    if (!extra) return html;
    const end = html.lastIndexOf('</section>');
    return end<0 ? html+extra : html.slice(0,end)+extra+html.slice(end);
  };
})();
