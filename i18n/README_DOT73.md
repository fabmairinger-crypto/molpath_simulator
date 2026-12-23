# MOLPATH: Sprachbasis DOT73

Basis: v2.6.0-rc2, DOT72a (96 Fälle, 35 Signature-Fälle, 6 Kurse).

## Einbau
Die Dateien aus diesem Patch mit ihrer Ordnerstruktur in den bisherigen Simulator kopieren.
Keine Fall-, Score-, Asset- oder Kursdateien austauschen. Keine bestehenden Sprachen entfernen.
Das JSON-Inventar ist eine Arbeitsdatei für die Übersetzung, kein beim Start geladener Datenbestand.

## Textautorität
- Deutsch bleibt die unveränderte Quellsprache.
- Bestehende Locale-Dateien und Legacy-Übersetzungen bleiben erhalten.
- Neu geprüfte Übersetzungen können über die gemeinsame, additive Schnittstelle registriert werden.
- Ein Eintrag ist an den exakten Ausgangstext gebunden. Änderungen des deutschen Texts führen nicht zur stillen Verwendung einer veralteten Übersetzung.
- Mechanische IDs, Antwortschlüssel, Test-IDs, Zahlen, Einheiten, Befundwerte, Scoring, Daten und Asset-Pfade sind keine Übersetzungsziele.

## Katalogarbeit
i18n/catalog_source_dot73.json enthält Kandidaten aus strukturierten Datensätzen, aktuellen Renderer-Texten, Expert-Karten, Auftragsschein, Tutorial, Scoring und vorhandenen Sprach-Namespaces. Es enthält auch beobachtete dynamische Texte und ältere, möglicherweise nicht mehr sichtbare Einträge. Diese sind bei der nächsten Übersetzungsrunde zu konsolidieren; die Kandidatenzahl ist keine Anzahl verifizierter Sprachfehler. Originalbilder sind nicht enthalten und werden nicht verändert.

Jede Zeile enthält [ID, Quelltext, Gruppen, Anzahl Verweise, Kontextbeispiele, vorhandene Übersetzungskandidaten]. Die ID ist ein SHA-256-Präfix des exakten Texts in UTF-8. Kandidaten sind vorhandene Texte, keine neu freigegebenen Übersetzungen. Kurze Fachbegriffe und unveränderliche Symbole können in allen Sprachen gleich bleiben.

## Schnittstelle für Folgepatches
`MolPathI18n.getLang()` und `MolPathI18n.currentLang()` liefern denselben registrierten Sprachcode.
`MolPathTextCatalog73.registerLocale('en', [[source, target], ...])` registriert überprüfte Übersetzungen. Sie greifen in der gemeinsamen Textauflösung und den abgelösten Präsentationsdatensätzen, nicht in der kanonischen Fallquelle.
`MolPathTextCatalog73.text(source, lang)` nutzt freigegebene Übersetzungen und bestehende Sprachschichten.
`MolPathI18n.translatePair(source, englishFallback, lang)` berücksichtigt die freigegebenen oder bestehenden Übersetzungen, ansonsten den vorgesehenen Fallback.
`MolPathTextCatalog73.audit(manifest, lang)` unterscheidet bestätigte Overlay-Einträge, bestehende exakte Wörterbucheinträge, identische Quellwerte, Kandidaten und offene Texte. Eine gleichbleibende oder fehlende Übersetzung ist zu prüfen, kein automatisches Fehlerurteil.

In DOT73 selbst werden keine neuen übersetzten Texte aktiv registriert. Die systematische DE/EN-Vervollständigung folgt separat.

## Prüfung
Mit Node aus dem Simulator-Hauptordner:
`node qa/catalog73_contract.js .`
Der isolierte Test verwendet ein DOM-Testmodell. Er testet alle Sprachcodes, Leserichtung, Katalog-Integrität, exakte Übersetzung, Platzhalter und atomare Registrierung, Abwesenheit kanonischer Änderungen sowie Rückkehr zur Quellsprache.
