# MOLPATH Simulator – RC2 A6.16 dot29
## RES_MOD_001 – Modellpassung vor Effektgröße

**Basis:** RC2 A6.16 dot28 (index.html Git-Blob f691300efc24178e6b9170be23c738307cc665ba).
ZIP entpacken und die Ordnerstruktur in den vorhandenen Simulator übernehmen;
index.html ersetzen. Bestehende Dateien/Ordner nicht löschen.
In Git können die entpackten Dateien samt assets-Ordner wie gewohnt hochgeladen werden.

### Inhalt
Die ursprüngliche klinische/wissenschaftliche Story, Entscheidungslogik, IDs,
Punkte und Taxonomie bleiben bestehen. Nur RES_MOD_001 wird in seiner
Präsentationsschicht präzisiert. Sieben freigegebene synthetische Lehrassets:

- Projektidee: OV-17-Dosis-Wirkungs-Trend.
- Kontext: Zellkulturakte mit synthetischem Phasenkontrastbild und Modellinventar.
- Design und Analyse: Modellmatrix, Kontrollen, Analyseplan.
- Feedback: isogener Dosis-Wirkungs-Vergleich und mechanistische Synthese
  erst nach Abschluss bzw. im Dozentenmodus. Im Assessment werden Modellmatrix
  und Analyseplan erst im abgeschlossenen Feedback angezeigt.

Die Dosis-Wirkungs-Kurven sind ausdrücklich qualitativ; keine erfundenen
Konzentrationen, IC50-Werte, Target-Identitäten oder Einzelmessungen.
Viabilität ist nicht automatisch Zelltod; Wachstumsunterschiede müssen bei
der Bewertung beachtet und ggf. GR-Metriken genutzt werden. Der starke
HR-unabhängige Hochdosiseffekt belegt nicht automatisch Off-Target-Toxizität.
BRCA1-abhängige Sensitivität ist nicht gleich allgemeine HRD-Sensitivität.

Literatur: Domcke et al., https://www.nature.com/articles/ncomms3126 ;
Hafner et al., https://www.nature.com/articles/nmeth.3853 .

### Technische Prüfung
254/254 Runtime-Checks bestanden (Node/DOM-Testdouble).
32 fallbezogene Pfade (DE, EN, RO, UK; vier Modi; korrekte und falsche
Entscheidungen): Punktwerte und Gate-Ergebnisse vor/nach unverändert.
Alle 1.080 anderen Fallprojektionen (90 Fälle × 12 Sprachphasen)
identisch; kanonischer Datenbestand unverändert. Kein Browser-/Gerätetest.
