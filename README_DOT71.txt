MOLPATH Simulator – DOT71
Home Screen / geführtes Tutorial / v2.6.0-rc2

Basis: funktionierende DOT70.
ZIP entpacken und alle fünf App-Dateien direkt in den Simulator-Hauptordner kopieren.
Zwei vorhandene Dateien ersetzen: v250b_home_screen.js, molpath_version.js.
Drei neue Dateien daneben ablegen: molpath_tutorial_dot71.html, tutorial_dot71.js, tutorial_dot71.css.
index.html, Fälle, Assets, Scores und vorhandene Kursdaten bleiben unverändert.
README ist nur zur Information; muss nicht in Git hochgeladen werden.

Startseite: FOM unter den vier Karten, aktualisierte Patchnotes, zentraler Release-Candidate-Stand rc2.
Geführtes Tutorial: 31 interaktive Schritte in drei einzeln startbaren Abschnitten,
Spotlight und Abdunklung, kurze kontextbezogene Hinweise, zurück / Abschnitte / jederzeit beenden.
Kleiner isolierter Übungsfall mit Auftragsschein.
Keine Änderung an realen Lernständen, Scores, Einstellungen oder Kursdaten.
Berichts- und Exportaktionen werden im Tutorial demonstriert, ohne echte Datei zu erzeugen.
Abgeschlossene echte Kursfälle werden lokal im Browser gespeichert; keine geräteübergreifende Synchronisierung.
DE/EN: neues interaktives Tutorial. Andere 9 Sprachen behalten bis zur vereinbarten Spracherweiterung das vorhandene lokalisierte Tutorial; Patchnotes sind in allen 11 Sprachen aktualisiert.

QA: 264/264 Standard-Runtimeprüfungen, 100 gezielte Tutorial-Assertions (DE/EN einschließlich
beider Full walkthroughs, Kapitelsprung, Rücknavigation und Abbruch), 19 Home-/Isolationstests.
Node-VM mit DOM-Testdouble, kein echter Browser-Layouttest: Chromium-Binärdatei nicht verfügbar.
Bitte im Praxistest insbesondere Spotlight/Tooltip-Position auf Desktop und Touchscreen überprüfen.
