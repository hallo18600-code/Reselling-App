# Resell-Studio

Web-App für Vinted-Reselling. Läuft direkt im Browser, am Handy und am PC, ohne Installation.

**Öffnen:** https://hallo18600-code.github.io/Reselling-App/

## Funktionen (alles kostenlos)

- Hintergrund entfernen: KI läuft direkt auf deinem Gerät
- 16 Hintergründe mit Live-Vorschau: Weiß, Creme, Studio, Leinen, Holz, Beton, Raum, Farben, eigenes Foto
- Export in 4K (2160 × 2700 bei 4:5) oder HD, Auto-Verbessern, Helligkeit, Kontrast, Schärfe
- Alle Fotos mit einem Knopf sichern (am Handy direkt in die Fotos)
- Tragebild: Person aus deinem Foto zieht Oberteil oder Jacke an (Gratis-KI IDM-VTON auf Hugging Face)
- Anzeigentext: Titel, Beschreibung, Hashtags, Preis-Schätzung (Gratis-KI Google Gemini) oder Vorlage ohne KI, kopieren oder als Datei sichern
- „Neues Teil“ setzt alles für die nächste Anzeige zurück, das Personenfoto bleibt gespeichert

Gratis-Keys trägst du in der App unter **Einstellungen** ein (bleiben nur auf deinem Gerät):
- Google-Key für den KI-Text: https://aistudio.google.com/apikey
- Optional Hugging-Face-Token für mehr Tragebilder pro Tag: https://huggingface.co/settings/tokens

Optional und kostenpflichtig: fal.ai-Key für schnellere Profi-Tragebilder, auch für Hosen und Kleider.

## Technik

Eine einzige `index.html` ohne Build-Schritt. Freisteller: ISNet-Modell (`model/`, aus `@imgly/background-removal-node`, AGPL-3.0) mit `onnxruntime-web` 1.17.3, alles lokal im Browser. Tragebild über `@gradio/client` 2.7.2 (`vendor/gradio`). Am Handy aufs Homescreen legen: Teilen → „Zum Home-Bildschirm“.
