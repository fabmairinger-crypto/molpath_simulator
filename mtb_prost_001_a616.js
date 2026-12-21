/* A6.16: MTB_PROST_001 only. No canonical record, scoring, methods or filter writes. */
(function () {
  'use strict';
  const CASE = 'MTB_PROST_001_v1_3', FOLDER = 'assets/mtb_prost_001/';
  const active = () => typeof activeCase !== 'undefined' && activeCase?.id === CASE;
  const copy = {
  "de": {
    "hrr": "Die BRCA2-Loss-of-function-Alteration ist im mCRPC therapeutisch relevant, auch wenn sie somatisch sein könnte. Gleichzeitig macht die aktualisierte Familienanamnese eine Keimbahnabklärung besonders wichtig. Der vermeintlich noch fehlende HRD-Score ist dagegen gar nicht der zentrale nächste Schritt.",
    "partial": "Teilbefund. Die Beurteilung ist auf die oben ausgewiesenen Untersuchungen beschränkt."
  },
  "en": {
    "hrr": "The BRCA2 loss-of-function alteration is therapeutically relevant in mCRPC even if it could be somatic. At the same time, the updated family history makes germline assessment particularly important. The supposedly still-missing HRD score, however, is not the central next step at all.",
    "partial": "Partial report. Interpretation is limited to the tests reported above."
  },
  "ro": {
    "hrr": "Alterarea loss-of-function BRCA2 este relevantă terapeutic în mCRPC chiar dacă ar putea fi somatică. În același timp, istoricul familial actualizat face evaluarea germinală deosebit de importantă. Scorul HRD presupus încă lipsă nu este însă deloc următorul pas central.",
    "partial": "Raport parțial. Interpretarea se limitează la investigațiile raportate mai sus."
  },
  "el": {
    "hrr": "Η loss-of-function αλλοίωση BRCA2 είναι θεραπευτικά σημαντική στο mCRPC ακόμη κι αν μπορεί να είναι σωματική. Παράλληλα, το επικαιροποιημένο οικογενειακό ιστορικό καθιστά ιδιαίτερα σημαντικό τον έλεγχο βλαστικής σειράς. Το υποτιθέμενο «ελλείπον» HRD score όμως δεν είναι καθόλου το κεντρικό επόμενο βήμα.",
    "partial": "Μερική έκθεση. Η ερμηνεία περιορίζεται στις εξετάσεις που αναφέρονται παραπάνω."
  },
  "es": {
    "hrr": "La alteración loss-of-function de BRCA2 es terapéuticamente relevante en mCRPC aunque pudiera ser somática. Al mismo tiempo, la historia familiar actualizada hace especialmente importante el estudio germinal. Sin embargo, el score HRD supuestamente pendiente no es en absoluto el siguiente paso central.",
    "partial": "Informe parcial. La interpretación se limita a las pruebas indicadas arriba."
  },
  "fr": {
    "hrr": "L’altération loss-of-function de BRCA2 est thérapeutiquement pertinente dans le mCRPC même si elle peut être somatique. Parallèlement, l’histoire familiale actualisée rend l’évaluation germinale particulièrement importante. En revanche, le score HRD supposément encore manquant n’est pas du tout l’étape centrale suivante.",
    "partial": "Compte rendu partiel. L’interprétation se limite aux examens rapportés ci-dessus."
  },
  "ru": {
    "hrr": "BRCA2 loss-of-function при mCRPC терапевтически релевантен даже если соматический. Одновременно обновлённый семейный анамнез делает герминальную диагностику особенно важной. Якобы недостающий HRD-score на самом деле не главный следующий шаг.",
    "partial": "Частичное заключение. Интерпретация ограничена исследованиями, указанными выше."
  },
  "tr": {
    "hrr": "BRCA2 loss-of-function alterasyonu mCRPC’de somatik olabilse bile terapötik açıdan önemlidir. Güncellenen aile öyküsü germline değerlendirmesini özellikle önemli kılar. Buna karşılık sözde eksik HRD skoru merkezi sonraki adım değildir.",
    "partial": "Kısmi rapor. Yorum yukarıda bildirilen incelemelerle sınırlıdır."
  },
  "ar": {
    "hrr": "BRCA2 Loss-of-function مهمة علاجيًا في mCRPC حتى إن كانت Somatic. وفي الوقت نفسه يجعل Family History المحدث فحص Germline أهم. أما HRD-Score المفترض أنه ناقص فليس Next Step المركزي أصلًا.",
    "partial": "تقرير جزئي. يقتصر التفسير على الفحوص المذكورة أعلاه."
  },
  "fa": {
    "hrr": "BRCA2-Loss-of-function در mCRPC از نظر درمانی مهم است، حتی اگر سوماتیک باشد. همزمان سابقه خانوادگی به‌روزشده بررسی Germline را به‌ویژه مهم می‌کند. HRD-Score ظاهراً «کمبود» اما در واقع گام مرکزی بعدی نیست.",
    "partial": "گزارش جزئی. تفسیر به آزمایش‌های گزارش‌شده در بالا محدود است."
  },
  "uk": {
    "hrr": "Втрата функції BRCA2 має терапевтичне значення при мКРРПЗ, навіть якщо варіант соматичний. Уточнений сімейний анамнез підкреслює важливість окремого обстеження на гермінальний варіант. Визначення HRD-скору не є пріоритетним наступним кроком.",
    "partial": "Частковий висновок. Інтерпретація обмежена дослідженнями, наведеними вище."
  }
};
  const presentation = window.MolPathPresentationA6;
  const hasTests = (section, id) => Array.isArray(section?.test_any) && section.test_any.includes(id);
  const captions = {
    '01_auftrag': ['Anforderungsschein', 'Referral form'],
    '02_anamnese': ['Verlaufsnotiz mit Nachtrag', 'Progress note with addendum'],
    '03_histologie': ['Leberstanzbiopsie: HE und Herkunftsmarker', 'Liver biopsy: H&E and lineage markers'],
    '04_material': ['LIMS: Materialprüfung', 'LIMS: specimen assessment'],
    '05_brca2': ['Tumorpanel: BRCA2', 'Tumor panel: BRCA2'],
    '06_mmr_ihc': ['MMR-Immunhistochemie', 'MMR immunohistochemistry'],
    '07_msi_neutral': ['MSI-Befund', 'MSI report'],
    '07_msi_ngs': ['MSI-Befund: NGS-Ansicht', 'MSI report: NGS view'],
    '08_vollbefund': ['Integrierter Vollbefund', 'Integrated full report']
  };
  const preliminary = {intake:'01_auftrag',history:'02_anamnese',histo:'03_histologie',material:'04_material'};
  // Detached localized clinical display, independently of the canonical case and evaluation contracts.
  presentation.register(CASE, function(caseView, _deep, lang) {
    const hrr = caseView.result_sections?.find(s => hasTests(s, 'prostate_hrr'));
    const words = copy[lang] || copy.de;
    if (hrr) hrr.result = words.hrr;
    caseView.partial_interpretation = words.partial;
  });
  presentation.refresh(CASE);

  // The evidence belongs to the actual report run, not to a later change in the cart.
  // WeakMap keeps save/export/score contracts byte-for-byte unchanged on all other cases.
  const evidence = new WeakMap();
  const originalBuild = buildReport;
  buildReport = function () {
    if (!active()) return originalBuild.apply(this, arguments);
    const originalCase = activeCase;
    const tests = new Set(state.selected);
    let r;
    try {
      activeCase = presentation.case(CASE) || originalCase;
      r = originalBuild.apply(this, arguments);
    } finally {
      activeCase = originalCase;
    }
    const hrr = ['prostate_hrr','tumor_brca_hrr','broad_pan_panel'].some(id => tests.has(id));
    const mmr = tests.has('mmr_ihc');
    const msi = tests.has('broad_pan_panel') || tests.has('msi_pcr_ngs');
    // When the combined label PCR/NGS is selected, no platform is known as a fact.
    // If both pathways are selected, the one generic MSI result cannot be attributed to just one.
    evidence.set(r, {hrr, mmr, msi, ngs:tests.has('broad_pan_panel') && !tests.has('msi_pcr_ngs')});
    return r;
  };

  function figures(keys) {
    if (!keys.length) return '';
    const de = (window.MolPathI18n?.getLang?.() || document.documentElement.lang || 'de') === 'de';
    const name = de ? 'Klinische Unterlagen' : 'Clinical documents';
    return '<aside class="prost-a616-evidence" aria-label="'+name+'"><h4>'+name+'</h4><div class="prost-a616-grid">'+keys.map(key=>{
      const title = captions[key][de?0:1], file = FOLDER+key+'.webp';
      return '<figure lang="de"><figcaption>'+esc(title)+'</figcaption><a href="'+file+'" data-asset-title="'+esc(title)+'" aria-label="'+esc(title)+'"><img decoding="async" src="'+file+'" alt="'+esc(title)+'"></a></figure>';
    }).join('')+'</div></aside>';
  }
  // A6.16 also appends a didactic full-answer block to the *actual* report.
  // Keep the original teaching debrief under finalized MTB, not on this case's report.
  const originalDebrief = v17DebriefBlock;
  v17DebriefBlock = function () {
    if (active() && state.step === 'report') return '';
    return originalDebrief.apply(this, arguments);
  };
  const originalContent = renderContent;
  renderContent = function () {
    const html = originalContent.apply(this, arguments);
    if (!active() || typeof html !== 'string') return html;
    const step = state.step;
    let keys = [];
    if (Object.hasOwn(preliminary, step)) keys.push(preliminary[step]);
    const r = state.report, found = r && evidence.get(r);
    if (step === 'report' && found) {
      if (found.hrr) keys.push('05_brca2');
      if (found.mmr) keys.push('06_mmr_ihc');
      if (found.msi) keys.push(found.ngs ? '07_msi_ngs' : '07_msi_neutral');
    }
    if (step === 'mtb' && state.finalized && r?.kind === 'complete' && found?.hrr && found.mmr && found.msi) keys.push('08_vollbefund');
    const more = figures(keys), end = html.lastIndexOf('</section>');
    return more ? (end >= 0 ? html.slice(0,end)+more+html.slice(end) : html+more) : html;
  };

  const style = document.createElement('style');
  style.id = 'prost-a616-visuals';
  style.textContent = `
    .prost-a616-evidence{margin-block:18px 4px; border-block-start:1px solid var(--line,#d7e2ea); padding-block-start:10px}
    .prost-a616-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:12px}
    .prost-a616-grid figure{margin:0;min-width:0;border:1px solid #d5e0e9;border-radius:12px;overflow:hidden;background:#eff4f8;color:#183551}
    .prost-a616-grid figcaption{font-weight:750;padding:9px 11px;background:#fff}
    .prost-a616-grid a{display:grid;place-items:center;min-height:110px}
    .prost-a616-grid img{display:block;width:100%;height:auto;max-height:300px;object-fit:contain}
    .prost-a616-grid a:focus-visible{outline:3px solid #1460a7;outline-offset:-3px}
  `;
  document.head.appendChild(style);
})();
