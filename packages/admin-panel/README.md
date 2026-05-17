# packages/admin-panel

Web panel at `backstage.quizx.nl/lighting`. Built after spikes complete.

## Planned features

- Fixture list: code, name, universe, DMX start address, channel count
- Add / edit / delete fixtures
- Quizmasters get read-only view (see their active config)
- Changes propagate to all laptops on next app launch

## Database

Supabase main project (`qoerhpissbghxovejbbt`)  
Table: `lighting_fixtures`

```sql
create table lighting_fixtures (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,       -- physical label on fixture e.g. "PAR-01"
  name text not null,              -- friendly name e.g. "Par Can Left"
  fixture_type text,               -- e.g. "par", "wash", "strobe"
  universe smallint not null default 0,
  start_address smallint not null, -- DMX start address 1-512
  channel_count smallint not null, -- number of DMX channels
  notes text,
  active boolean not null default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
```

## Status

⬜ Not started — waiting for Spike 001, 002, 003 to complete
