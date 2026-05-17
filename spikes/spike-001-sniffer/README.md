# Spike 001 — OSC/UDP Sniffer

## Question

What does QuizXpress actually send when a slide changes?
- Which protocol: OSC, UDP, or both?
- What port?
- What message format/address pattern?
- What timing? (how fast does it fire?)
- Does it send on every slide, or only on specific triggers?

## How to run

```bash
cd spikes/spike-001-sniffer
npm install
node sniffer.js
```

Then open QuizXpress on the same machine, enable OSC/UDP output, and step through slides.
Watch the console output.

## Findings

> Fill in after running the spike.

- Protocol:
- Port:
- Message format:
- Example message:
- Timing:
- Edge cases found:

## Go / No-go

- [ ] We know the exact message format
- [ ] We know which port to listen on
- [ ] We can reliably distinguish slide events from other messages

**Decision:** TBD
