# BoxCraft 3D

BoxCraft entwirft offene Organizer nach Maß. Die Vorschau und der STL-Export verwenden dieselben Dreiecke. Alle Berechnungen laufen lokal im Browser.

## Loslegen

[Projekt als ZIP herunterladen](https://github.com/Christian1Binder/BoxCraft/archive/refs/heads/main.zip), entpacken und `index.html` im Browser öffnen. Die HTML-Datei funktioniert auch einzeln. Für die App sind weder Installation noch Anmeldung oder Internetzugang erforderlich.

1. Unter **Entwurf** eine Vorlage wählen. Die Reihen beginnen vorne. Breite und Tiefe sind freie Innenmaße in Millimetern. Pro Reihe lassen sich die Breiten auch einzeln ändern.
2. Unter **Form** die Höhen vorne und hinten setzen. Gleiche Werte ergeben eine waagerechte Oberkante. Große Außenradien können die Grundfläche vergrößern.
3. Unter **Muster** zwischen Glatt, Rillen, Wellen, Rauten, Querlinien, Muscheln, Plissee und Drall wählen. Das Relief zählt zu den Außenmaßen.
4. Unter **Druck** die Düse und Schichthöhe einstellen. Hinweise zu Überhängen, Wandstärken und Platz auf einem Bambu Lab P1S prüfen.
5. Als STL exportieren und im Slicer kontrollieren. Für die spätere Bearbeitung das Projekt als JSON speichern.

Das **Bildstudio** erzeugt einzelne PNGs im Format 4:3, 3:4, 1:1 oder 16:9. Das **Modellpaket** enthält STL, JSON, drei automatisch eingepasste Renderings, deutsche und englische Texte mit Tags und Hashtags sowie eine MakerWorld-Checkliste. Renderings als solche kennzeichnen und eigene Fotos des Drucks ergänzen. Ein Druckprofil muss im Slicer erstellt werden.

### Bedienung und Kompatibilität

- Ziehen dreht, das Mausrad oder zwei Finger zoomen. Mit fokussierter Vorschau funktionieren die Pfeiltasten, Plus und Minus. Die Taste 0 setzt die Kamera zurück.
- Strg bzw. ⌘ mit Z macht Änderungen rückgängig, mit Umschalt und Z wird wiederholt. Strg bzw. ⌘ mit S speichert das Projekt.
- Projekte aus Fachform 1.0 öffnen in der ursprünglichen Geometrie. Die Druckoptimierung lässt sich nachträglich einschalten. Neue Muster verwenden die optimierte Geometrie.

## Druckgeometrie

Die Unterkante verbindet eine Rundung mit einer tangential anschließenden Fase. An der Außenwand begrenzt BoxCraft den Zuwachs des Reliefs von unten nach oben. Der interne Grenzwert pro Millimeter Höhe ist das Minimum aus 0,78 mm und 0,42 × Düsendurchmesser / Schichthöhe in mm. Das entspricht maximal rund 38° zur Senkrechten. Das ist eine konstruktive Zielgröße, keine universelle Druckgrenze. Gemessen wird an den nach unten gerichteten Dreiecken ohne die Auflagefläche. Im Originalmodus können größere Winkel vorkommen.

Die Bauraumprüfung berücksichtigt die achsparallelen Außenmaße, beide um 90° versetzten Ausrichtungen, eine Fläche von 256 × 256 mm, die 18 × 28 mm große Sperrzone vorne links und 250 mm Profilhöhe. Das sind die Werte des für die Tests verwendeten P1S-Profils. Brim, weitere Objekte und Reinigungsturm benötigen zusätzlichen Platz.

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
