# MolPath Simulator RC2 A6.16 dot21 – LAB_DIGI_002

Voraussetzung: dot20 (LAB_DIGI_001); index.html entspricht vor Änderung Git main d1b048e8552bc312c9341605ec7f0a0e87fc8781.

Installation: ZIP entpacken und index.html, lab_digi_002_a616.js sowie assets/lab_digi_002/ in die bestehenden Verzeichnisse auf Index-Ebene kopieren bzw. bei Git hochladen. Assets-Ordner zusammenführen, nicht löschen oder ersetzen. README und SHA256SUMS dienen nur der Dokumentation.

Ausschließlich LAB_DIGI_002 verändert:
- Sechs freigegebene Belege in der vorgesehenen Reihenfolge: IHC-Übersicht, Pilot-Ergebnis, RCA-Overlay und retrospektiver Review, Verifikationsentwurf, Change-Control-Entwurf.
- Anzeige 55 % KI vs. ca. 20 % manuell unverändert. Absolute Zahlen stammen aus dem Fall, nicht aus einer Messung des synthetischen Bilds.
- Pilotwert nicht als klinische Befundgrundlage; aktueller Befund unabhängig fachlich klären und bei Bedarf Zweitbeurteilung, TPS-Definition präzisiert.
- Frühe Karten ohne RCA-Twist; kontrollierte Einführung und risikobasierte Versionsänderung.
- Fall-ID, Taxonomie, Schwierigkeit, Antwort-IDs, richtige Antworten, Scores und vorhandene Signature/Flagship-Fälle bleiben unverändert.

QA: JavaScript-Syntax; Runtime auf Original-Einstieg im Node-VM mit DOM-Testdouble: 254/254 Prüfungen vor und nach Patch, kanonischer Hash identisch; 1080 Darstellungen anderer Fälle über 12 Sprachphasen unverändert. Kein visueller Browser-Test.
32 Fallpfade (4 Sprachen × 4 Modi × korrekt/fehlerhaft), identische Scores und phasengerechte Assets.
