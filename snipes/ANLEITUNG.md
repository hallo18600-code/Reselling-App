# Snipes in der App anzeigen (einmal einrichten, kostenlos, ca. 10 Minuten)

Die App zeigt im Tab **🎯 Snipes** alles an, was dein Snipe-Bot in deinen Discord-Kanal schickt.
Dafür brauchst du zwei Dinge: einen eigenen kleinen „Lese-Bot“ für Discord und eine kostenlose Verbindung bei Cloudflare.
Der geheime Bot-Schlüssel liegt nur bei Cloudflare, nie in der App.

## Teil 1: Lese-Bot in Discord anlegen

1. Am PC öffnen: https://discord.com/developers/applications und mit deinem Discord-Konto anmelden.
2. Oben rechts **New Application** → Name z. B. `Resell Studio` → Haken setzen → **Create**.
3. Links auf **Bot**.
   - Auf **Reset Token** tippen → **Yes, do it!** → den langen Token **kopieren** und kurz irgendwo sicher ablegen (brauchst du gleich).
   - Weiter unten **Message Content Intent** einschalten (wichtig, sonst sieht der Bot keine Inhalte) → **Save Changes**.
4. Links auf **OAuth2** → **URL Generator**.
   - Bei Scopes: **bot** anhaken.
   - Bei Bot Permissions: **View Channels** und **Read Message History** anhaken.
   - Unten den Link kopieren, im Browser öffnen, deinen Server wählen → **Autorisieren**.
5. Kanal-ID holen: In Discord unter Einstellungen → Erweitert → **Entwicklermodus** einschalten.
   Dann Rechtsklick (am Handy: lange drücken) auf den Snipe-Kanal → **Kanal-ID kopieren**.

## Teil 2: Kostenlose Verbindung bei Cloudflare

1. Öffnen: https://dash.cloudflare.com/sign-up und kostenlos registrieren.
2. Links **Workers & Pages** (bzw. **Compute → Workers**) → **Create** → **Create Worker** (Vorlage „Hello World“).
3. Name: `resell-snipes` → **Deploy**.
4. **Edit code** → alles im Editor löschen → den kompletten Inhalt von
   [`snipes/worker.js`](https://github.com/hallo18600-code/Reselling-App/blob/main/snipes/worker.js) einfügen → **Deploy**.
5. Zurück zum Worker → **Settings** → **Variables and Secrets** → **Add**:
   | Typ | Name | Wert |
   |---|---|---|
   | Secret | `DISCORD_TOKEN` | der Bot-Token aus Teil 1 |
   | Text | `CHANNEL_IDS` | die Kanal-ID (mehrere Kanäle mit Komma trennen) |
   | Secret | `APP_KEY` | ein Passwort, das du dir ausdenkst |
   → **Deploy** / speichern.
6. Oben steht die Adresse deines Workers, z. B. `https://resell-snipes.deinname.workers.dev`.

## Teil 3: In der App verbinden

App öffnen → Tab **🎯 Snipes** → Worker-Adresse und dein App-Passwort eintragen → **Verbinden**.
Jeder, der die App nutzen soll, trägt dieselbe Adresse und dasselbe Passwort ein.

## Gut zu wissen

- Kostenlos: Cloudflare erlaubt 100.000 Abrufe pro Tag. Die App fragt alle 15 Sekunden, nur solange sie offen ist.
- **Gekauft** trägt den Fund mit Einkaufspreis direkt in die Buchhaltung ein (mit Artikelnummer).
- Fehlermeldung „Der Bot darf den Kanal nicht lesen“: Der Lese-Bot braucht im Kanal die Rechte *Kanal ansehen* und *Nachrichtenverlauf lesen*.
- Fehlermeldung „Discord lehnt den Bot-Token ab“: Token in Teil 1 neu erzeugen und bei Cloudflare ersetzen.
