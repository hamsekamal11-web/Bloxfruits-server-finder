import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;
const GAME_PLACE_ID = '2753915549';

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/servers', async (req, res) => {
  try {
    const limit = Math.min(Math.max(Number(req.query.limit) || 25, 1), 50);
    const params = new URLSearchParams({
      limit: String(limit),
      sortOrder: 'Desc',
      excludeFullGames: 'true'
    });

    if (req.query.cursor) params.set('cursor', String(req.query.cursor));

    const upstream = await fetch(
      `https://games.roblox.com/v1/games/${GAME_PLACE_ID}/servers/Public?${params}`,
      { headers: { 'User-Agent': 'BloxFruitsRadar/1.0' }, signal: AbortSignal.timeout(10000) }
    );

    if (!upstream.ok) {
      return res.status(502).json({ error: `Roblox returned ${upstream.status}. Try again shortly.` });
    }

    const json = await upstream.json();
    res.set('Cache-Control', 'public, max-age=20');
    res.json({
      data: (json.data || []).map(server => ({
        id: server.id,
        playing: server.playing,
        maxPlayers: server.maxPlayers,
        fps: server.fps,
        ping: server.ping
      })),
      nextPageCursor: json.nextPageCursor
    });
  } catch {
    res.status(502).json({ error: 'Could not reach Roblox right now. Please retry.' });
  }
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => console.log(`Blox Fruits Radar listening on ${PORT}`));
