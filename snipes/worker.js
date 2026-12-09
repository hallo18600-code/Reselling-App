// Resell-Studio Snipes: liest Nachrichten aus deinem Discord-Kanal und gibt sie an die App weiter.
// Läuft kostenlos als Cloudflare Worker. Der Bot-Token bleibt hier geheim (nicht in der App).
//
// Einstellungen im Worker (Settings → Variables and Secrets):
//   DISCORD_TOKEN  (Secret)  Token deines Discord-Bots
//   CHANNEL_IDS    (Text)    Kanal-ID(s), mehrere mit Komma getrennt
//   APP_KEY        (Secret)  Ein Passwort, das du dir ausdenkst. Gleiches Passwort in der App eintragen.

const API = 'https://discord.com/api/v10';

export default {
  async fetch(req, env, ctx) {
    const cors = {
      'access-control-allow-origin': '*',
      'access-control-allow-headers': 'x-app-key',
      'access-control-allow-methods': 'GET, OPTIONS',
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, 'content-type': 'application/json', 'cache-control': 'no-store' } });

    const url = new URL(req.url);
    // Bilder durchreichen (die App darf fremde Bilder nur mit passenden Headern anzeigen)
    if (url.pathname === '/img') {
      let u; try { u = new URL(url.searchParams.get('u')); } catch { return new Response('bad', { status: 400, headers: cors }); }
      if (u.protocol !== 'https:' || !/(^|\.)(discordapp\.(net|com)|discord\.com|vinted\.(net|com|de)|vinted-assets\.com)$/.test(u.hostname)) return new Response('host', { status: 403, headers: cors });
      const r = await fetch(u.toString(), { cf: { cacheTtl: 86400, cacheEverything: true } });
      const h = new Headers({ ...cors, 'content-type': r.headers.get('content-type') || 'image/jpeg', 'cache-control': 'public, max-age=86400', 'cross-origin-resource-policy': 'cross-origin' });
      return new Response(r.body, { status: r.status, headers: h });
    }
    if (!env.DISCORD_TOKEN || !env.CHANNEL_IDS) return json({ error: 'Worker ist noch nicht eingerichtet (DISCORD_TOKEN oder CHANNEL_IDS fehlt).' }, 500);
    if (env.APP_KEY && req.headers.get('x-app-key') !== env.APP_KEY) return json({ error: 'Falsches App-Passwort.' }, 401);

    const channels = env.CHANNEL_IDS.split(',').map(s => s.trim()).filter(Boolean);
    const after = url.searchParams.get('after') || '';
    const out = [];
    for (const ch of channels) {
      // Ergebnis 10 Sekunden zwischenspeichern, damit mehrere Handys Discord nicht überlasten
      const key = new Request(`https://cache.local/${ch}?after=${after}`);
      let data = await caches.default.match(key).then(r => r && r.json()).catch(() => null);
      if (!data) {
        const r = await fetch(`${API}/channels/${ch}/messages?limit=50${after ? '&after=' + after : ''}`, { headers: { authorization: `Bot ${env.DISCORD_TOKEN}` } });
        if (r.status === 401) return json({ error: 'Discord lehnt den Bot-Token ab.' }, 502);
        if (r.status === 403) return json({ error: 'Der Bot darf den Kanal nicht lesen (Rechte: Kanal ansehen + Nachrichtenverlauf lesen).' }, 502);
        if (r.status === 404) return json({ error: `Kanal ${ch} nicht gefunden. Stimmt die Kanal-ID?` }, 502);
        if (!r.ok) return json({ error: `Discord-Fehler ${r.status}` }, 502);
        data = await r.json();
        ctx.waitUntil(caches.default.put(key, new Response(JSON.stringify(data), { headers: { 'cache-control': 'max-age=10' } })));
      }
      for (const m of data) out.push(slim(m, ch));
    }
    out.sort((a, b) => (BigInt(b.id) > BigInt(a.id) ? 1 : -1));
    return json({ messages: out.slice(0, 100) });
  },
};

// Nur das Nötige weitergeben
function slim(m, ch) {
  return {
    id: m.id, ch, ts: m.timestamp, author: m.author?.global_name || m.author?.username || '', content: m.content || '',
    embeds: (m.embeds || []).map(e => ({
      title: e.title || '', url: e.url || '', description: e.description || '', color: e.color || null,
      image: e.image?.proxy_url || e.image?.url || '', thumb: e.thumbnail?.proxy_url || e.thumbnail?.url || '',
      fields: (e.fields || []).map(f => ({ name: f.name, value: f.value })), footer: e.footer?.text || '', author: e.author?.name || '',
    })),
    images: (m.attachments || []).filter(a => /^image\//.test(a.content_type || '')).map(a => a.proxy_url || a.url),
    buttons: (m.components || []).flatMap(r => r.components || []).filter(c => c.url).map(c => ({ label: c.label || 'Link', url: c.url })),
  };
}
