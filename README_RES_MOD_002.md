# MOLPATH Simulator – RC2 A6.16 dot30
## RES_MOD_002 – Organoid oder Overkill?

**Basis:** RC2 A6.16 dot29 (index.html Git-Blob ef07ab5c0fa490e5ae2f3f152354a777c4d7169f).
ZIP entpacken und die Ordnerstruktur in den vorhandenen Simulator übernehmen;
index.html ersetzen. Bestehende Dateien/Ordner nicht löschen.
In Git können die entpackten Dateien samt assets-Ordner wie gewohnt hochgeladen werden.

### Inhalt
Die ursprüngliche Story, Entscheidungslogik, IDs, Antworten, Punkte und Taxonomie
bleiben bestehen. Nur RES_MOD_002 erhält sieben freigegebene synthetische Lehrassets
und die besprochenen fachlichen Präzisierungen.

- Projektidee: Projektantrag (24-h-PoC, vorgeschlagener sechsmonatiger PDO-Aufbau).
- Kontext: qPCR-Pilot (>70 % RNA-Reduktion) und Ressourcenübersicht mit
  synthetischer Organoidaufnahme (kein lokal etabliertes PDO).
- Methoden/Analyse: Knockdown-/Rescue-Versuchsplan und Stop-/Go-Protokoll.
- Feedback: pERK/Rescue-Blot-Schema und PDO-Folgeplanung erst nach
  Abschluss bzw. im Dozentenmodus. Im Assessment werden Methoden- und
  Analyseentwürfe erst im abgeschlossenen Feedback angezeigt.

RNA-Reduktion allein belegt ausreichenden Proteinverlust nicht; RNA-/Protein-QC,
unabhängige Knockdown-Reagenzien und kontrollierten Rescue einplanen.
pERK/total ERK mit Loading-QC; Rescue stützt die Gen-Q-Abhängigkeit, beweist
keine direkte Interaktion mit MAPK. Technisch nicht interpretierbar ist nicht
biologisch negativ. PDO-Governance und Modellgrenzen berücksichtigen. Keine
erfundenen Ct-/Bandintensitätswerte oder PDO-Resultate.

Literatur: RNAi-Spezifität https://pmc.ncbi.nlm.nih.gov/articles/PMC2737221/ ;
PDO-Modellierung https://pubmed.ncbi.nlm.nih.gov/29472484/ .

### Technische Prüfung
254/254 Runtime-Checks bestanden (Node/DOM-Testdouble).
32 fallbezogene Pfade (DE, EN, RO, UK; vier Modi; korrekte und falsche
Entscheidungen): Punktwerte und Gate-Ergebnisse vor/nach unverändert.
Alle 1.080 anderen Fallprojektionen (90 Fälle × 12 Sprachphasen)
identisch; kanonischer Datenbestand unverändert. Kein Browser-/Gerätetest.
