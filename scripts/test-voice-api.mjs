import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const port = 3197;
const server = spawn(process.execPath, [join(root, 'server.mjs')], {
  cwd: root,
  env: { ...process.env, PORT: String(port), SARVAM_API_KEY: '' },
  stdio: ['ignore', 'pipe', 'pipe']
});
let logs = '';
server.stdout.on('data', chunk => { logs += chunk.toString(); });
server.stderr.on('data', chunk => { logs += chunk.toString(); });
const base = `http://127.0.0.1:${port}`;

try {
  let ready = false;
  for (let i = 0; i < 50; i++) {
    try {
      const response = await fetch(`${base}/healthz`);
      if (response.ok) { ready = true; break; }
    } catch {}
    await delay(100);
  }
  assert.ok(ready, `server did not become ready. Logs: ${logs}`);

  const home = await fetch(base);
  assert.equal(home.status, 200);
  assert.match(await home.text(), /DukaAnIQ/);

  const health = await (await fetch(`${base}/healthz`)).json();
  assert.deepEqual(health, { status: 'ok', app: 'DukaAnIQ' });

  const status = await (await fetch(`${base}/api/voice/status`)).json();
  assert.equal(status.configured, false);
  assert.equal(status.provider, 'Sarvam AI');
  assert.equal(status.sttModel, 'saaras:v4');
  assert.equal(status.ttsModel, 'bulbul:v4-flash');
  assert.equal(status.audioPlaybackAvailable, true);

  const stt = await fetch(`${base}/api/voice/transcribe`, {
    method: 'POST', headers: { 'Content-Type': 'audio/webm' }, body: Buffer.from('test-audio')
  });
  assert.equal(stt.status, 503);
  assert.match((await stt.json()).error, /recording and playback still work/i);

  const tts = await fetch(`${base}/api/voice/speak`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: 'नमस्ते', language: 'hi' })
  });
  assert.equal(tts.status, 503);
  assert.match((await tts.json()).error, /Voice reply is not configured/i);

  console.log('PASS root serves the DukaAnIQ interface');
  console.log('PASS health endpoint responds');
  console.log('PASS voice status reports optional API configuration');
  console.log('PASS app starts without Sarvam API key');
  console.log('PASS STT and TTS fail gracefully without a key');
} finally {
  server.kill('SIGTERM');
  await once(server, 'exit').catch(() => {});
}
