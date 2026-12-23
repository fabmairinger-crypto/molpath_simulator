MOLPATH Simulator – DOT71a Hotfix
Basis: DOT71.
ZIP entpacken und NUR v250b_home_screen.js sowie molpath_tutorial_dot71.html
im vorhandenen Simulator-Hauptordner ersetzen.

Korrektur: Das isolierte Tutorial enthält jetzt Skript, Styles und Logo vollständig
in derselben HTML-Datei. Keine relativen Ressourcen im sandboxed iframe, damit
der direkte Browserstart via file:// unter Windows nicht an der Ressourcenblockade scheitert.
Die bisher separaten tutorial_dot71.js und tutorial_dot71.css dürfen liegen bleiben;
die HTML-Datei referenziert sie nicht mehr. Die 31 Schritte und das Sandbox-Konzept
sind unverändert. Ein zusätzlicher Notausstieg bleibt sichtbar, bis das Tutorial startbereit ist.
Die Tutorial-Kachel auf dem Home Screen ist blau hervorgehoben.

QA: Integrierter Quellcode entspricht dem bereits geprüften DOT71-Tutorial
(abgesehen von eingebettetem Logo und Bereitschaftsmeldung). JS-Syntax und
vollständige Einbettung geprüft. Lokalen Edge/Windows-Praxistest bitte erneut durchführen.
Keine Änderungen an Fällen, Kursdaten, Score oder Release-Version.
