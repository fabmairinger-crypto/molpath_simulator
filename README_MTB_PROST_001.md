# MOLPATH · RC2 A6.16 dot02 · MTB_PROST_001

Lokale Testversion für **einen** bestehenden Fall. Acht fallbezogene Ansichten, kein neuer Fall. **Signature Case** in der bestehenden Filterung; kein Flagship- oder Kursstatus. Im Simulator-Menü bleibt die bisherige globale Versionskennzeichnung stehen. Der Patch „Pilotfälle dot01“ wird nicht benötigt und ist nicht die Basis.

## Installation

1. Eine **Kopie** des funktionierenden A6.16-Ordners anlegen. Nicht über A6.17 oder den verworfenen dot01-Patch installieren. Die Basis-`index.html` hat SHA-256 `f564eea1b79c059a6da5725daccd65be4f15bcc1e86d3899a3c11deec9a7cbb8`. Unter PowerShell: `Get-FileHash .\index.html`.
2. Im ZIP liegen die Dateien auf derselben Ebene wie die bestehende `index.html`. ZIP-Inhalt in die **Kopie** übernehmen und Dateien gleichen Namens dort ersetzen. `assets` zusammenführen, nicht den vorhandenen Ordner löschen. Die `README` muss nicht mitkopiert werden.
3. Die Kopie wie gewohnt starten. In der Fallbibliothek nach `MTB_PROST_001` bzw. „Prostatakarzinom bei Progress“ suchen; der Fall erscheint nun auch im **Signature**-Filter.
4. Zum Rückbau die unveränderte A6.16-Kopie verwenden. Kein Git-Push, keine Änderungen an der Live-Version.

## Was ansehen?

- Auftrag → CT-Verlaufsbefund → H&E/Linien-IHC und Material. Der Auftrag lautet „Molekulare Untersuchung zur Therapieplanung. BRCA?“ und enthält keine Lernfrage. Die Teststrategie kommt vor dem Laborlauf; **58 % VAF** und Varianteninterpretation erst, wenn der NGS-Befund tatsächlich vorliegt.
- **HRR allein**: Variantenviewer, kein pMMR oder MSS. **MMR-IHC allein**: IHC-Ansicht, kein BRCA2 oder MSS. **Breites Panel**: NGS- und MSI-Ansicht, keine MMR-IHC. **Vollständiger Pfad**: getrennte Ansichten für HRR, MMR-IHC und MSI.
- Danach Rückfrage zur Familienanamnese und Auswahl der Weitergabe. Der LIS-Befund bleibt bei den erhobenen Daten. Empfehlung, erfolgte Testung und bestätigte Keimbahn sind unterschiedliche Dinge. In diesem Fall gibt es **keinen** Keimbahnbefund.
- Oberfläche auf Deutsch und Englisch. Die neue Fallakte nutzt in den übrigen Sprachen ausdrücklich Englisch als Rückfall; an den übrigen Fällen und ihrer Lokalisierung wurde nichts geändert.

Die acht Ansichten sind teils im Simulator gerenderte Formulare/Softwareansichten. Zwei KI-Illustrationen sind als **synthetisches Lehrmaterial, keine diagnostischen Präparate** gekennzeichnet. Die Fallakte und ihre zugehörigen Zahlen sind fiktiv. Die gewählte Beispieldarstellung der bekannten BRCA2-Variante ist separat in [ClinVar](https://www.ncbi.nlm.nih.gov/clinvar/variation/9322/) nachvollziehbar. Zur Trennung somatischer und konstitutioneller Testung: [ASCO-Leitlinie](https://pubmed.ncbi.nlm.nih.gov/39787437/). Der Simulator legt keine Therapie für reale Patienten fest.
