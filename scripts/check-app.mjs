import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const html = readFileSync(join(root, 'index.html'), 'utf8');
const checks = [
  ['five app sections', ['page-home', 'page-ledger', 'page-hisaab', 'page-insights', 'page-ivr'].every(x => html.includes(`id="${x}"`))],
  ['Hindi default', html.startsWith('<!DOCTYPE html>\n<html lang="hi">')],
  ['English/Hindi toggle', html.includes("setUILanguage('hi')") && html.includes("setUILanguage('en')")],
  ['shared transaction storage', html.includes("const KEY='dukaaniq_unified_v1'") && html.includes('localStorage.setItem(KEY')],
  ['microphone permission preflight', html.includes('navigator.mediaDevices.getUserMedia')],
  ['typed-command fallback', html.includes('function runCommand(text)')],
  ['permission error handling', html.includes("name==='NotAllowedError'") && html.includes("e.error==='not-allowed'")],
];
const match = html.match(/<script>([\s\S]*?)<\/script>/);
if (!match) throw new Error('Inline app script not found');
new Script(match[1], { filename: 'index.html inline script' });
for (const [label, ok] of checks) console.log(`${ok ? 'PASS' : 'FAIL'} ${label}`);
if (checks.some(([, ok]) => !ok)) process.exit(1);
console.log('PASS inline JavaScript syntax');
