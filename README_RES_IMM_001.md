# MOLPATH Simulator – RC2 A6.16 dot28
## RES_IMM_001 – Erworbene ICI-Resistenz

**Basis:** RC2 A6.16 dot27 (index.html Git-Blob f8c6da106b8930505dc57d5673ce87282375083b).
ZIP entpacken und die Ordnerstruktur in den vorhandenen Simulator übernehmen;
index.html ersetzen. Bestehende Dateien/Ordner nicht löschen.
In Git können die entpackten Dateien samt assets-Ordner wie gewohnt hochgeladen werden.

### Inhalt
Die ursprüngliche klinische Story und alle Entscheidungs-/Antwort-IDs,
Punkte und Taxonomie bleiben unverändert. Nur RES_IMM_001 wird in seiner
Präsentationsschicht präzisiert. Acht freigegebene synthetische Lehrassets:

- Projektidee: Onkologischer Verlauf (14 Monate Ansprechen, Leberprogression).
- Kontext: Bulk-RNA-Signatur, Kohorten-QC (18/14 Paare), H&E-/CD8-/HLA-I-Pilot-IHC.
- Methoden: IHC/IF-Panel und funktioneller IFNγ-Versuchsplan.
- Feedback: Multiplex, Targeted DNA und funktioneller HLA-I-Readout erst
  nach Abschluss bzw. im Dozentenmodus. Methodenplan im Assessment erst im Feedback.

Statische pSTAT1-IHC ist keine kontrollierte Stimulationsmessung. Im geeigneten
Modell die IFNγ-induzierte Antwort mit unstimuliertem Vergleich und responsiver
Positivkontrolle prüfen. HLA-I/B2M-Verlust kann unabhängig von einer proximalen
JAK/STAT-Störung entstehen. CD8-Lokalisation ist Immunzellkontext, kein direkter
tumorzellulärer IFNγ-Funktionsreadout; der Gate-Fragetext und die Erläuterungen
sind entsprechend präzisiert. Kein Antwortschlüssel verändert. Im Fall nicht
berichtete Mess-/Kontrollwerte werden nicht ergänzt; eingeschränkte Zuordnung
der Defektstelle, klinischen Kausalität und Generalisierbarkeit bleibt klar.

Primärliteratur: Zaretsky et al. NEJM 2016, https://pubmed.ncbi.nlm.nih.gov/27433843/ ;
Shin et al. Cancer Discovery 2017, https://pubmed.ncbi.nlm.nih.gov/27903500/.

### Technische Prüfung
254/254 Runtime-Checks bestanden (Node/DOM-Testdouble).
32 fallbezogene Pfade (DE, EN, RO, UK; vier Modi; korrekte und falsche
Entscheidungen): Punktwerte und Gate-Ergebnisse vor/nach unverändert.
Gate-Frage 2 mit aktualisiertem Prompt und unverändertem Schlüssel getestet.
Alle 1.080 anderen Fallprojektionen (90 Fälle × 12 Sprachphasen)
identisch; kanonischer Datenbestand unverändert. Kein Browser-/Gerätetest.
