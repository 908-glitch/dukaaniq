import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import assert from 'node:assert/strict';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const html = readFileSync(join(root, 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script, 'Inline app script exists');
const start = script.indexOf('async function startRecognition(){');
const end = script.indexOf('\nfunction stopRecognition()', start);
assert.ok(start >= 0 && end > start, 'startRecognition function found');
const functionSource = script.slice(start, end);

async function runCase({ host = 'localhost', secure = true, permission = 'granted', supported = true } = {}) {
  let started = false;
  let stoppedTrack = false;
  let help = '';
  let toastMessage = '';
  class FakeRecognition {
    start() { started = true; }
    abort() {}
    stop() {}
  }
  const mediaDevices = {
    async getUserMedia() {
      if (permission === 'denied') {
        const error = new Error('Permission denied');
        error.name = 'NotAllowedError';
        throw error;
      }
      return { getTracks: () => [{ stop() { stoppedTrack = true; } }] };
    }
  };
  const context = {
    window: { isSecureContext: secure, SpeechRecognition: supported ? FakeRecognition : undefined },
    location: { protocol: 'http:', hostname: host },
    navigator: { mediaDevices },
    voiceActive: true,
    isListening: false,
    recognition: null,
    voiceStatusMessage: '',
    setVoiceUI() {},
    showMicHelp(message) { help = message; },
    clearMicHelp() {},
    toast(message) { toastMessage = message; },
    recognitionLocale() { return 'hi-IN'; },
    languageLabel() { return 'Hindi'; },
    document: { getElementById() { return { value: '' }; } },
    runCommand() {}
  };
  runInNewContext(functionSource, context);
  await context.startRecognition();
  return { context, started, stoppedTrack, help, toastMessage };
}

const local = await runCase({ host: 'localhost', secure: false, permission: 'granted' });
assert.equal(local.started, true, 'localhost is accepted as a secure context');
assert.equal(local.stoppedTrack, true, 'permission preflight audio stream is stopped');
assert.equal(local.context.isListening, true, 'recognition enters listening state');

const denied = await runCase({ host: 'example.test', secure: true, permission: 'denied' });
assert.equal(denied.started, false, 'recognition does not start after denied permission');
assert.equal(denied.context.voiceActive, false, 'session turns off after denied permission');
assert.match(denied.context.voiceStatusMessage, /permission was denied/i);
assert.match(denied.help, /Site settings/i);

const unsupported = await runCase({ host: 'localhost', secure: true, supported: false });
assert.equal(unsupported.started, false, 'unsupported browser does not start recognition');
assert.match(unsupported.context.voiceStatusMessage, /not supported/i);

console.log('PASS localhost secure-context microphone path');
console.log('PASS explicit microphone permission request and stream cleanup');
console.log('PASS denied permission produces actionable browser guidance');
console.log('PASS unsupported speech recognition is detected before recording');
