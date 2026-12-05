# Resell-Studio

Web-App für Vinted-Reselling. Läuft direkt im Browser, am Handy und am PC, ohne Installation.

**Öffnen:** https://hallo18600-code.github.io/Reselling-App/

## So geht's

1. Fotos vom Teil hinzufügen
2. Hintergrund antippen (Teppich, Beton, Holz, Marmor)
3. Tragebild antippen: Mann oder Frau, eine Vorlage, ein eigenes Foto oder „Ohne Tragebild“
2. Hintergrund wählen: Beton, Studio, Holz oder Leinen
3. „4K-Fotos erstellen“ drücken
4. „Alle in Fotos sichern“ und den fertigen Anzeigentext kopieren

Fotos kommen immer in 4K (2160 × 2700, 4:5).

## Kosten

Kostenlos. Mit einem Gratis-Gemini-Key (Einstellungen) schreibt die KI den Anzeigentext. Wenn Google für diesen Key Bild-Kontingent freigibt, macht Gemini auch die Fotos und Tragebilder; ist das Limit erreicht oder gibt es keins, arbeitet die App automatisch kostenlos auf dem Gerät weiter. Ohne aktivierte Abrechnung bei Google kann nichts berechnet werden.

## Technik

Eine einzige `index.html` ohne Build-Schritt. Freisteller: ISNet-Modell (`model/`, aus `@imgly/background-removal-node`, AGPL-3.0) mit `onnxruntime-web` 1.17.3, alles lokal im Browser. Am Handy aufs Homescreen legen: Teilen → „Zum Home-Bildschirm“.

## Tragebilder kostenlos

Die kostenlosen Anprobe-Modelle (FitDiT, Leffa, IDM-VTON) waren zu langsam und zu ungenau. Die beste kostenlose Qualität liefert die Gemini-App (Nano Banana). Die App bereitet Person und freigestelltes Teil vor und kopiert die passende Anweisung. In Gemini beide Bilder wählen, einfügen, senden. Mit aktivierter Abrechnung beim Gemini-Key läuft es direkt in der App (ca. 4 Cent pro Bild).
