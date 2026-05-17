# quizx-lighting-control

DMX lighting control system for QuizX shows.

## What this does

- Listens for OSC/UDP messages from QuizXpress (quiz software)
- Translates those messages to ArtNet DMX packets
- Sends DMX data to ShowTech ArtNet device via Ethernet
- Controls lighting fixtures in real-time, synchronized with quiz slides

## Architecture

```
QuizXpress (quiz show software)
    │
    │ OSC/UDP messages (per slide trigger)
    ▼
Electron App (runs on quizmaster laptop)
    │  ├── OSC Listener (Node.js)
    │  ├── ArtNet Sender (Ethernet → ShowTech device)
    │  ├── Fixture Config (pulled from Supabase on launch)
    │  └── Status Overlay (second monitor)
    │
    ▼
ShowTech ArtNet Device
    │
    │ DMX512
    ▼
Lighting Fixtures (PAR, wash, etc.)
```

## Spike-first development

All unknowns are tested via throwaway spike scripts before writing production code.
See `/spikes/` folder.

**Spike 1** — OSC/UDP sniffer: what does QuizXpress actually send?  
**Spike 2** — UI mock: second-monitor overlay, connection status  
**Spike 3** — End-to-end: QuizXpress → sniffer → ArtNet → fixture lights up  

Only after all three spikes pass do we build the real Electron app.

## Packages

- `/packages/electron-app` — main Electron app (quizmaster laptop)
- `/packages/admin-panel` — Next.js web panel at backstage.quizx.nl/lighting

## Fixture config

Fixtures are managed centrally via `backstage.quizx.nl/lighting`.  
On app launch, each laptop pulls the latest config from Supabase (main project).  
No manual config files needed on laptops.

## Local development

```bash
# Start local Supabase
supabase start

# Copy env template
cp .env.example .env.local
# Edit .env.local to point to local Supabase

# Run sniffer spike
cd spikes/spike-001-sniffer
node sniffer.js
```

## Stack

- Electron + Node.js (laptop app)
- Next.js on Vercel (admin panel)
- Supabase main project `qoerhpissbghxovejbbt` (fixture config)
- Supabase CLI (local dev)
- `artnet` npm package (ArtNet UDP sender)
- `osc` npm package (OSC listener)
