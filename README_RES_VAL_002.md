# MOLPATH Simulator – RC2 A6.16 dot32
## RES_VAL_002 – Human-Tissue-Brücke: AXL

**Basis:** RC2 A6.16 dot31 (index.html Git-Blob 8d9c5552781ddbb8e3c636dceaeba0a8581b1f00).
ZIP entpacken und in die bisherige Simulator-Ordnerstruktur übernehmen;
index.html ersetzen. Bestehende Dateien/Ordner nicht löschen.
In Git können die entpackten Dateien samt assets-Ordner wie gewohnt hochgeladen werden.

### Inhalt
Die ursprüngliche Story und alle Entscheidungs-/Antwort-IDs, Punkte und Taxonomie
bleiben bestehen. Nur RES_VAL_002 erhält sieben freigegebene synthetische
Lehrassets und die besprochenen fachlichen Präzisierungen.

- Projektidee: präklinischer Befund (3/3 vorselektierte AXL-high-Modelle,
  zwei AXL-low-Kontrollen und Xenograft).
- Kontext: TMA und Materialübersicht (180 Tumoren, RNA-Material für 30 Fälle).
- Methoden/Analyse: kompartimentspezifischer IHC-Scoringplan,
  Prävalenz-Nenner und Selektionsfunnel.
- Feedback: AXL-IHC, Prävalenz-/RNA-Konkordanz und PDO-Funktionsreport
  erscheinen erst nach Abschluss bzw. im Dozentenmodus. Im Assessment
  werden auch die Methoden-/Analysepläne erst im abgeschlossenen Feedback angezeigt.

Prävalenz mit vorab definiertem Scoring, auswertbaren Patienten/Fällen als Nenner,
Core-QC und Heterogenität. Ca. 10 % bleibt eine Näherung; kein erfundener
exakter Zähler, Nenner, Korrelationskoeffizient, Konfidenzintervall, Arzneimittel
oder Entitätsname. AXL-Expression ist nicht automatisch Aktivität; Zelltypzuordnung
ggf. durch Co-Marker bestätigen. Patientennah funktionell mit geeigneten
Kontrollen und unabhängigen Modellen prüfen. Die zwei positiven PDOs sind
erste Replikation, kein klinisch validierter prädiktiver Biomarker oder Wirksamkeitsnachweis.

Literatur: https://pmc.ncbi.nlm.nih.gov/articles/PMC10203350/ ;
https://pmc.ncbi.nlm.nih.gov/articles/PMC2910003/ .

### Technische Prüfung
254/254 Runtime-Checks bestanden (Node/DOM-Testdouble).
32 fallbezogene Pfade (DE, EN, RO, UK; vier Modi; korrekte und falsche
Entscheidungen): Punktwerte und Gate-Ergebnisse vor/nach unverändert.
Alle 1.080 anderen Fallprojektionen (90 Fälle × 12 Sprachphasen)
identisch; kanonischer Datenbestand unverändert. Kein Browser-/Gerätetest.
