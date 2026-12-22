# MOLPATH Simulator – RC2 A6.16 dot31
## RES_MOD_003 – PDO-Biobank (Planspiel)

**Basis:** RC2 A6.16 dot30 (index.html Git-Blob 61eb0c715232754b6f9920bbc5a02c8c9681222e).
ZIP entpacken und in die vorhandene Simulator-Ordnerstruktur übernehmen.
index.html ersetzen; alte Dateien/Ordner nicht löschen. In Git können die
entpackten Dateien samt assets-Ordner wie gewohnt hochgeladen werden.

### Inhalt
Nur das bestehende RES_MOD_003-Planspiel erhält vier Runden, 13 Karten,
sechs aufeinanderfolgende Gates und zwölf Fragen. Die ursprüngliche Story,
Pilotzahlen und Forschungsdomäne bleiben erhalten; die kanonischen Daten,
alle anderen Fälle und die Signature-/Flagship-Taxonomie bleiben unverändert.
Das Planspiel nutzt die bisherigen UI-Komponenten, keine zusätzliche
Bedienkomplexität. Antwortreihenfolge pro Session zufällig; feste Antwort-IDs.

1. Akquisition, Pilot-Funnel (40/34/31/28), Materialschutz und Governance.
2. Präanalytik-Audit (11/31 fehlende Transportzeit, 9/31 unbekanntes Matrixlot),
   SOP, Rückverfolgbarkeit und Kapazitätsgrenzen.
3. Identität/Fidelity, Kontamination und Recovery. Neue Befunde erst nach Gate 3:
   21/28 technisch/biologisch bestanden; vier Fidelity-Probleme bzw. wahrscheinliche
   benigne Überwachsung, zwei Kontaminationsfehler, eine fehlgeschlagene Kryo-Recovery.
4. Metadaten, Release, KPI-Bewertung und kontrollierte Skalierung.
   18/28 vollständige Metadaten; die Schnittmenge der 21 QC-bestandenen und
   18 vollständigen liegt rechnerisch bei 11–18, ist aber nicht linienbezogen
   nachgewiesen. Keine bestätigte endgültige Nutzungsfreigabezahl.

Neun geprüfte synthetische Assets in den vorgesehenen Runden. Das abschließende
KPI-Review erscheint nach Gate 6. Fehler/unsichere Entscheidungen bleiben
bewertet; Folgebefunde zeigen den dokumentierten Referenzpfad und nicht
den vermeintlichen Erfolg einer unsicheren Entscheidung. Im Assessment
kein Sofortfeedback, keine Musterlösung vor Abschluss; Report/Sessionexport
enthalten die tatsächlichen Entscheidungen. Zeitrahmen wie besprochen
30–45 Minuten einschließlich Diskussion (kein gemessener Zeitwert).

Wissenschaftlicher Hintergrund: van de Wetering et al.,
https://pmc.ncbi.nlm.nih.gov/articles/PMC6428276/ ;
NCI Biobank Best Practices,
https://dctd.cancer.gov/data-tools-biospecimens/biospecimens-biobanks/resources/best-practices .

### Technische Prüfung
254/254 Runtime-Checks bestanden (Node/DOM-Testdouble).
32 vollständige Planspielpfade (DE, EN, RO, UK; vier Modi; korrekte und falsche
Entscheidungen): 16 optimale Pfade 100 %, 16 ausschließlich falsche Pfade 0 %;
sechs Gates und zwölf Fragen pro Pfad. Vorwärtsüberspringen, unvollständiges
Gate, Antworten auf zukünftige Fragen und Ändern bereits bestätigter Antworten
blockiert. Fallbezogene Assets phasengerecht; Assessment-Feedback erst zum
Abschluss; Berichte und stabile Antwortreihenfolge innerhalb der Session geprüft.
Alle 1.080 anderen Fallprojektionen (90 Fälle × 12 Sprachphasen)
identisch; kanonischer Datenbestand unverändert. Kein Browser-/Gerätetest.
