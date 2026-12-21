/* A6.16 dot05 — LAB_PRE_003 only. Reuses the dot04 evidence layout and the native image dialog. */
(function () {
  'use strict';
  const ID = 'LAB_PRE_003_v1_3', DIR = 'assets/lab_pre_003/';
  const active = () => typeof activeCase !== 'undefined' && activeCase?.id === ID;
  const locale = () => {
    const l = document.body?.getAttribute('data-molpath-lang') || localStorage.getItem('molpath_lang') || 'de';
    return typeof window.MolPathLanguageRegistry?.normalize === 'function' ? window.MolPathLanguageRegistry.normalize(l) : l;
  };
  // Revised display copy only: same option ID and scoring remain in the canonical records.
  // [risk option, interim note, decision heading, final explanation]
  const words = {
    de:['Zusätzliche leukozytäre DNA kann den relativen Tumor-DNA-Anteil senken und den Variantennachweis erschweren.','Die Gefäßprüfung folgt im Clinical Reasoning.','Probe akzeptieren oder neu abnehmen?','Standard-EDTA war bei Eingang seit 18 h 50 min unsepariert und lag außerhalb des lokal validierten Zeitfensters. Eine korrekt gehandhabte Neuentnahme behebt diesen Präanalytikfehler, garantiert aber keinen aussagekräftigen negativen ctDNA-Befund.'],
    en:['Additional leukocyte DNA may lower the relative tumour-DNA fraction and make variants harder to detect.','Tube verification follows in Clinical Reasoning.','Accept the specimen or recollect?','At receipt, standard EDTA blood had remained unseparated for 18 h 50 min, outside the locally validated window. Proper recollection corrects this preanalytical problem but does not guarantee an informative negative ctDNA result.'],
    ro:['ADN-ul leucocitar suplimentar poate reduce fracția relativă de ADN tumoral și poate îngreuna detectarea variantelor.','Tipul tubului se verifică în secțiunea Clinical Reasoning.','Acceptarea probei sau o nouă recoltare?','La recepție, sângele în EDTA standard nu fusese separat timp de 18 h 50 min, depășind intervalul validat local. O recoltare corectă remediază problema preanalitică, dar nu garantează un rezultat ctDNA negativ informativ.'],
    el:['Το πρόσθετο DNA από λευκοκύτταρα μπορεί να μειώσει το σχετικό κλάσμα του DNA του όγκου και να δυσχεράνει την ανίχνευση παραλλαγών.','Ο τύπος του σωληναρίου ελέγχεται στην ενότητα Clinical Reasoning.','Αποδοχή του δείγματος ή νέα αιμοληψία;','Κατά την παραλαβή, το αίμα σε τυπικό EDTA παρέμενε χωρίς διαχωρισμό για 18 ώρες και 50 λεπτά, εκτός του τοπικά επικυρωμένου χρονικού ορίου. Η σωστή νέα αιμοληψία διορθώνει το προαναλυτικό πρόβλημα, αλλά δεν εγγυάται πληροφοριακά χρήσιμο αρνητικό αποτέλεσμα ctDNA.'],
    es:['El ADN leucocitario adicional puede reducir la fracción relativa de ADN tumoral y dificultar la detección de variantes.','La verificación del tubo se realiza en Clinical Reasoning.','¿Aceptar la muestra o repetir la extracción?','Al recibirse, la sangre en EDTA estándar llevaba 18 h y 50 min sin separar, fuera del intervalo validado localmente. Una nueva extracción correctamente gestionada corrige ese problema preanalítico, pero no garantiza un resultado negativo de ctDNA informativo.'],
    fr:['Un apport d’ADN leucocytaire peut réduire la fraction relative d’ADN tumoral et rendre la détection des variants plus difficile.','Le tube est vérifié dans la section Clinical Reasoning.','Accepter le prélèvement ou en demander un nouveau ?','À la réception, le sang en EDTA standard était resté non séparé pendant 18 h 50 min, au-delà de la fenêtre validée localement. Un nouveau prélèvement correctement traité corrige ce problème préanalytique, mais ne garantit pas un résultat négatif informatif pour l’ADN tumoral circulant.'],
    ru:['Дополнительная ДНК лейкоцитов может снизить относительную долю опухолевой ДНК и затруднить выявление вариантов.','Тип пробирки проверяется в разделе Clinical Reasoning.','Принять образец или повторить взятие крови?','К моменту поступления плазму из пробирки со стандартным ЭДТА не отделяли 18 ч 50 мин, что превысило локально валидированный интервал. Правильное повторное взятие устраняет эту преаналитическую проблему, но не гарантирует информативный отрицательный результат по цоДНК.'],
    tr:['Ek lökosit DNA’sı, göreli tümör DNA’sı oranını düşürebilir ve varyantların saptanmasını zorlaştırabilir.','Tüp doğrulaması Clinical Reasoning bölümünde yapılır.','Örnek kabul edilsin mi yoksa yeniden mi alınsın?','Standart EDTA örneğine ait kan, laboratuvara ulaştığında 18 saat 50 dakikadır ayrılmamıştı ve yerel olarak valide edilen süre aşılmıştı. Uygun şekilde yeniden örnek alınması bu preanalitik sorunu giderir, ancak bilgilendirici bir negatif ctDNA sonucunu garanti etmez.'],
    ar:['قد يقلّل الحمض النووي الإضافي من الكريات البيضاء من النسبة النسبية للحمض النووي الورمي ويجعل كشف المتغيرات أصعب.','يُتحقق من نوع الأنبوب في قسم Clinical Reasoning.','هل تُقبل العينة أم يُعاد سحبها؟','عند الاستلام، بقي الدم في أنبوب EDTA عادي بلا فصل لمدة 18 ساعة و50 دقيقة، خارج النافذة المعتمدة محليًا. يعالج السحب الجديد وفق الإجراء الصحيح هذه المشكلة السابقة للتحليل، لكنه لا يضمن نتيجة سلبية مفيدة للحمض النووي الورمي المتداول.'],
    fa:['DNA اضافی لکوسیت‌ها می‌تواند سهم نسبی DNA توموری را کاهش دهد و تشخیص واریانت را دشوار کند.','نوع لوله در بخش Clinical Reasoning بررسی می‌شود.','نمونه پذیرفته شود یا خون‌گیری تکرار شود؟','هنگام دریافت، خون در لوله EDTA معمولی به مدت ۱۸ ساعت و ۵۰ دقیقه جدا نشده بود و از بازه اعتبارسنجی محلی گذشته بود. نمونه‌گیری مجدد صحیح این مشکل پیش‌تحلیلی را برطرف می‌کند، اما نتیجه منفیِ اطلاع‌رسان برای ctDNA را تضمین نمی‌کند.'],
    uk:['Додаткова ДНК лейкоцитів може зменшити відносну частку пухлинної ДНК і ускладнити виявлення варіантів.','Тип пробірки перевіряється в розділі Clinical Reasoning.','Прийняти зразок чи повторно взяти кров?','На момент надходження плазму з крові у пробірці зі стандартним EDTA не відокремлювали 18 год 50 хв, що перевищило локально валідоване вікно. Належний повторний забір усуває цю преаналітичну проблему, але не гарантує інформативного негативного результату ctDNA.']
  };
  const assets = {
    '01_auftrag':['Anforderungsschein','Referral form',1131,1600],
    '02_probeneingang':['LIMS-Probeneingang','LIMS specimen accession',1710,1311],
    '03_transportprotokoll':['Transportprotokoll','Transport log',1710,1296],
    '04_gefaesspruefung':['Gefäßprüfung mit Foto','Tube verification with intake photograph',1710,1264],
    '05_akzeptanzabgleich':['Abgleich mit dem lokalen Zeitfenster','Local acceptance window check',1710,1311],
    '06_neuentnahme_entwurf':['Neuentnahme · Entwurf, nicht versendet','Recollection · draft, not sent',1710,1300],
    '07_nicht_untersucht':['Muster-Abschlussvermerk: Nicht untersucht','Example disposition: Not tested',1131,1600]
  };
  const w = () => words[locale()] || words.en;
  const isDe = () => locale() === 'de';

  const priorQuestions = v15GateQuestions;
  v15GateQuestions = function () {
    const qs = priorQuestions.apply(this, arguments);
    if (!active()) return qs;
    return qs.map(q => q.id === 'risk' ? {...q,options:q.options.map(o=>o.id==='gdna'?{...o,label:w()[0]}:o)} : q);
  };

  // Teaching report/debrief exports use a detached presentation record; do not mutate the source.
  const projection = window.MolPathPresentationA6;
  projection.register(ID, function (_case, deep, l) {
    const optimal = deep?.result_packages?.find?.(pkg => pkg.id === 'optimal');
    if (optimal) optimal.feedback = (words[l] || words.en)[3];
  });
  projection.refresh(ID);

  // The actual tube is disclosed by the third question, rather than in a generic QC twist.
  const priorTwist = v17TwistBlock;
  v17TwistBlock = function () {
    if (active() && state.step === 'qc_event') {
      return '<div class="v18-twist-placeholder" data-lab3-tube-pending="1">'+esc(w()[1])+'</div>';
    }
    return priorTwist.apply(this, arguments);
  };
  function section(keys, heading, detail='') {
    const de = isDe();
    return '<aside class="labpre-a616-evidence lab3-a616-evidence" aria-label="'+esc(heading)+'"><h4>'+esc(heading)+'</h4>'
      +(detail ? '<p class="labpre-a616-resolution">'+esc(detail)+'</p>' : '')+
      (keys.length ? '<div class="labpre-a616-grid">'+keys.map(key=>{
        const [deTitle,enTitle,width,height]=assets[key], title=de?deTitle:enTitle, src=DIR+key+'.webp';
        return '<figure><figcaption>'+esc(title)+'</figcaption><a href="'+src+'" aria-label="'+esc(title)+'" data-asset-title="'+esc(title)+'"><img width="'+width+'" height="'+height+'" decoding="async" lang="de" src="'+src+'" alt="'+esc(title)+'"></a></figure>';
      }).join('')+'</div>' : '')+'</aside>';
  }
  const priorRender = renderContent;
  renderContent = function () {
    let html = priorRender.apply(this, arguments);
    if (!active() || typeof html !== 'string') return html;
    const step = state.step, de = isDe();
    const records = de?'Klinische Unterlagen':'Clinical documents';
    let extra = '';
    if (step === 'run_overview') extra = section(['01_auftrag','02_probeneingang'], records);
    else if (step === 'qc_event') {
      const note = html.includes('data-lab3-tube-pending') ? '' : '<div class="v18-twist-placeholder" data-lab3-tube-pending="1">'+esc(w()[1])+'</div>';
      extra = note+section(['03_transportprotokoll'], records);
    } else if (step === 'reasoning') {
      const q3 = /<div class="gate-question"><h4>3\.[\s\S]*?<\/h4>/;
      const evidence = section(['04_gefaesspruefung','05_akzeptanzabgleich'],de?'Unterlagen zu Frage 3':'Evidence for question 3');
      // Bind directly to the third question; no new question or learner action is introduced.
      return html.replace(q3, h=>h+evidence);
    } else if (step === 'decision') {
      return html.replace('<h3>Run freigeben oder sperren?</h3>','<h3>'+esc(w()[2])+'</h3>');
    } else if (step === 'capa') extra = section(['06_neuentnahme_entwurf'], records);
    else if (step === 'audit' && state.finalized && state.lab.finalized) {
      // A teaching example saying "Not tested" must never masquerade as an exception-path result.
      const keys = state.lab.decision==='verify_then_recollect' ? ['07_nicht_untersucht'] : [];
      extra = section(keys,de?'Auflösung zum Probeneingang':'Specimen acceptance debrief',w()[3]);
    }
    if (!extra) return html;
    const end = html.lastIndexOf('</section>');
    return end<0 ? html+extra : html.slice(0,end)+extra+html.slice(end);
  };
})();
