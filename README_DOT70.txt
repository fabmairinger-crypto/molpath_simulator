MOLPATH Simulator – DOT70
Flagship 5 / 5: Ein Block für zwei Aufträge (MTB_COMPLEX_CHOL_001_v1_0)

Installation (Basis: funktionierende DOT69):
1. ZIP entpacken.
2. index.html, flagship_cases_dot70.js, flagship_runtime_dot70.js sowie assets direkt in den vorhandenen Simulatorordner kopieren.
3. Bestehende Ordner zusammenführen; ausschließlich index.html ersetzen. Frühere DOT-Dateien nicht löschen.
4. App neu laden und im Kurs "Expert Level – Realitätsnahe komplexe Fälle" oder nach "Ein Block für zwei Aufträge" suchen.
5. Nach lokalem Test bei Git die drei Dateien und assets/flagship_chol_001/ hochladen.
Keine zusätzliche Patch-Ordner-Ebene.

Inhalt:
26 Karten, 10 Entscheidungsgates, 5 Runden, 23 Assets, 45–60 min geschätzte Lernzeit.
Klinische Diagnostik/Reserve vor Studienabgabe, getrennte DNA/RNA-QC, klinisch begründete Rebiopsie, valider FGFR2::BICC1-Fusionsnachweis, pseudonymisierte Forschungsübergabe und räumliche Markeranalyse; Therapieplanung im Verlauf.
Alle Patientendaten, Werte und Bilder sind synthetische Lehrbeispiele. Genomische und räumliche Werte sind didaktische simulierte Messwerte; keine wissenschaftlichen Primärdaten.
Referenzen:
https://pmc.ncbi.nlm.nih.gov/articles/PMC5433349/
https://www.ema.europa.eu/de/medicines/human/EPAR/pemazyre
https://www.ema.europa.eu/de/medicines/human/EPAR/imfinzi
https://pmc.ncbi.nlm.nih.gov/articles/PMC11846563/

QA: 264/264 Standard-Runtimeprüfungen, 558 gezielte Assertions (100%-Lösung,
vier kritische Fehlerpfade, Sicherheitscap, Gatesperren, getrennte
specimenbezogene PAN-Anforderungen, keine doppelte Anforderung derselben Probe,
keine vorzeitigen Befunde, Bildpfade und Kurs).
Node-VM mit DOM-Testdouble; keine echte Browser-/Gerätevalidierung.
Kanonischer Bestand: 96 Fälle, 35 Signature, 6 Kurse, 5 Expert-Level-Fälle.
