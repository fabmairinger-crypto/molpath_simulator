# MolPath Simulator RC2 A6.16 dot25 – RES_HYP_002

Voraussetzung: dot24 (LAB_LIMS_001); index.html entspricht vor Änderung Git main d52bb74886f41cb064c4d33be4fa2b68fc67f350.

Installation: ZIP entpacken und index.html, res_hyp_002_a616.js sowie assets/res_hyp_002/ in die bestehenden Verzeichnisse auf Index-Ebene kopieren bzw. bei Git hochladen. Assets-Ordner zusammenführen, nicht löschen oder ersetzen. README und SHA256SUMS dienen nur der Dokumentation.

Ausschließlich RES_HYP_002 verändert:
- 7 freigegebene synthetische Belege: Pilot-IHC, Kohorte, Kompartimentansicht, Scoring/QC, statistischer Analyseplan, explorativer Cutoff-Scan, Validierungsplan.
- Pilot 12, Hauptkohorte 96, 88 mit vollständig dokumentiertem DFS. Pilotüberlappung prüfen; fehlende DFS-Daten und Zensierung differenziert bewerten. Keine erfundenen Ereigniszahlen, Hazard Ratios, Konfidenzintervalle oder p-Werte.
- Flächenbasierter stromaler Score ausdrücklich als noch nicht validierter Entwurf. 30-%-Pilotcutoff nicht rückwirkend dieser Definition zuordnen. Explorative Bootstrap-Spannweite 18–42 % ist kein Konfidenzintervall und keine Verteilung.
- Cutoff-Belege erst beim Feedback nach Abschluss (Dozentenmodus beim Feedback); im Assessment Scoring- und Analyseplan erst nach Fallabschluss. Bestehende Antwortoptionen, IDs, korrekte Antworten und Scorelogik unverändert.
- Fall-ID, Taxonomie, Canonical-Daten und alle anderen Fälle bleiben unverändert.

Methodischer Rahmen: REMARK-Erläuterungen (https://pmc.ncbi.nlm.nih.gov/articles/PMC3362748/).

QA: JavaScript-Syntax; Runtime auf Original-Einstieg im Node-VM mit DOM-Testdouble: 254/254 Prüfungen vor und nach Patch, kanonischer Hash identisch; 1080 Darstellungen anderer Fälle über 12 Sprachphasen unverändert. 32 Fallpfade (4 Sprachen × 4 Modi × korrekt/fehlerhaft), identische Scores und phasengerechte Assets. Kein visueller Browser-Test.
