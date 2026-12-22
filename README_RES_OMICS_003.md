# MOLPATH Simulator – RC2 A6.16 dot27
## RES_OMICS_003 – Hallmark-Inflation

**Basis:** RC2 A6.16 dot26 (index.html Git-Blob 7a335ee342c5395ee55aec2e5a0f599893f14ebd).
ZIP entpacken und die Ordnerstruktur in den vorhandenen Simulator übernehmen;
index.html ersetzen. Bestehende Dateien/Ordner nicht löschen.
In Git können die entpackten Dateien samt assets-Ordner wie gewohnt hochgeladen werden.

### Inhalt
Der ursprüngliche Fall und seine Entscheidungslogik, IDs, Antworten und Punkte
bleiben bestehen. Keine Änderung der Signature-/Flagship-Taxonomie.
Nur die Präsentationsschicht von RES_OMICS_003 erhält die sieben freigegebenen
synthetischen Lehrabbildungen (keine echten Patientendaten) und die besprochenen
fachlichen Präzisierungen.

- Projektidee: Enrichment-Report mit vier Hallmark-Sets.
- Kontext: HNSCC-Kohorte, 28 Paare, 24 Paare nach RNA-QC (48 Regionen), H&E.
- Design: Leading-edge-Überlappung.
- Methoden/Analyse: IHC-/Multiplex-Panel und prädefinierter Analyseplan.
- Feedback: Multiplexbefund und Ergebnissynthese erst nach Abschluss
  bzw. im Dozentenmodus. Im Assessment werden auch die Panel-/Analyseentwürfe
  erst im abgeschlossenen Feedback angezeigt.

CAIX wird ausdrücklich als indirekter Hypoxie-Surrogatmarker bezeichnet,
nicht als pO2-Messung. CD8-Zellzentroid zur nächstgelegenen PanCK-definierten
Tumornestmaske (innerhalb = 0), Dichte pro Fläche separat. Paaranalyse auf
Patientenebene; keine Zell-Pseudoreplikation. Stromaadjustierung als
Sensitivitätsanalyse; ein schwächerer EMT-Score schließt epitheliale EMT nicht aus.
Räumliche Assoziation ist keine kausale oder funktionelle Bestätigung.
Keine erfundenen numerischen Enrichment- oder Distanzwerte.

Literatur: Liberzon et al., https://pmc.ncbi.nlm.nih.gov/articles/PMC4707969/ ;
CAIX-Hypoxie-Surrogat: https://pubmed.ncbi.nlm.nih.gov/17502120/.

### Technische Prüfung
254/254 Runtime-Checks bestanden (Node/DOM-Testdouble).
32 fallbezogene Pfade (DE, EN, RO, UK; vier Modi; korrekte und falsche
Entscheidungen): Punktwerte und Gate-Ergebnisse vor/nach unverändert.
Alle 1.080 anderen Fallprojektionen (90 Fälle × 12 Sprachphasen)
identisch; kanonischer Datenbestand unverändert. Kein Browser-/Gerätetest.
