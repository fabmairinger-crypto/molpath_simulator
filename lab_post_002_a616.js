/* A6.16 dot11 — LAB_POST_002 only. Presentation overlay, replaceable documents, native zoom. */
(function () {
  'use strict';
  const ID = 'LAB_POST_002_v1_3', DIR = 'assets/lab_post_002/';
  const active = () => typeof activeCase !== 'undefined' && activeCase?.id === ID;
  const locale = () => {
    const l = document.body?.getAttribute('data-molpath-lang') || localStorage.getItem('molpath_lang') || 'de';
    return typeof window.MolPathLanguageRegistry?.normalize === 'function' ? window.MolPathLanguageRegistry.normalize(l) : l;
  };
  // Decision heading, targeted variant in the audit, source evidence requirement, Q2 explanation, and disposition.
  const text = {
    de:['Wie klären wir die historische Annotation und ihre Befundrelevanz?','Audit-Stichprobe: Für die seltene ERBB2-Variante ist der bei der damaligen Freigabe verwendete ClinVar-/COSMIC-Stand nicht belegt.','Eindeutigen Release, Snapshot oder Build fallbezogen erfassen; bei nicht versionierbarer Quelle zusätzlich zum Abfragezeitpunkt die genaue Abfrage und, sofern zulässig, die tatsächlich verwendete Antwort bzw. das Exportartefakt sichern.','Ein Abfragezeitpunkt allein belegt den damaligen Inhalt nicht. Eine archivierte Antwort kann die fallspezifische Evidenz belegen, ohne einen vollständigen Quellen-Snapshot nachzuweisen.','Der archivierte Export belegt die damalige Evidenznotiz zum unveränderten ERBB2-Call, nicht den exakten vollständigen ClinVar-/COSMIC-Snapshot. Die zusätzliche heutige Evidenz wird separat auf Befundrelevanz geprüft. Keine neue Klassifizierung, Befundkorrektur oder Mitteilung ist dokumentiert.'],
    en:['How should we resolve the historical annotation and its relevance to the report?','Audit sample: the ClinVar/COSMIC state used at release is not established for the rare ERBB2 variant.','Record a case-linked release, snapshot or build ID; for a source without versioning, retain the exact query and retrieval time plus the actual response or export if permitted.','A retrieval timestamp alone does not establish historical content. A retained response can support case-specific evidence without establishing the complete source snapshot.','The archived export establishes the historical evidence note for the unchanged ERBB2 call, not the exact complete ClinVar/COSMIC snapshot. New evidence is assessed separately for its relevance to the report. No reclassification, correction or communication is documented.'],
    ro:['Cum clarificăm adnotarea istorică și relevanța sa pentru raport?','În audit, starea ClinVar/COSMIC la eliberare nu este demonstrată pentru varianta rară ERBB2.','Înregistrați versiunea, instantaneul sau build-ul la nivel de caz. Pentru surse fără versiune rețineți momentul, interogarea exactă și răspunsul sau exportul efectiv, dacă este permis.','Momentul interogării nu demonstrează singur conținutul istoric. Răspunsul arhivat poate documenta dovezile cazului, dar nu întregul instantaneu.','Exportul arhivat documentează nota istorică de dovezi pentru varianta ERBB2 neschimbată, nu instantaneul ClinVar/COSMIC complet. Relevanța dovezilor noi se evaluează separat. Nu este documentată o reclasificare, corecție sau comunicare.'],
    el:['Πώς διευκρινίζουμε τον ιστορικό σχολιασμό και τη σημασία του για την έκθεση;','Στον έλεγχο δεν τεκμηριώνεται ποια κατάσταση ClinVar/COSMIC χρησιμοποιήθηκε για τη σπάνια παραλλαγή ERBB2.','Καταγράψτε ανά περιστατικό την έκδοση ή το στιγμιότυπο. Χωρίς έκδοση, διατηρήστε τον χρόνο, το ακριβές ερώτημα και, όπου επιτρέπεται, την πραγματική απάντηση ή εξαγωγή.','Η χρονοσήμανση μόνη της δεν αποδεικνύει το ιστορικό περιεχόμενο. Μια αρχειοθετημένη απάντηση μπορεί να τεκμηριώσει τα στοιχεία του περιστατικού, όχι ολόκληρη την πηγή.','Η αρχειοθετημένη εξαγωγή αποδεικνύει την ιστορική σημείωση για την αμετάβλητη παραλλαγή ERBB2, όχι το πλήρες στιγμιότυπο ClinVar/COSMIC. Η κλινική σημασία των νέων δεδομένων αξιολογείται χωριστά. Δεν έχει τεκμηριωθεί επαναταξινόμηση, διόρθωση ή επικοινωνία.'],
    es:['¿Cómo aclaramos la anotación histórica y su relevancia para el informe?','La auditoría no demuestra qué estado de ClinVar/COSMIC se utilizó para la variante rara de ERBB2 al autorizar el informe.','Registrar la versión o instantánea vinculada al caso. Sin versiones, conservar el momento, la consulta exacta y, si está permitido, la respuesta o exportación utilizada.','La fecha por sí sola no acredita el contenido histórico. Una respuesta archivada puede documentar la evidencia del caso sin demostrar toda la instantánea.','La exportación archivada acredita la nota histórica de evidencia para la variante ERBB2 no modificada, no la instantánea completa de ClinVar/COSMIC. Se evalúa por separado la relevancia de la evidencia nueva. No consta reclasificación, corrección ni comunicación.'],
    fr:['Comment clarifier l’annotation historique et sa pertinence pour le compte rendu ?','L’audit ne permet pas de confirmer l’état de ClinVar/COSMIC utilisé lors du rendu pour le variant rare d’ERBB2.','Associer une version ou un instantané au cas. Sans version, conserver l’horodatage, la requête exacte et, si permis, la réponse ou l’export utilisé.','L’horodatage seul ne prouve pas le contenu historique. La réponse archivée peut établir les éléments du cas sans établir l’instantané complet de la source.','L’export archivé établit la note historique de preuve pour le variant ERBB2 inchangé, pas l’instantané ClinVar/COSMIC exact et complet. La pertinence de la nouvelle preuve est évaluée séparément. Aucune reclassification, correction ou communication n’est documentée.'],
    ru:['Как уточнить историческую аннотацию и её значение для заключения?','Аудит не подтвердил, какое состояние ClinVar/COSMIC использовалось при выдаче результата для редкого варианта ERBB2.','Свяжите версию или снимок источника со случаем. Для источника без версий храните время запроса, точный запрос и, если разрешено, использованный ответ или экспорт.','Одна отметка времени не доказывает историческое содержимое. Архивный ответ подтверждает данные по случаю, но не полный снимок источника.','Экспорт подтверждает историческую запись для неизменённого варианта ERBB2, а не точный полный снимок ClinVar/COSMIC. Значение новых данных оценивают отдельно. Переклассификация, исправление или сообщение не документированы.'],
    tr:['Eski anotasyon ve raporla ilişkisi nasıl açıklığa kavuşturulur?','Denetimde nadir ERBB2 varyantı için rapor tarihinde kullanılan ClinVar/COSMIC durumu doğrulanamamıştır.','Sürüm veya anlık görüntüyü olguya bağlayın. Sürümsüz kaynaklarda zamanı, tam sorguyu ve izin veriliyorsa kullanılan yanıt veya dışa aktarımı saklayın.','Sorgu zamanı tek başına geçmiş içeriği kanıtlamaz. Arşiv yanıtı olguya ait kanıtı gösterebilir ancak tüm kaynağın anlık görüntüsünü kanıtlamaz.','Arşiv çıktısı değişmeyen ERBB2 çağrısının eski kanıt notunu gösterir; tam ClinVar/COSMIC görüntüsünü göstermez. Yeni kanıtın raporla ilişkisi ayrı değerlendirilir. Yeniden sınıflandırma, düzeltme veya bildirim belgelenmemiştir.'],
    ar:['كيف نوضح التعليق التاريخي وأهميته للتقرير؟','لا يثبت التدقيق حالة ClinVar/COSMIC المستخدمة عند اعتماد تقرير المتغير النادر ERBB2.','اربط الإصدار أو اللقطة بالحالة. وعند غياب الإصدار احفظ وقت الاستعلام والاستعلام الدقيق والرد أو التصدير المستخدم إذا كان ذلك مسموحًا.','لا يثبت الوقت وحده المحتوى التاريخي. قد يدعم الرد المؤرشف أدلة الحالة دون إثبات لقطة المصدر الكاملة.','يثبت التصدير المؤرشف ملاحظة الأدلة التاريخية للمتغير ERBB2 غير المتغير، وليس لقطة ClinVar/COSMIC الكاملة. تُراجع أهمية الأدلة الجديدة بصورة مستقلة. لا توجد إعادة تصنيف أو تصحيح أو مراسلة موثقة.'],
    fa:['چگونه حاشیه‌نویسی تاریخی و اهمیت آن برای گزارش روشن شود؟','ممیزی مشخص نکرده کدام وضعیت ClinVar/COSMIC هنگام تأیید گزارش واریانت نادر ERBB2 به کار رفته است.','نسخه یا تصویر ثابت منبع را به پرونده پیوند دهید. برای منبع بدون نسخه، زمان، پرس‌وجوی دقیق و در صورت مجاز بودن پاسخ یا خروجی مورد استفاده را نگه دارید.','زمان به تنهایی محتوای تاریخی را اثبات نمی‌کند. پاسخ بایگانی‌شده می‌تواند شواهد پرونده را نشان دهد، نه وضعیت کامل منبع.','خروجی بایگانی‌شده یادداشت تاریخی شواهد برای واریانت بدون تغییر ERBB2 را تأیید می‌کند، نه تصویر کامل ClinVar/COSMIC. اهمیت شواهد تازه جداگانه بررسی می‌شود. طبقه‌بندی مجدد، اصلاح یا اطلاع‌رسانی مستند نشده است.'],
    uk:['Як уточнити історичну анотацію та її значення для висновку?','Аудит не підтвердив стан ClinVar/COSMIC, використаний під час видачі висновку щодо рідкісного варіанта ERBB2.','Фіксуйте версію або знімок джерела в конкретному випадку. Для джерел без версій зберігайте час і точний запит та, якщо дозволено, фактичну відповідь або експорт.','Сам час запиту не підтверджує історичний вміст. Архівна відповідь може підтвердити дані конкретного випадку, але не повний знімок джерела.','Архівний експорт підтверджує історичну нотатку про незмінений варіант ERBB2, а не точний повний знімок ClinVar/COSMIC. Значення нових доказів оцінюють окремо. Перекласифікація, виправлення чи повідомлення не задокументовані.']
  };
  const assets = {
  "01_archivbefund": [
    "Archivierter LIS-Befundauszug",
    "Archived LIS report extract",
    1161,
    1642
  ],
  "02_audit_stichprobe": [
    "Audit-Arbeitsblatt · zwölf Befunde",
    "Audit worksheet · twelve reports",
    2184,
    1346
  ],
  "03_metadatenschema": [
    "Schema-Auszug · Metadaten je Fall",
    "Case provenance schema excerpt",
    1161,
    1642
  ],
  "04_json_diff": [
    "JSON-Vergleich · historisch und heute",
    "JSON comparison · historical and current",
    2184,
    1346
  ],
  "05_log_und_exportnachweis": [
    "Log- und Exportnachweis",
    "Log and export evidence",
    2184,
    1346
  ],
  "06_change_control": [
    "Change-Control-Ticket · Entwurf",
    "Change-control ticket · draft",
    1161,
    1642
  ],
  "07_audit_abschluss": [
    "Audit-Abschlussvermerk · Muster",
    "Example audit close-out note",
    1161,
    1642
  ]
};
  const isDe = () => locale() === 'de';
  const w = () => text[locale()] || text.en;
  const projection = window.MolPathPresentationA6;
  projection.register(ID, function (projectedCase, deep, l) {
    const copy = text[l] || text.en, de = l === 'de';
    if (projectedCase?.qc_event) projectedCase.qc_event.Ereignis = copy[1];
    if (projectedCase) projectedCase.optimal_summary = copy[4]+' '+copy[2];
    const meta = projectedCase?.capa_components?.find?.(c=>c.id === 'mandatory_metadata');
    if (meta) meta.label = (de?'Pipeline, Referenzgenom und Annotationengine fallbezogen erfassen. ':'Record pipeline, reference assembly and annotation engine for the case. ')+copy[2];
    if (!deep) return;
    const q2 = deep.reasoning_gate_upgrade?.find?.(q => q.id === 'version_semantics');
    if (q2) {
      const best=q2.options?.find?.(o => o.id === 'snapshot_or_date');
      if (best) best.label=copy[2];
      q2.rationale=copy[3];
    }
    const optimal = deep.result_packages?.find?.(pkg => pkg.id === 'optimal');
    if (optimal) optimal.result = copy[4];
    if (deep.instructor_notes) deep.instructor_notes.model_answer = copy[4]+' '+copy[2];
  });
  projection.refresh(ID);
  const twist = v17TwistBlock;
  v17TwistBlock = function () {
    if (active() && state.step === 'qc_event') return '<div class="v18-twist-placeholder" data-labpost2-pending="1">'+esc(w()[1])+'</div>';
    return twist.apply(this, arguments);
  };
  function section(keys, heading) {
    return '<aside class="labpre-a616-evidence labpost2-a616-evidence" aria-label="'+esc(heading)+'"><h4>'+esc(heading)+'</h4>'
      +'<div class="labpre-a616-grid">'+keys.map(key=>{
        const [de,en,width,height]=assets[key], title=isDe()?de:en, src=DIR+key+'.webp';
        return '<figure><figcaption>'+esc(title)+'</figcaption><a href="'+src+'" aria-label="'+esc(title)+'" data-asset-title="'+esc(title)+'"><img width="'+width+'" height="'+height+'" decoding="async" lang="de" src="'+src+'" alt="'+esc(title)+'"></a></figure>';
      }).join('')+'</div></aside>';
  }
  const priorRender = renderContent;
  renderContent = function () {
    const html = priorRender.apply(this, arguments);
    if (!active() || typeof html !== 'string') return html;
    const step = state.step, de = isDe(), records = de?'Unterlagen zum Audit':'Audit records';
    let extra = '';
    if (step === 'run_overview') extra = section(['01_archivbefund'],records);
    else if (step === 'qc_event') extra = section(['02_audit_stichprobe'],records);
    else if (step === 'reasoning') {
      return html
        .replace(/<div class="gate-question"><h4>2\.[\s\S]*?<\/h4>/,h=>h+section(['03_metadatenschema'],de?'Unterlage zu Frage 2':'Evidence for question 2'))
        .replace(/<div class="gate-question"><h4>4\.[\s\S]*?<\/h4>/,h=>h+section(['04_json_diff'],de?'Unterlage zu Frage 4':'Evidence for question 4'));
    } else if (step === 'decision') {
      return html.replace('<h3>Run freigeben oder sperren?</h3>','<h3>'+esc(w()[0])+'</h3>');
    } else if (step === 'root_cause') extra = section(['05_log_und_exportnachweis'],records);
    else if (step === 'capa') extra = section(['06_change_control'],records);
    else if (step === 'audit' && state.finalized && state.lab.finalized && state.lab.decision === 'reconstruct_and_fix') {
      extra = section(['07_audit_abschluss'],de?'Muster für den gewählten Pfad':'Example for the selected route');
    }
    if (!extra) return html;
    const end = html.lastIndexOf('</section>');
    return end<0 ? html+extra : html.slice(0,end)+extra+html.slice(end);
  };
})();
