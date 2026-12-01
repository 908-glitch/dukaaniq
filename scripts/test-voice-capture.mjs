import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import assert from 'node:assert/strict';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const html = readFileSync(join(root, 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script, 'Inline application script exists');
const start = script.indexOf('function isSecureVoiceOrigin(){');
const end = script.indexOf('\nasync function refreshVoiceServiceStatus()', start);
assert.ok(start >= 0 && end > start, 'secure-origin and MediaRecorder functions found');
const source = script.slice(start, end);

class FakeMediaRecorder {
  static isTypeSupported() { return true; }
  constructor(stream, options = {}) {
    this.stream = stream;
    this.mimeType = options.mimeType || 'audio/webm';
    this.state = 'inactive';
    this.started = false;
  }
  start() {
    this.state = 'recording';
    this.started = true;
    this.ondataavailable?.({ data: new Blob(['fake-audio-bytes'], { type: this.mimeType }) });
  }
  stop() {
    this.state = 'inactive';
    this.onstop?.();
  }
}

function makeContext({ denied = false } = {}) {
  const elements = new Map();
  const el = id => {
    if (!elements.has(id)) elements.set(id, {
      value: '', textContent: '', src: '', href: '', download: '', disabled: false,
      classList: { add() {}, remove() {}, toggle() {} }
    });
    return elements.get(id);
  };
  let trackStopped = false;
  const stream = { getTracks: () => [{ stop() { trackStopped = true; } }] };
  const context = {
    window: { isSecureContext: true, MediaRecorder: FakeMediaRecorder },
    location: { protocol: 'http:', hostname: 'localhost' },
    navigator: { mediaDevices: { async getUserMedia() {
      if (denied) { const e = new Error('Denied'); e.name = 'NotAllowedError'; throw e; }
      return stream;
    } } },
    MediaRecorder: FakeMediaRecorder,
    Blob,
    URL: { createObjectURL: () => 'blob:dukaaniq-test', revokeObjectURL() {} },
    document: { getElementById: el },
    voiceActive: true, isListening: false, mediaRecorder: null, mediaStream: null,
    audioChunks: [], recordedAudioBlob: null, recordedAudioUrl: '',
    recordingTimeout: null, recordingStartedAt: 0,
    setVoiceUI() {}, showMicHelp(message) { context.help = message; }, clearMicHelp() {},
    toast(message) { context.toastMessage = message; },
    setTimeout: () => 1, clearTimeout() {}, setInterval: () => 1, clearInterval() {},
    help: '', toastMessage: ''
  };
  context.window.MediaRecorder = FakeMediaRecorder;
  runInNewContext(source, context);
  return { context, elements, get trackStopped() { return trackStopped; } };
}

const normal = makeContext();
await normal.context.startRecognition();
assert.equal(normal.context.isListening, true);
assert.equal(normal.context.mediaRecorder.started, true);
normal.context.stopRecognition();
assert.equal(normal.trackStopped, true);
assert.ok(normal.context.recordedAudioBlob instanceof Blob);
assert.equal(normal.elements.get('voiceAudio').src, 'blob:dukaaniq-test');

const denied = makeContext({ denied: true });
await denied.context.startRecognition();
assert.equal(denied.context.isListening, false);
assert.equal(denied.context.voiceActive, false);
assert.match(denied.context.voiceStatusMessage, /permission was denied/i);
assert.match(denied.context.help, /Site settings/i);

console.log('PASS MediaRecorder starts on localhost');
console.log('PASS local audio blob is created for playback');
console.log('PASS microphone stream tracks stop after capture');
console.log('PASS denied permission has actionable recovery guidance');
