# MOLPATH · MTB_PROST_001 · RC2 A6.16

**Dieser Patch ist für das Original A6.16 oder den zuvor gelieferten dot02 auf A6.16.**
Kein vollständiger Simulator. Keine Änderungen anderer Fälle, kein neues Signature-Label.

## Einspielen

1. ZIP entpacken. Den **Inhalt** auf die Ebene kopieren, auf der schon die `index.html` liegt. Den Ordner `assets` **zusammenführen**, nicht den vorhandenen Ordner löschen. Die ZIP-Datei selbst gehört nicht ins Repository.
2. Auf GitHub die Dateien und den Ordner `assets` gemeinsam unter **Add file → Upload files** hochladen und in **einem Commit** speichern. Damit werden der alte dot02-Einstieg und seine drei Änderungen an gemeinsamen Basisdateien ersetzt. Die alten dot02-Ausgabedateien dürfen liegen bleiben: Die neue `index.html` lädt sie nicht.
3. Neu laden. **Signature-Filter ausschalten**, nach `MTB_PROST_001` suchen. Der Fall ist weiterhin ein regulärer Fall.

**Wichtig:** Nicht über einen eigenen, davon abweichenden neuen Entwicklungsstand kopieren. Der beim Bau gelesene GitHub-Stand hatte genau die dot02-Dateiversionen von `index.html` und den drei Basisdateien. `SHA256_DATEIEN.txt` listet den Inhalt dieses ZIPs.

## Was geändert ist

- `index.html`: eine neue Skripteinbindung; Basis ist die unveränderte A6.16-Fassung ohne dot02.
- `mtb_prost_001_a616.js`: Fall-spezifische Anzeige und Befundkorrektur. Die HRR-Befundzeile behauptet nicht mehr, MMR-IHC und MSI seien unauffällig. Ein Teilbefund beurteilt nur die tatsächlich ausgewiesenen Untersuchungen. Der Lehr-Debrief mit der vollständigen Musterlösung bleibt im MTB nach Abschluss, statt im Bericht wie ein erhobener Befund zu erscheinen.
- Acht freigegebene Ansichten. Der LIMS-Wortlaut beschreibt **Materialeignung**. MSI kommt ohne NGS-Ansicht, wenn nur das unspezifizierte PCR/NGS-Verfahren oder beide Pfade gewählt wurden. Befundabbildungen erscheinen erst nach dem entsprechenden Lauf. Der Vollbefund im MTB erscheint erst nach Abschluss mit vollständigem Befundpaket. Keine echte Patientenprobe oder Rohdaten in den Bildern.
- `rc2_A4b_canonical_cases_lossless.js`, `rc2_A6_canonical_integration.js`, `v250b_signature_taxonomy_freeze.js`: bitgenau aus A6.16 übernommen, damit die Änderungen des alten dot02 nicht aktiv bleiben. Sie sind keine neuen Änderungen am Basissystem.

Unverändert: Fallgeschichte, 4 Pflichtfragen mit allen Antwortoptionen, Methodenauswahl, TAT und Schnittbudget, Bewertung, 30 Signature-Fälle. Die alte Angabe 12 Schnitte im Text bei 16 im Simulator ist weiterhin nicht Teil dieses Patches.

Separater Altbefund: In der ukrainischen Fallakte ist ein fremder Falltext hinterlegt. Das ist nicht Teil dieser Korrektur. Die auf diesem Patch beruhenden Befundkorrekturen wurden hingegen für alle 11 vorhandenen Sprachen geprüft.

## Kurzer Test

- Nur HRR anfordern → keine Aussage über pMMR oder MSS im Befund.
- Nur MMR-IHC anfordern → pMMR, kein BRCA2-Befund.
- Nur den MSI-Einzeltest anfordern → MSS, keine NGS-Messgrafik.
- Vollständigen Pfad abschließen → integrierter Vollbefund erst im abgeschlossenen MTB; Keimbahnstatus offen.
