/* A6.16 dot07 — LAB_PRE_005 only. Uses native asset zoom and the dot04 full-width document layout. */
(function () {
  'use strict';
  const ID = 'LAB_PRE_005_v1_3', DIR = 'assets/lab_pre_005/';
  const active = () => typeof activeCase !== 'undefined' && activeCase?.id === ID;
  const locale = () => {
    const l = document.body?.getAttribute('data-molpath-lang') || localStorage.getItem('molpath_lang') || 'de';
    return typeof window.MolPathLanguageRegistry?.normalize === 'function' ? window.MolPathLanguageRegistry.normalize(l) : l;
  };
  // Heading, partial option, partial feedback, recommended disposition, turn in Q3, and QC placeholder.
  const words = {
    de:['Forschungsschnitte freigeben oder zurückstellen?','Der Forschung eine geringere Schnittzahl oder alternatives Material unverbindlich in Aussicht stellen. Die Reserve ist noch nicht geprüft; es wird noch nichts freigegeben.','Eine sinnvolle Vorabstimmung, aber noch keine vollständige Materialentscheidung. Klinischen Bedarf und Reserve pathologisch bewerten und dokumentieren, bevor etwas freigegeben wird.','Klinische Reserve geschützt. Eine Forschungsabgabe kommt erst bei dokumentiertem Überschuss infrage; Entnahme oder Übergabe sind nicht dokumentiert.','Die Studienkoordination drängt auf den Versand am selben Tag und bietet an, bei einer später erforderlichen Rebiopsie die Kosten zu übernehmen.','Die Rückmeldung der Studienkoordination folgt bei Frage 3.'],
    en:['Release the research sections or defer?','Tentatively discuss fewer sections or alternative material with the research team. The diagnostic reserve has not yet been assessed, and no material is released.','A useful preliminary discussion, but not a complete disposition. Pathology must assess and document clinical needs and the reserve before any release.','The clinical reserve is protected. Release for research is possible only once surplus tissue is documented; no sectioning or handover for research is documented.','The study coordinator pushes for same-day dispatch and offers to cover the costs of a later biopsy if one becomes necessary.','The study coordinator’s reply is shown with question 3.'],
    ro:['Se aprobă secțiunile pentru cercetare sau se amână?','Discutați provizoriu despre mai puține secțiuni sau un material alternativ. Rezerva diagnostică nu a fost încă evaluată și nimic nu a fost eliberat.','Discuție preliminară utilă, dar nu o decizie completă. Patologia trebuie să evalueze și să documenteze necesarul clinic și rezerva înainte de eliberare.','Rezerva clinică este protejată. Materialul se poate elibera pentru cercetare doar după documentarea surplusului; nu este consemnată nicio secționare sau predare pentru cercetare.','Coordonatorul studiului solicită expedierea în aceeași zi și se oferă să acopere costurile unei biopsii ulterioare, dacă va fi necesară.','Răspunsul coordonatorului studiului apare la întrebarea 3.'],
    el:['Έγκριση των τομών για έρευνα ή αναβολή;','Συζητήστε προσωρινά για λιγότερες τομές ή εναλλακτικό υλικό. Το διαγνωστικό απόθεμα δεν έχει αξιολογηθεί και δεν εγκρίνεται παράδοση.','Χρήσιμη προκαταρκτική συζήτηση, αλλά όχι πλήρης απόφαση. Πριν από την έγκριση, η παθολογοανατομική υπηρεσία αξιολογεί και τεκμηριώνει τις κλινικές ανάγκες και το απόθεμα.','Το κλινικό απόθεμα προστατεύεται. Διάθεση για έρευνα μόνο με τεκμηριωμένο πλεόνασμα· δεν έχει καταγραφεί κοπή ή παράδοση για έρευνα.','Η ομάδα του έργου ζητά αποστολή την ίδια μέρα και προσφέρεται να καλύψει το κόστος μελλοντικής επαναληπτικής βιοψίας, αν χρειαστεί.','Η απάντηση της ομάδας του έργου εμφανίζεται στην ερώτηση 3.'],
    es:['¿Autorizar los cortes para investigación o aplazar la entrega?','Plantear provisionalmente menos cortes o material alternativo al equipo investigador. La reserva diagnóstica aún no se ha evaluado y no se autoriza ninguna entrega.','Intercambio preliminar útil, pero no una decisión completa. Anatomía patológica debe evaluar y documentar las necesidades clínicas y la reserva antes de autorizar la entrega.','La reserva clínica queda protegida. Solo se puede ceder material para investigación si se documenta un excedente; no consta ningún corte ni entrega para investigación.','La coordinación del estudio pide el envío ese mismo día y se ofrece a cubrir una eventual biopsia posterior.','La respuesta de la coordinación del estudio se muestra en la pregunta 3.'],
    fr:['Autoriser les coupes pour la recherche ou différer ?','Évoquer sans engagement moins de coupes ou un autre matériel avec l’équipe de recherche. La réserve diagnostique n’a pas encore été évaluée et aucune mise à disposition n’est autorisée.','Un échange préliminaire utile, mais pas une décision complète. Le service d’anatomopathologie doit évaluer et documenter le besoin clinique et la réserve avant toute mise à disposition.','La réserve clinique est protégée. La mise à disposition pour la recherche exige un surplus documenté ; aucune coupe ni remise à la recherche n’est documentée.','La coordination de l’étude demande un envoi le jour même et propose de financer une nouvelle biopsie si elle devient nécessaire.','La réponse de la coordination de l’étude apparaît à la question 3.'],
    ru:['Разрешить выдачу срезов для исследования или отложить?','Предварительно обсудить меньшее число срезов или альтернативный материал. Диагностический резерв ещё не оценён, выдача не разрешена.','Предварительное обсуждение полезно, но не заменяет решение. До выдачи патологоанатом оценивает и документирует клинические потребности и резерв.','Клинический резерв защищён. Передача для исследования возможна лишь при документированном избытке; изготовление срезов или выдача для исследования не документированы.','Координатор просит отправить материал в тот же день и предлагает оплатить повторную биопсию, если она понадобится.','Ответ координатора показан в вопросе 3.'],
    tr:['Araştırma kesitleri onaylansın mı, ertelensin mi?','Araştırma ekibiyle daha az kesit veya alternatif materyal seçeneğini taahhüt vermeden görüşün. Tanısal rezerv henüz değerlendirilmedi; materyal teslimi onaylanmadı.','Yararlı bir ön görüşme, ancak nihai karar değil. Materyal verilmeden önce klinik ihtiyaç ve rezerv patoloji tarafından değerlendirilip belgelenmelidir.','Klinik rezerv korunur. Araştırma için teslimat ancak fazla materyal belgelendiğinde mümkündür; araştırma için kesit alındığı veya teslimat yapıldığı belgelenmemiştir.','Çalışma koordinatörü aynı gün gönderim istiyor ve gerekirse sonraki biyopsinin masraflarını karşılamayı teklif ediyor.','Çalışma koordinatörünün yanıtı 3. soruda gösterilir.'],
    ar:['هل تُعتمَد المقاطع للبحث أم يُؤجَّل تسليمها؟','ناقش مبدئيًا عددًا أقل من المقاطع أو مادة بديلة مع فريق البحث. لم يُقيَّم الاحتياطي التشخيصي بعد ولم يُعتمَد تسليم أي مادة.','تنسيق أولي مفيد، لكنه ليس قرارًا نهائيًا. يجب تقييم الاحتياج السريري والاحتياطي وتوثيقهما قبل التسليم.','الاحتياطي السريري محفوظ. لا تُسلَّم مادة للبحث إلا عند توثيق فائض؛ لا يوجد توثيق لقطع أو تسليم عينات للبحث.','يطلب منسق الدراسة الإرسال في اليوم نفسه ويعرض تغطية تكاليف خزعة أخرى إذا لزم الأمر لاحقًا.','يظهر رد منسق الدراسة في السؤال الثالث.'],
    fa:['برش‌های پژوهشی تأیید شوند یا تحویل به تعویق بیفتد؟','بدون تعهد، تعداد کمتر برش یا نمونه جایگزین را با تیم پژوهش مطرح کنید. ذخیره تشخیصی هنوز ارزیابی نشده و تحویل هیچ ماده‌ای تأیید نشده است.','هماهنگی اولیه مفید است اما تصمیم نهایی نیست. نیاز بالینی و ذخیره باید پیش از تحویل ارزیابی و مستند شوند.','ذخیره بالینی حفظ می‌شود. تحویل برای پژوهش فقط پس از مستندسازی مازاد ممکن است؛ تهیه برش یا تحویل برای پژوهش مستند نشده است.','هماهنگ‌کننده مطالعه خواستار ارسال در همان روز است و پیشنهاد می‌کند هزینه نمونه‌برداری بعدی را در صورت نیاز بپردازد.','پاسخ هماهنگ‌کننده مطالعه در پرسش سوم نمایش داده می‌شود.'],
    uk:['Дозволити видачу зрізів для дослідження чи відкласти?','Попередньо обговорити меншу кількість зрізів або альтернативний матеріал. Діагностичний резерв ще не оцінено, видачу матеріалу не дозволено.','Корисне попереднє узгодження, але не остаточне рішення. Клінічні потреби та резерв потрібно оцінити й задокументувати до видачі.','Клінічний резерв захищено. Видача для дослідження можлива лише після документування надлишку; підготовку зрізів чи передачу для дослідження не задокументовано.','Координатор дослідження просить надіслати матеріал того самого дня і пропонує оплатити повторну біопсію, якщо вона знадобиться.','Відповідь координатора наведено в запитанні 3.']
  };
  const assets = {
  "01_forschungsanforderung": [
    "Forschungsanforderung",
    "Research material request",
    1161,
    1642
  ],
  "02_he_vorbefund": [
    "HE-Vorbefund · Lungenbiopsie",
    "H&E overview · lung biopsy",
    1872,
    1323
  ],
  "03_lis_arbeitsliste": [
    "LIS-Arbeitsliste · offene Routinediagnostik",
    "LIS worklist · routine testing open",
    1872,
    1280
  ],
  "04_studiennachricht": [
    "Nachricht der Studienkoordination",
    "Message from the study coordinator",
    1872,
    1262
  ],
  "05_blockinventar": [
    "Blockinventar und Schnittprotokoll",
    "Block inventory and sectioning record",
    1872,
    1287
  ],
  "06_qm_vermerk": [
    "QM-Vermerk · Entwurf",
    "Quality management note · draft",
    1872,
    1315
  ],
  "07_lis_freigabevermerk": [
    "LIS-Muster: keine Forschungsabgabe freigegeben",
    "Example LIS entry: research release not approved",
    1161,
    1642
  ]
};
  const w = () => words[locale()] || words.en;
  const isDe = () => locale() === 'de';

  const projection = window.MolPathPresentationA6;
  projection.register(ID, function (projectedCase, deep, l) {
    // Translation/presentation overlay only. Canonical decisions, options, feedback rules and scores are unmodified.
    const copy = words[l] || words.en;
    const partial = projectedCase?.decision_options?.find?.(opt => opt.id === 'reduced_release');
    if (partial) { partial.label = copy[1]; partial.feedback = copy[2]; }
    const optimal = deep?.result_packages?.find?.(pkg => pkg.id === 'optimal');
    if (optimal) optimal.result = copy[3];
    if (deep?.twist) deep.twist.content = copy[4];
  });
  projection.refresh(ID);

  const priorTwist = v17TwistBlock;
  v17TwistBlock = function () {
    if (active() && state.step === 'qc_event') {
      return '<div class="v18-twist-placeholder" data-lab5-reply-pending="1">'+esc(w()[5])+'</div>';
    }
    return priorTwist.apply(this, arguments);
  };
  function section(keys, heading) {
    return '<aside class="labpre-a616-evidence lab5-a616-evidence" aria-label="'+esc(heading)+'"><h4>'+esc(heading)+'</h4>'
      +'<div class="labpre-a616-grid">'+keys.map(key=>{
        const [deTitle,enTitle,width,height]=assets[key], title=isDe()?deTitle:enTitle, src=DIR+key+'.webp';
        return '<figure><figcaption>'+esc(title)+'</figcaption><a href="'+src+'" aria-label="'+esc(title)+'" data-asset-title="'+esc(title)+'"><img width="'+width+'" height="'+height+'" decoding="async" lang="de" src="'+src+'" alt="'+esc(title)+'"></a></figure>';
      }).join('')+'</div></aside>';
  }
  const priorRender = renderContent;
  renderContent = function () {
    const html = priorRender.apply(this, arguments);
    if (!active() || typeof html !== 'string') return html;
    const step = state.step, de = isDe(), records = de?'Unterlagen zum Material':'Material records';
    let extra = '';
    if (step === 'run_overview') extra = section(['01_forschungsanforderung'],records);
    else if (step === 'qc_event') extra = section(['02_he_vorbefund','03_lis_arbeitsliste'],records);
    else if (step === 'reasoning') {
      const q3 = /<div class="gate-question"><h4>3\.[\s\S]*?<\/h4>/;
      const evidence = section(['04_studiennachricht'],de?'Unterlage zu Frage 3':'Evidence for question 3');
      return html.replace(q3, h=>h+evidence);
    } else if (step === 'decision') {
      return html.replace('<h3>Run freigeben oder sperren?</h3>','<h3>'+esc(w()[0])+'</h3>');
    } else if (step === 'root_cause') extra = section(['05_blockinventar'],records);
    else if (step === 'capa') extra = section(['06_qm_vermerk'],records);
    else if (step === 'audit' && state.finalized && state.lab.finalized && state.lab.decision === 'clinical_reserve') {
      extra = section(['07_lis_freigabevermerk'],de?'Muster für den gewählten Pfad':'Example for the selected route');
    }
    if (!extra) return html;
    const end = html.lastIndexOf('</section>');
    return end<0 ? html+extra : html.slice(0,end)+extra+html.slice(end);
  };
})();
