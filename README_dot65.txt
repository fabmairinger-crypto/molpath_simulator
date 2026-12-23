MOLPATH Simulator – RC2 A6.16 dot65
Basis: dot64 auf Git main (index.html Git-Blob 2b0a7650a8eebfa681db299b61565a8ea1e593a7).

Einbau:
1. ZIP entpacken.
2. Ausschließlich index.html im bestehenden dot64-Projekt ersetzen.
3. Lokal im Browser öffnen und für einen neuen Fall oder nach "Fall zurücksetzen" ausprobieren.
4. Erst nach Freigabe den einzelnen index.html in Git übernehmen.
Keine anderen Dateien löschen, keine Assets, Daten oder neuen JS-Dateien kopieren.

Änderungen:
- "Weiter" am regulären Clinical-Reasoning-Gate ist sichtbar ausgegraut und technisch deaktiviert, bis das Gate tatsächlich abgeschlossen ist.
- Nach Abschluss wird "Weiter" hervorgehoben. Im Dozentenmodus bleibt die bisherige Ausnahme erhalten.
- Antwortoptionen der regulären Gates, LAB- und RES-Fragen werden unabhängig voneinander pro Fallversuch gemischt.
- Die Reihenfolge bleibt bei Wiederanzeige, Antwortauswahl und Sprachwechsel innerhalb desselben Versuchs stabil. Neuer Fall oder Zurücksetzen = neue Ziehung.
- Bestehende Zufallslogik der sechs mehrstufigen Spezialfälle bleibt unverändert.
- Auftragsschein, klinische Falltexte, Assets, Scoreberechnung, Methodenlogik, Fragefolge, Reihenfolge bewusst strukturierter Prozessschritte und Abschlusschecklisten bleiben unverändert.

QA: 254/254 Standardprüfungen, 1715/1715 gezielte Prüfungen über die regulären Fälle und Auswahl-Renderpfade, 116/116 Spezialfall-/Callback-/Sprachwechselprüfungen. Alle tatsächlichen JS-Quellen in Node VM mit DOM-Testdouble geladen. Kein realer visueller Browsertest (Chromium-Binärdatei nicht verfügbar).
