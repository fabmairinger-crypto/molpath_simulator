MOLPATH Simulator – DOT72
Zentrale, entscheidungsbasierte Scoring-Schicht (Basis DOT71a, RC2)

Installation:
ZIP entpacken; die enthaltenen 12 App-Dateien direkt in den vorhandenen Simulator-Hauptordner kopieren.
index.html und zehn bestehende Runtime-Dateien ersetzen; molpath_scoring_dot72.js neu hinzufügen.
Keine Assets, keine Fallinhalte, keine Fall-IDs oder Kurse ersetzen/löschen.
README muss nicht ins Git. Die ZIP enthält keine zusätzliche Ordner-Ebene.

Regeln:
- Maximalpunkte aus bewertbaren Entscheidungen, nicht aus festen 180 Punkten.
- Standard 10 Punkte, besonders gewichtete Sicherheitsentscheidungen 20;
  Methodenauftrag nach tatsächlicher Zahl diagnostischer Anforderungen (10 je Kompetenz).
- Single Choice exakt; nachvollziehbare Teilpunkte bei Mehrfachauswahl; falsche Zusatzwahl reduziert Punkte.
- Nur bestätigte Entscheidungen zählen. Bereits bestätigte Fehler bleiben bei Korrektur als einmaliger Abzug sichtbar.
- Physische Auftragsauswahl und klinische Abdeckung anhand der vorhandenen Methodenregeln und Missing-Tests-Logik.
- Sinnvolle Alternativen und geplante Reflex-/Wiederholungsuntersuchungen werden nicht als Fehler bestraft.
- Mehrstufig: Punkte-Maximum wächst mit den bestätigten Entscheidungen. Noch nicht bearbeitete Runden zählen nicht als falsch.
- Abschluss: alle erwarteten Entscheidungen, auch nicht ausgefüllte, zählen.
- Kritische Fehler: höchstens 55 %, separater kritischer Status; keine mehrfachen oder reihenfolgeabhängigen Cap-Abzüge.
- Rohpunkte und gewertete Punkte getrennt; zentrale Anzeige, Bericht, Kurs und Export nutzen dieselbe Berechnung.
- Bestehende Kursdaten bleiben erhalten. Neue Resultate tragen scoring_version=decision-scoring-72.
  Kursdurchschnitt bleibt Mittelwert abgeschlossener Fall-Prozentwerte; Kursbericht zeigt frühere/neue Score-Versionen.

Änderungsumfang:
Eine neue zentrale Datei. Zehn abgeschottete Planspiel-Runtimes delegieren ausschließlich ihre Scoreberechnung
und (bei neuen Flagships) den Auftrags-Teilscore; die dort hinterlegten Karten, Lösungen, Gates,
Assets und Navigationspfade bleiben identisch. index.html enthält nur den Script-Verweis
und die Kennzeichnung der neu gespeicherten Scoring-Version.

Automatisierte Prüfung (Node-VM, DOM-Testdouble, keine echte Browser-/Gerätevalidierung):
- 264/264 Standardprüfungen, 96 Fälle / 35 Signature / 6 Kurse unverändert, keine Boot-/Runtimefehler.
- 86 normale/spezielle Standardfälle: 86 optimale Lösungsvorstufen exakt 100 %, alle 86 Varianten mit einer falschen Gate-Antwort unter 100 %.
- 10 mehrstufige Planspiele über deren echte Gate-/Auftrags-/Navigationsfunktionen vollständig durchgespielt:
  1601 Assertions, jeweils optimale und fehlerhafte Lösung, dynamischer Nenner, keine Draft-Wertung.
- 41 reguläre physische Auftragswege über DOT64-Auftragsschein: 41/41 vollständig und 100 %.
- Ursprünglicher zweistufiger Ovarialfall über echten Auftrags- und Gatepfad: 100 % nach Runde 1 und am Ende.
- 204 zusätzliche Assertions für zulässigen PAN-Alternativweg im Lungen-Planspiel.
- 22 gezielte Randprüfungen: Draft-Korrektur, falsche Methode, persistente klinische Sicherheitsgrenze,
  einmalige unplanmäßige Nachforderung, geplante Reflexe, falsche LAB/RES-Zusatzwahl,
  alte Kurswerte unverändert, neue Versionierung, konsistenter Kursmittelwert und Bericht.

Die fachlichen Inhalte wurden nicht neu geschrieben. Der Praxistest auf Fabians lokalem Windows/Edge bleibt wichtig.
