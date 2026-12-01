import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const html = readFileSync(join(root, 'index.html'), 'utf8');
const checks = [
  ['five product sections', ['page-home', 'page-ledger', 'page-hisaab', 'page-insights', 'page-ivr'].every(x => html.includes(`id="${x}"`))],
  ['five mobile navigation destinations', html.includes("['ivr','☎','IVR']")],
  ['Hindi default and full interface toggle', html.startsWith('<!DOCTYPE html>\n<html lang="hi">') && html.includes("setUILanguage('hi')") && html.includes("setUILanguage('en')")],
  ['reference-led dark interface', html.includes('dukaaniq-dark-product-system') && html.includes('home-sales-card') && html.includes('home-attention')],
  ['persistent assistant entry point', html.includes('assistant-launch') && html.includes('onclick="toggleVoice()"')],
  ['MediaRecorder audio capture', html.includes('new MediaRecorder(') && html.includes('navigator.mediaDevices.getUserMedia')],
  ['local audio playback', html.includes('id="voiceAudio"') && html.includes('id="downloadAudio"')],
  ['Sarvam transcription integration', html.includes('/api/voice/transcribe?language=')],
  ['spoken assistant reply integration', html.includes('/api/voice/speak') && html.includes('Hear DukaAnIQ reply')],
  ['typed command fallback', html.includes('function runCommand(text)') && html.includes('Review command')],
  ['permission denial guidance', html.includes('Microphone permission was denied') && html.includes('http://localhost:3000')],
  ['confirm-before-save flow', html.includes('function confirmVoiceAction()') && html.includes('Saved to ledger. Shared records and totals updated.')],
  ['no browser-only SpeechRecognition dependency', !html.includes('window.SpeechRecognition') && !html.includes('webkitSpeechRecognition')]
];
const match = html.match(/<script>([\s\S]*?)<\/script>/);
if (!match) throw new Error('Inline app script not found');
new Script(match[1], { filename: 'index.html inline script' });
for (const [label, ok] of checks) console.log(`${ok ? 'PASS' : 'FAIL'} ${label}`);
if (checks.some(([, ok]) => !ok)) process.exit(1);
console.log('PASS inline JavaScript syntax');
