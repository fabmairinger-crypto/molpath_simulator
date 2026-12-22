# MolPath Simulator RC2 A6.16 dot23 – LAB_DATA_002

Voraussetzung: dot22 (LAB_DATA_001); index.html entspricht vor Änderung Git main 92ffb4c3ad27c9e4bfff9630426f699e9bb731f0.

Installation: ZIP entpacken und index.html, lab_data_002_a616.js sowie assets/lab_data_002/ in die bestehenden Verzeichnisse auf Index-Ebene kopieren bzw. bei Git hochladen. Assets-Ordner zusammenführen, nicht löschen oder ersetzen. README und SHA256SUMS dienen nur der Dokumentation.

Ausschließlich LAB_DATA_002 verändert:
- Planspiel im gewohnten UI wie LAB_CAPA_001: 4 Runden, 13 Karten, 6 Gates, 12 Fragen. Komplexität über gestufte Entscheidungen, nicht neue Bedienelemente. Ziel ca. 30–45 Minuten inkl. Diskussion.
- 9 freigegebene synthetische Belege: Ticket, Explorer, MTB-Downtime, IT-Scopebericht, Backup-Monitoring, Restore-Inventar, Validierungsserver-Versionen, Wiederanlauf-/Reanalyseprotokoll, Auditakte.
- Drei zeitkritische Fälle: A signierter, separat verifizierter Befund; B wiederhergestellte Daten und freigegebener Analysepfad, individuelle fachliche Freigabe offen; C lokaler Quellenstatus ungeklärt, halten.
- Backup-Jobstatus, Restore-Integrität, technische Wiederanlauffreigabe und Befundfreigabe getrennt. Datenschutzbewertung parallel zum technischen Incident anstoßen. Keine echte Schadsoftware, realen Daten oder produktiven Systeme.
- Sequentielle Karten und Gates, Antworten pro Sitzung gemischt, feste Antwort-IDs; Export und bestehende Berichtsfunktionen enthalten die tatsächlichen Entscheidungen. Dokumente späterer Phasen erscheinen erst nach den jeweiligen Gates. Referenzpfad wird nicht als Erfolg einer unsicheren Entscheidung dargestellt.
- Ausschließlich das ursprünglich als Planspiel geführte LAB_DATA_002 wird erweitert; Fall-ID, Taxonomie, Canonical-Daten und bestehende andere Fälle bleiben unverändert.

Quellen zum didaktischen Rahmen: BSI Erste Hilfe bei einem schweren IT-Sicherheitsvorfall, DSGVO Art. 4, 33, 34.

QA (Node-VM, geordnete tatsächliche JS-Quellen mit DOM-Testdouble, kein visueller Browser-Test): 254/254 allgemeine Runtime-Prüfungen vor/nach Patch, kanonischer Hash identisch; 1080 Darstellungen der anderen Fälle in 12 Sprachphasen identisch. 32 vollständige Planspielpfade (4 Sprachen × 4 Modi × korrekt/fehlerhaft), 100 % korrekter Pfad / 0 % komplett falscher Pfad; spätere Assets und Abschluss vorzeitig nicht erreichbar, gesperrte Antworten nicht änderbar, Bericht und frühere Fälle geprüft.
