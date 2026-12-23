MOLPATH Simulator – DOT69
Flagship 4 / 5: Viel Gewebe, wenig Tumor (MTB_COMPLEX_OVAR_001_v1_0)

Installation (Basis: funktionierende DOT68):
1. ZIP entpacken.
2. index.html, flagship_cases_dot69.js, flagship_runtime_dot69.js sowie den Ordner assets direkt in den vorhandenen Simulatorordner kopieren.
3. Bestehende Ordner zusammenführen; ausschließlich index.html ersetzen. Frühere DOT-Dateien nicht löschen.
4. App neu laden und in "Expert Level – Realitätsnahe komplexe Fälle" oder nach "Viel Gewebe, wenig Tumor" suchen.
5. Erst nach lokalem Test bei Git hochladen: die drei Dateien und assets/flagship_ovar_001/ (13 Dateien).
Keine zusätzliche Patch-Ordner-Ebene.

Inhalt:
20 Karten, 9 Entscheidungsgates, 5 Runden, 45–60 min geschätzte Lernzeit.
A3 bleibt No-Call; P1 ist ausdrücklich eine prätherapeutische Biopsie.
HRR und genomischer HRD-Assay getrennt auf P1; bereits durchgeführte Tests
sind grau. Eine sachgerechte parallele Anforderung wird akzeptiert.
RAD51C-VUS nicht therapieleitend; separate Keimbahndiagnostik.
GIS 57 = 22 LOH + 19 TAI + 16 LST; Cut-off 42 gilt für den simulierten Assay.
Alle Patientendaten, analytischen Werte und Bilder sind synthetische Lehrmaterialien.
Klinische Referenzen:
https://www.ncbi.nlm.nih.gov/clinvar/variation/246164/
https://www.ema.europa.eu/en/medicines/human/EPAR/lynparza

QA: 262/262 Standard-Runtimeprüfungen, 218 gezielte Assertions (korrekter
sequenzieller und paralleler Pfad mit 100 %, No-Call-Fehldeutung 55 %,
Gatesperren, Auftragsschein, Duplikatvermeidung, Bildpfade und Kurs).
Node-VM mit DOM-Testdouble; keine echte Browser-/Gerätevalidierung.
Kanonischer Bestand: 95 Fälle, 34 Signature, 6 Kurse, 4 Expert-Level-Fälle.
