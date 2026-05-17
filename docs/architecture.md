# Architecture Decisions

Running log of decisions made during this project, with reasoning.
Updated after each spike.

---

## Stack choices

| Component | Choice | Reason |
|-----------|--------|--------|
| Laptop app | Electron + Node.js | Cross-platform, no install needed for quizmasters, auto-update via electron-updater |
| Admin panel | Next.js on Vercel | Already in QuizX stack, deploy in minutes |
| Database | Supabase main project (`qoerhpissbghxovejbbt`) | Operational infra, not website content |
| ArtNet | `artnet` npm package | Pure Node.js, no native deps, well-maintained |
| OSC | `osc` npm package | Standard, handles both OSC 1.0 and 1.1 |
| Config sync | Supabase realtime or pull-on-launch | TBD after spike 001 — depends on how often fixtures change |

---

## Fixture config: cloud-first, offline-safe

Fixtures are stored in Supabase table `lighting_fixtures`.  
On app launch: pull latest config, cache locally (JSON file).  
If Supabase unreachable: use cached config — show offline warning in overlay.

---

## Update strategy

- `electron-updater` checks GitHub releases on launch
- Silent background download
- Installs on next app restart (after show)
- Fixture config updates are instant (Supabase pull, no app update needed)

---

## OSC/UDP findings

> Populated after Spike 001

---

## ArtNet findings

> Populated after Spike 003

---

## Known unknowns (to be resolved by spikes)

- [ ] Exact QuizXpress OSC message format and port
- [ ] Windows firewall behavior with ArtNet UDP (port 6454)
- [ ] Whether ShowTech device needs static IP or accepts broadcast
- [ ] Routing conflict: Ethernet (ArtNet) + WiFi (internet) on same laptop
- [ ] Second monitor detection reliability across all QuizX laptop models
- [ ] DMX address verification workflow (no RDM on budget fixtures)
