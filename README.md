# Resell-Studio

Web-App für Vinted-Reselling. Läuft direkt im Browser, am Handy und am PC, ohne Installation.

**Öffnen:** https://hallo18600-code.github.io/Reselling-App/

## Funktionen

| Funktion | Kosten |
|---|---|
| Hintergrund entfernen (KI läuft auf deinem Gerät) | kostenlos |
| 15 Hintergründe: Weiß, Creme, Studio, Leinen, Holz, Beton, Raum, Farben, eigenes Foto | kostenlos |
| Export in 4K (2160 × 2700 bei 4:5) oder HD, Helligkeit, Kontrast, Schärfe | kostenlos |
| Alle Fotos mit einem Knopf sichern (am Handy direkt in die Fotos) | kostenlos |
| Titel, Beschreibung, Hashtags als Vorlage, Kopieren und als Text-Datei sichern | kostenlos |
| Tragebild: Person aus deinem Foto zieht das Teil an (FASHN-KI über fal.ai) + KI-Upscale | ca. 7–8 Cent pro Bild |
| Anzeigentext mit Claude (schaut sich die Fotos an, schätzt Preis und Kategorie) | ca. 1 Cent pro Anzeige |

Die API-Keys trägst du in der App unter **Einstellungen** ein. Sie bleiben nur auf deinem Gerät.

- fal.ai-Key: https://fal.ai/dashboard/keys
- Claude-Key: https://console.anthropic.com/settings/keys

## Technik

Eine einzige `index.html` ohne Build-Schritt. Freisteller: ISNet-Modell (`model/`, aus `@imgly/background-removal-node`, AGPL-3.0) mit `onnxruntime-web` 1.17.3, alles lokal im Browser. Am Handy aufs Homescreen legen: Teilen → „Zum Home-Bildschirm“.
