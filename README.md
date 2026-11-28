# SeaWatch — Blox Fruits Radar

A small Node/Express site that lists public Blox Fruits servers via Roblox's public server API. It is deliberately clear that the public API does **not** expose server moon phase or rip_indra's live state. No Roblox account cookies, game exploits, executors, or private server data are used.

## Run locally

```bash
npm install
npm start
```

Open http://localhost:3000.

## Deploy on Render

1. Push these files into your GitHub repository.
2. In Render, create a **Web Service** and connect that repository.
3. Render should detect `render.yaml`. If prompted, use build command `npm install` and start command `npm start`.
4. Deploy. No environment variables are needed.

## What the radar can do

- Lists public server player counts and approximate ping from Roblox's public API.
- Refreshes on demand and paginates the server results.
- Links to the official Blox Fruits Roblox page. Roblox does not provide a public API to create a join link for a particular public server.
- Shows moon and Indra guidance without claiming inaccessible live data.

## Make it yours

Change the look and wording in `public/index.html` and `public/style.css`. To wire the Indra report button to a community, replace its placeholder event in `public/app.js` with your Discord invite or add a small reports database. Do not paste a Roblox password or `.ROBLOSECURITY` cookie into the site.
