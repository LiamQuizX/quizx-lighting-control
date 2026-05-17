# Spikes

Each spike is a throwaway script that tests one specific unknown before
we write production code.

## Spike log

| # | Name | Status | Question | Finding |
|---|------|--------|----------|---------|
| 001 | OSC/UDP Sniffer | 🟡 In Progress | What does QuizXpress actually send? | TBD |
| 002 | UI Mock | ⬜ Not started | Does second-monitor overlay work on all laptops? | TBD |
| 003 | End-to-end | ⬜ Not started | Does full chain QuizXpress → ArtNet → fixture light up? | TBD |

## Rules

- Each spike lives in its own folder: `spike-NNN-name/`
- Each spike has its own `README.md` with: question, findings, go/no-go
- Spike code is throwaway — do not import it into production code
- Learnings get copied into `docs/architecture.md` and Cortex
- Update the table above after each spike completes
