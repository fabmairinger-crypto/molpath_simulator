# MolPath Simulator RC2 A6.16 dot24 – LAB_LIMS_001

Voraussetzung: dot23 (LAB_DATA_002); index.html entspricht vor Änderung Git main 9f7e99cb1e09b2237663bafe02e32afaa8ed7c01.

Installation: ZIP entpacken und index.html, lab_lims_001_a616.js sowie assets/lab_lims_001/ in die bestehenden Verzeichnisse auf Index-Ebene kopieren bzw. bei Git hochladen. Assets-Ordner zusammenführen, nicht löschen oder ersetzen. README und SHA256SUMS dienen nur der Dokumentation.

Ausschließlich LAB_LIMS_001 verändert:
- Planspiel im gewohnten UI wie LAB_CAPA_001/LAB_DATA_002: 4 Runden, 13 Karten, 6 Gates, 12 Fragen. Komplexität über gestufte Entscheidungen, nicht neue Bedienelemente. Ziel ca. 30–40 Minuten inklusive Diskussion.
- 9 freigegebene synthetische Belege: Störungsticket, Instrumenten-Worklist-Cache, parallele DT-001-Listen, Rack-Foto, Vier-Augen-Zuordnung, Worklists, Befundmatrix, Schnittstellenprotokoll, Reconciliation.
- 18 Eingänge, zwei geplante Runs, drei technisch fertige Befunde wie im Originalfall. Zwei lokale DT-001 mit unterschiedlichen Primärbezügen; keine Pipettierung. Sichere Auflösung anhand Primärmaterial, Auftrag und Übergabebelegen; Diagnose allein beweist keine Identität.
- Zentrale eindeutige temporäre IDs und neue Einzelgefäße. Geprüfte Ersatz-Worklist und fallbezogene Freigaben; Befund 101 nur nach fachlicher Freigabe, 102/103 gehalten bis Nachweis. Wiederanlauf einschließlich Schnittstellen, Nachrichten und vollständigem Fallabgleich. Keine stillen Überschreibungen/Dubletten.
- Sequentielle Karten und Gates, Antworten pro Sitzung gemischt, feste Antwort-IDs; Export und bestehende Berichtsfunktionen enthalten tatsächliche Entscheidungen. Spätere Belege erst nach den jeweiligen Gates, Referenzpfad getrennt von unsicheren Nutzerentscheidungen.
- Ausschließlich das ursprünglich als Planspiel geführte LAB_LIMS_001 erweitert; Fall-ID, Taxonomie, Canonical-Daten und bestehende andere Fälle bleiben unverändert.

Didaktischer Rahmen: WHO Laboratory Quality Stepwise Implementation Tool, Information Management (https://extranet.who.int/lqsi/node/168).

QA (Node-VM, geordnete tatsächliche JS-Quellen mit DOM-Testdouble, kein visueller Browser-Test): 254/254 allgemeine Runtime-Prüfungen vor/nach Patch, kanonischer Hash identisch; 1080 Darstellungen der anderen Fälle in 12 Sprachphasen identisch. 32 vollständige Planspielpfade (4 Sprachen × 4 Modi × korrekt/fehlerhaft), 100 % korrekter Pfad / 0 % komplett falscher Pfad; spätere Assets und Abschluss vorzeitig nicht erreichbar, gesperrte Antworten nicht änderbar, Bericht und frühere Fälle geprüft.
