/**
 * Spike 001 — OSC/UDP Sniffer
 *
 * Listens on common OSC/UDP ports and logs everything it receives.
 * Run this, then step through QuizXpress slides and watch the output.
 *
 * Usage: node sniffer.js [port]
 * Default port: 9000 (OSC standard) — also tries 8000, 7000
 */

const dgram = require('dgram');

// Ports to listen on simultaneously
const PORTS = [9000, 8000, 7000, 53000, 54321];

// Try to parse OSC message from raw UDP buffer
function parseOSC(buffer) {
  try {
    const str = buffer.toString('ascii');
    // OSC address starts with /
    if (str.startsWith('/')) {
      const nullIdx = str.indexOf('\0');
      const address = nullIdx > 0 ? str.substring(0, nullIdx) : str.substring(0, 40);
      return { type: 'OSC', address, raw: buffer.toString('hex').substring(0, 80) };
    }
  } catch (e) {}
  return null;
}

// Start a UDP socket on each port
PORTS.forEach((port) => {
  const socket = dgram.createSocket('udp4');

  socket.on('message', (msg, rinfo) => {
    const timestamp = new Date().toISOString();
    const osc = parseOSC(msg);

    if (osc) {
      console.log(`[${timestamp}] PORT ${port} | OSC | from ${rinfo.address}:${rinfo.port}`);
      console.log(`  address: ${osc.address}`);
      console.log(`  raw hex: ${osc.raw}`);
      console.log(`  raw txt: ${msg.toString('ascii').replace(/\0/g, '·').substring(0, 80)}`);
    } else {
      console.log(`[${timestamp}] PORT ${port} | UDP | from ${rinfo.address}:${rinfo.port}`);
      console.log(`  bytes: ${msg.length}`);
      console.log(`  raw hex: ${msg.toString('hex').substring(0, 80)}`);
      console.log(`  raw txt: ${msg.toString('ascii').replace(/[^\x20-\x7E]/g, '·').substring(0, 80)}`);
    }
    console.log('---');
  });

  socket.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`Port ${port}: already in use, skipping`);
    } else {
      console.error(`Port ${port} error:`, err.message);
    }
  });

  socket.bind(port, () => {
    console.log(`Listening on UDP port ${port}...`);
  });
});

console.log('');
console.log('=== QuizX OSC/UDP Sniffer ===');
console.log('Waiting for messages. Step through QuizXpress slides now.');
console.log('Press Ctrl+C to stop.');
console.log('');
