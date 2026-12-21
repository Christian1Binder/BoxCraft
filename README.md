# BoxCraft 3D · 1.3

[BoxCraft online öffnen](https://christian1binder.github.io/BoxCraft/)

BoxCraft entwirft offene Organizer nach Maß. Die Vorschau und der STL-Export verwenden dieselben Dreiecke. Alle Berechnungen laufen lokal im Browser.

## Badablage mit fünf Fächern

[Vorlage direkt öffnen](https://christian1binder.github.io/BoxCraft/#badablage) oder **Badablage · 5 Fächer** im Menü auswählen. Die Beispielmaße sind frei gewählt. Die Außenmaße betragen rund 209,52 × 68,32 × 54 mm.

- **Fächer** → **Breiten ändern oder Fach unterteilen** → **Unterteilen** teilt eine Spalte in ein vorderes und ein bis zwölf hintere Fächer. Die Tiefe vorne und die Anzahl hinten sind einstellbar. Die berechneten Innenmaße stehen darunter. In der Vorlage sind das hinten je 21,2 × 21,4 mm. **Vereinen** entfernt diese Unterteilung.
- **Muster** → **Rundrippen** führt die Rippen um die Ecken. Musterabstand, Relief und Höhe der beiden Abschlussleisten sind einstellbar. Auch eine schräge Oberkante ist möglich.
- **Glatte Rückseite für Klebestreifen** unter **Muster** hält den geraden Teil der Rückwand frei. **Ansehen** dreht das Modell zur Rückseite. Die Vorlage bietet rund 189,52 × 53,2 mm ebene Fläche. Für eine frei stehende Variante mit umlaufenden Rippen das Häkchen entfernen.
- Die neuen Einstellungen werden in der Projektdatei gespeichert. Projekte mit Unterteilungen oder Klebefläche in BoxCraft 1.3 oder neuer bearbeiten. Ältere Versionen kennen diese Optionen nicht.

Die Vorlage wurde in Bambu Studio 02.09.02.65 für den P1S mit Bambu PLA Basic, 0,4-mm-Düse und 0,20-mm-Schichten ohne Stützen geslicet. Die Schätzung beträgt 123,95 g und 3 h 18 min. Ein physischer Druck sowie Klebe- und Belastungstests stehen aus.

## Loslegen

[Projekt als ZIP herunterladen](https://github.com/Christian1Binder/BoxCraft/archive/refs/heads/main.zip), entpacken und `index.html` im Browser öffnen. Die HTML-Datei funktioniert auch einzeln. Für die App sind weder Installation noch Anmeldung oder Internetzugang erforderlich.

1. Oben den **Drucker** auswählen und unter **Entwurf** eine Vorlage wählen. Die Reihen beginnen vorne. Breite und Tiefe sind freie Innenmaße in Millimetern. Pro Reihe lassen sich die Breiten auch einzeln ändern.
2. Unter **Form** die Höhen vorne und hinten setzen. Gleiche Werte ergeben eine waagerechte Oberkante. Große Außenradien können die Grundfläche vergrößern.
3. Unter **Muster** zwischen Glatt, Rillen, Wellen, Rauten, Querlinien, Muscheln, Plissee, Drall und Rundrippen wählen. Das Relief zählt zu den Außenmaßen.
4. Unter **Druck** die Düse und Schichthöhe einstellen. Den Rand pro Seite einstellen und die Platzierung in der Plattenvorschau prüfen.
5. Als STL exportieren und im Slicer kontrollieren. Für die spätere Bearbeitung das Projekt als JSON speichern.

Das **Bildstudio** erzeugt einzelne PNGs im Format 4:3, 3:4, 1:1 oder 16:9. Das **Modellpaket** enthält STL, JSON, drei automatisch eingepasste Renderings, deutsche und englische Texte mit Tags und Hashtags sowie eine MakerWorld-Checkliste. Renderings als solche kennzeichnen und eigene Fotos des Drucks ergänzen. Ein Druckprofil muss im Slicer erstellt werden.

### Bedienung und Kompatibilität

- Ziehen dreht, das Mausrad oder zwei Finger zoomen. Mit fokussierter Vorschau funktionieren die Pfeiltasten, Plus und Minus. Die Taste 0 setzt die Kamera zurück.
- Strg bzw. ⌘ mit Z macht Änderungen rückgängig, mit Umschalt und Z wird wiederholt. Strg bzw. ⌘ mit S speichert das Projekt.
- Projekte aus Fachform 1.0 öffnen in der ursprünglichen Geometrie. Die Druckoptimierung lässt sich nachträglich einschalten. Neue Muster verwenden die optimierte Geometrie.

## Druckgeometrie

Die Unterkante verbindet eine Rundung mit einer tangential anschließenden Fase. An der Außenwand begrenzt BoxCraft den Zuwachs des Reliefs von unten nach oben. Der interne Grenzwert pro Millimeter Höhe ist das Minimum aus 0,78 mm und 0,42 × Düsendurchmesser / Schichthöhe in mm. Das entspricht maximal rund 38° zur Senkrechten. Das ist eine konstruktive Zielgröße, keine universelle Druckgrenze. Gemessen wird an den nach unten gerichteten Dreiecken ohne die Auflagefläche. Im Originalmodus können größere Winkel vorkommen.

### Druckplatte und Exportgrenzen ab Version 1.2

Die Druckerauswahl speichert BoxCraft zusammen mit dem freien Rand im aktuellen Browser, sofern lokales Speichern erlaubt ist. Beim ersten Start ist der P1S mit 3 mm Rand pro Seite voreingestellt. Der Rand ist eine frei wählbare Reserve. Ein Projektwechsel ändert die Druckerwahl nicht.

Unter **Druck → Profil einlesen** lässt sich das Modell aus einer Bambu-Studio-Projektdatei (.3mf bis 40 MB) oder aus einem Maschinenprofil (.json bis 1 MB) übernehmen. BoxCraft liest den Modellnamen lokal aus und verwendet anschließend die hinterlegten Standardmaße. Eigene Profiländerungen und Slicer-Einstellungen werden nicht übernommen. Es gibt keine Netzwerkverbindung zum Drucker.

Die Prüfung nutzt das umschließende Rechteck inklusive Relief bei 0° und 90°. BoxCraft zieht den eingestellten Rand auch an den Sperrflächen ab. Bei notwendiger Drehung oder Verschiebung zeigt die App die Platzierung für den Slicer an. Die STL behält ihre ursprüngliche Orientierung. Ist das Modell zu groß, sind STL und Modell-ZIP gesperrt. Entwurf, Projektdatei, Bilder und Texte bleiben verfügbar.

- **P1S, P1P, X1, X1 Carbon und X1E** haben im verwendeten Profil 256 × 256 mm Grundfläche, 250 mm Höhe und eine Sperrzone von 18 × 28 mm vorne links. Bei 3 mm Rand bleiben 232 × 250 mm oder 250 × 222 mm. Drehen ist möglich.
- **A1** bietet 256 × 256 × 256 mm, **A1 mini** 180 × 180 × 180 mm. Mit 3 mm Rand ist die nutzbare Fläche 250 × 250 mm bzw. 174 × 174 mm.
- Weitere Profile sind P2S, P3C, A2L, H2S, H2D, H2D Pro, H2C, H3C und X2D. Die App berücksichtigt ausgewiesene Sperrbereiche sowie vorsorglich die im Profil unter `wrapping_exclude_area` hinterlegten Bereiche. Bei mehreren Düsenflächen zählt deren Schnittmenge mit der kleinsten gemeinsamen Höhe.

Grundlage sind die 0,4-mm-Maschinenprofile aus Bambu Studio 02.09.02.65. Brim, Reinigungsturm, zusätzliche Objekte und die genaue Platzierung immer im Slicer prüfen. Die automatisierten Geometrie- und Plattentests laufen mit `node test.cjs` im Projektordner.

## Vergleich in Bambu Studio

Bambu Studio 02.09.02.65 auf macOS, P1S mit 0,4-mm-Düse, Bambu PLA Basic, 0,20 mm Standard, zwei Wandlinien, 15 % Füllung, Stützen ausgeschaltet. Modellgrundlage ist die Studio-Vorlage mit zwölf Fächern. Die Zahlen sind Slicer-Schätzungen inklusive Vorbereitungszeit. Es wurde kein physischer Druck ausgeführt.

| Oberfläche | Filament | Gesamtzeit |
| --- | ---: | ---: |
| Fachform 1.0 · Rillen | 178,79 g | 5 h 37 min |
| BoxCraft · Glatt | 157,55 g | 4 h 34 min |
| BoxCraft · Rillen | 157,97 g | 5 h 26 min |
| BoxCraft · Wellen | 157,32 g | 5 h 32 min |
| BoxCraft · Rauten | 155,77 g | 5 h 14 min |
| BoxCraft · Querlinien | 156,24 g | 4 h 41 min |
| BoxCraft · Muscheln | 153,91 g | 4 h 54 min |
| BoxCraft · Plissee | 153,91 g | 5 h 09 min |
| BoxCraft · Drall | 157,63 g | 5 h 26 min |

Die neue Studio-Vorlage behält die Fachöffnungen und die vordere und hintere Höhe bei. Geändert wurden auch Wandstärken, Boden, Radien und Relief. Der Unterschied zum Vorgänger umfasst alle diese Änderungen. Die tatsächliche Druckqualität hängt unter anderem von Filament, Kühlung, Geschwindigkeit und Ausrichtung ab.

## Grundlagen

- [Prusa Knowledge Base – Konstruktion für den 3D-Druck](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135)
- [Prusa Knowledge Base – Brücken und Kühlung](https://help.prusa3d.com/article/poor-bridging_1802)
- [Houzz – Designtrends 2026](https://www.houzz.com/magazine/8-design-trends-emerging-in-2026-stsetivw-vs~185246097)
- [MakerWorld – Hinweise zu Fotos gedruckter Modelle](https://forum.bambulab.com/t/model-not-appearing-on-mw-and-photo-requirement-gone/219990/10)

Die eingebettete ZIP-Bibliothek fflate 0.8.2 enthält ihren MIT-Lizenzhinweis in der HTML-Datei.
