# MolPath Simulator RC2 A6.16 dot26 – RES_OMICS_002

Voraussetzung: dot25 (RES_HYP_002); index.html entspricht vor Änderung Git main 7ba919de82b9a5ee1c0e1bc0162ed192324b5283.

Installation: ZIP entpacken und index.html, res_omics_002_a616.js sowie assets/res_omics_002/ in die bestehenden Verzeichnisse auf Index-Ebene kopieren bzw. bei Git hochladen. Assets-Ordner zusammenführen, nicht löschen oder ersetzen. README und SHA256SUMS dienen nur der Dokumentation.

Ausschließlich RES_OMICS_002 verändert:
- 7 freigegebene synthetische Belege: DEG-Auszug, Kohorte/H&E, Pathway-Auszug, zielgerichtete Validierungsstrategie, Analyseplan, FAP-IHC, externe Replikation.
- 32 Rezidive, 16+16, FAP log2FC 2,4, FDR <0,01. Andere Gen-/Pathway- und externe Replikationsdaten nur qualitativ; keine erfundenen statistischen Werte, Kohortengrößen oder unabhängigen Validierungsresultate.
- Purity-/Stroma-Adjustierung als Sensitivitätsanalyse, nicht automatischer Kausalitätsnachweis; unabhängige histologische Referenz und mögliche Zirkularität berücksichtigen. Behandlungslinie und Probenzeitpunkt bei Operationalisierung berücksichtigen.
- Stromale FAP-Lokalisation stützt eine fibroblastäre Hypothese, beweist nicht alleine Zellidentität, Aktivierung oder Kausalität. Externen Score vor dem Test definieren.
- IHC und externe Replikation erst beim Feedback nach Abschluss (Dozentenmodus beim Feedback). Im Assessment der Validierungs-/Analyseplan erst nach Fallabschluss.
- Fall-ID, Taxonomie, Canonical-Daten, Antwort-IDs, Scoring und alle anderen Fälle bleiben unverändert.

Methodischer Kontext: Aran et al. (https://www.nature.com/articles/ncomms9971), HGSOC-CAF-Zustände (https://pmc.ncbi.nlm.nih.gov/articles/PMC7398174/).

QA: JavaScript-Syntax; Runtime auf Original-Einstieg im Node-VM mit DOM-Testdouble: 254/254 Prüfungen vor und nach Patch, kanonischer Hash identisch; 1080 Darstellungen anderer Fälle über 12 Sprachphasen unverändert. 32 Fallpfade (4 Sprachen × 4 Modi × korrekt/fehlerhaft), identische Scores und phasengerechte Assets. Kein visueller Browser-Test.
