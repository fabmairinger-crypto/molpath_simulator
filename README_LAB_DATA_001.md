# MolPath Simulator RC2 A6.16 dot22 – LAB_DATA_001

Voraussetzung: dot21 (LAB_DIGI_002); index.html entspricht vor Änderung Git main 7c89b496b319254addbfba71278b0de6978986d4.

Installation: ZIP entpacken und index.html, lab_data_001_a616.js sowie assets/lab_data_001/ in die bestehenden Verzeichnisse auf Index-Ebene kopieren bzw. bei Git hochladen. Assets-Ordner zusammenführen, nicht löschen oder ersetzen. README und SHA256SUMS dienen nur der Dokumentation.

Ausschließlich LAB_DATA_001 verändert:
- Sechs freigegebene synthetische Belege: Originalexport, zu breite Ordnerrechte, ein zuvor ausgeblendetes Lookup und ältere AutoSave-Version beim RCA, minimierte Arbeitsdaten, Vorfallvermerk.
- 120 Fälle wie im Original, sechs vollständig fiktive Zeilen konsistent über alle Beispielansichten.
- Pseudonymisierte Gesundheitsdaten bleiben personenbezogene Daten; Rechtsgrundlage separat prüfen. Parallel zur Eindämmung zuständigen Datenschutzprozess einbeziehen, Umfang und Risiko beurteilen, gegebenenfalls Melde-/Informationspflicht prüfen; Beweise und notwendige Aufbewahrung berücksichtigen.
- Kein pauschales Löschen aller Altversionen oder Backups; keine Behauptung, dass tatsächlicher Zugriff nachgewiesen oder die Vorfallbewertung abgeschlossen sei.
- Fall-ID, Taxonomie, Schwierigkeit, Antwort-IDs, richtige Antworten, Scores und vorhandene Signature/Flagship-Fälle bleiben unverändert.

Rechtsgrundlage zum didaktischen Hinweis: DSGVO Art. 4, 5, 6, 9, 33, 34 (https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32016R0679).

QA: JavaScript-Syntax; Runtime auf Original-Einstieg im Node-VM mit DOM-Testdouble: 254/254 Prüfungen vor und nach Patch, kanonischer Hash identisch; 1080 Darstellungen anderer Fälle über 12 Sprachphasen unverändert. 32 Fallpfade (4 Sprachen × 4 Modi × korrekt/fehlerhaft), identische Scores und phasengerechte Assets. Kein visueller Browser-Test.
