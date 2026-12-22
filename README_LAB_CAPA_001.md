# MOLPATH RC2 A6.16 · dot17 · LAB_CAPA_001
Über dot16 einspielen. ZIP entpacken; Inhalt (index.html, lab_capa_001_a616.js, assets/) auf Ebene der bisherigen index.html zusammenführen. **assets nicht ersetzen**, sondern zusammenführen. Kein Löschen von App-Daten; keine anderen Fälle neu einspielen.

Geprüfte Ausgangsbasis: dot16 index.html Git-Blob 2e02ea96d06fbd6c183ac43f3bb2171104abd60a (identisch mit Git main zum Erstellungszeitpunkt). index.html enthält nur eine zusätzliche Script-Zeile vor Signature Taxonomy Freeze; die Patch-Datei greift nur bei LAB_CAPA_001_v1_3.

- 4 Runden, 13 Karten inklusive Abschluss, 6 Reasoning-Gates mit 12 Fragen. Vertraute Karten/Reasoning-Elemente. Keine neue globale Bedienoberfläche.
- Sieben synthetische Belege zu den freigegebenen Stufen. Ursachenbefund erst nach erster RCA-Entscheidung, Verifikation nach CAPA-Planung, Wirksamkeitsbeleg zuletzt. Wiederanlauf und CAPA-Abschluss sind getrennt.
- Antworten pro Gate verbindlich dokumentiert, Learning/Training mit Feedback, Assessment erst nach Abschluss. Frühere Lücken in der Patientensicherheit werden bei der späteren Akte erneut sichtbar. Eigene Score-Auswertung für diesen Fall mit den gewohnten fünf Domänen und kritischem Cap, ohne Änderung der globalen Bewertungslogik. JSON-Export enthält alle zwölf Fragen und Antworten.
- Canonical Case-/Deep-Dive-/Meta-/Gate-/Cap-/Methoden-Daten unverändert; regulärer Fall (kein Signature). Deutsche Karten und deutschsprachige Trainingsbelege; englische Karten/Fragen als Fallback in anderen UI-Sprachen.
- Originale Runtime-QA: 254/254 sowohl dot16 als auch dot17. Canonical Hash identisch; 90 andere Fallpräsentationen in 12 Sprachdurchläufen bitgleich (1080 Vergleiche). Gezielte Flow-QA: 16 Pfade (DE/EN × 4 Modi × optimal/falsch), 7 Assets, gesperrte Vorausnavigation, Gate-Pflicht, Score 100/0 und Fallbericht. Diese Tests nutzen einen DOM-Testdouble, keinen echten Browser.
- Zielzeit 30–40 Minuten als moderiertes Planspiel, noch nicht gemessen. Die finale APK-/Browser-Anwenderprüfung bleibt erforderlich.
