import http from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = dirname(fileURLToPath(import.meta.url));
const APP_FILE = join(ROOT, 'index.html');
const PORT = Number(process.env.PORT || 3000);
const SARVAM_API_KEY = process.env.SARVAM_API_KEY || '';
const MAX_AUDIO_BYTES = 8 * 1024 * 1024;

function json(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(body);
}

async function readBody(req, limit) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) {
      const error = new Error('Request body is too large.');
      error.statusCode = 413;
      throw error;
    }
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

function extFor(type) {
  if (type.includes('mp4') || type.includes('m4a')) return 'm4a';
  if (type.includes('ogg')) return 'ogg';
  if (type.includes('wav')) return 'wav';
  if (type.includes('mpeg') || type.includes('mp3')) return 'mp3';
  if (type.includes('aac')) return 'aac';
  if (type.includes('flac')) return 'flac';
  return 'webm';
}

async function transcribe(req, res, url) {
  if (!SARVAM_API_KEY) return json(res, 503, {
    configured: false,
    error: 'Speech transcription is not configured. Audio recording and playback still work; add SARVAM_API_KEY to the server environment to enable transcription.'
  });

  const type = String(req.headers['content-type'] || 'audio/webm').split(';')[0].trim().toLowerCase();
  const allowed = new Set(['audio/webm','audio/mp4','audio/mpeg','audio/mp3','audio/wav','audio/x-wav','audio/ogg','audio/aac','audio/flac','audio/3gpp','audio/amr','application/octet-stream']);
  if (!allowed.has(type)) return json(res, 415, { error: 'Unsupported audio format. Use WebM, MP4, WAV, MP3 or OGG.' });

  let audio;
  try { audio = await readBody(req, MAX_AUDIO_BYTES); }
  catch (error) { return json(res, error.statusCode || 400, { error: error.message }); }
  if (!audio.length) return json(res, 400, { error: 'No audio was received.' });

  const language = url.searchParams.get('language') || 'hi';
  const languageCode = language === 'en' ? 'en-IN' : language === 'hi' ? 'hi-IN' : 'unknown';
  const mode = language === 'hinglish' ? 'codemix' : 'transcribe';
  const form = new FormData();
  form.append('file', new Blob([audio], { type }), 'dukaaniq-command.' + extFor(type));
  form.append('model', 'saaras:v4');
  form.append('mode', mode);
  form.append('language_code', languageCode);

  try {
    const upstream = await fetch('https://api.sarvam.ai/speech-to-text', {
      method: 'POST',
      headers: { 'api-subscription-key': SARVAM_API_KEY },
      body: form,
      signal: AbortSignal.timeout(30000)
    });
    const payload = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const message = upstream.status === 401 || upstream.status === 403
        ? 'The speech provider rejected the API key. Check SARVAM_API_KEY on the server.'
        : upstream.status === 429
          ? 'The speech provider rate limit was reached. Wait briefly and retry.'
          : 'The speech provider could not process this recording. Try a shorter clip.';
      return json(res, 502, { error: message, providerStatus: upstream.status });
    }
    return json(res, 200, {
      transcript: String(payload.transcript || ''),
      language_code: payload.language_code || null,
      request_id: payload.request_id || null,
      model: 'saaras:v4',
      mode
    });
  } catch {
    return json(res, 502, { error: 'Could not reach the speech provider. Check the server connection and try again.' });
  }
}

async function speak(req, res) {
  if (!SARVAM_API_KEY) return json(res, 503, {
    error: 'Voice reply is not configured. Add SARVAM_API_KEY to the server environment.'
  });

  let input;
  try { input = JSON.parse((await readBody(req, 16 * 1024)).toString('utf8')); }
  catch { return json(res, 400, { error: 'Send a JSON body with text and language.' }); }

  const text = String(input.text || '').trim();
  if (!text) return json(res, 400, { error: 'There is no assistant response to speak.' });
  if (text.length > 2500) return json(res, 413, { error: 'The spoken reply is too long.' });

  const language = input.language || 'hi';
  const languageCode = language === 'en' ? 'en-IN' : 'hi-IN';
  const speaker = language === 'en' ? 'simran_en_customer' : 'shubh_enhi_ads';

  try {
    const upstream = await fetch('https://api.sarvam.ai/text-to-speech', {
      method: 'POST',
      headers: {
        'api-subscription-key': SARVAM_API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        text,
        model: 'bulbul:v4-flash',
        language_code: languageCode,
        speaker,
        output_audio_codec: 'mp3',
        enable_preprocessing: true
      }),
      signal: AbortSignal.timeout(30000)
    });
    const payload = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const message = upstream.status === 401 || upstream.status === 403
        ? 'The speech provider rejected the API key. Check SARVAM_API_KEY on the server.'
        : upstream.status === 429
          ? 'The speech provider rate limit was reached. Wait briefly and retry.'
          : 'The speech provider could not generate the spoken reply. Try again.';
      return json(res, 502, { error: message, providerStatus: upstream.status });
    }
    const audio = payload.audios?.[0];
    if (!audio) return json(res, 502, { error: 'The speech provider returned no audio.' });
    return json(res, 200, { audio, contentType: 'audio/mpeg', request_id: payload.request_id || null });
  } catch {
    return json(res, 502, { error: 'Could not reach the speech provider. Check the server connection and try again.' });
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', 'http://localhost');
  const pathname = url.pathname;
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Cache-Control', 'no-store');

  if (pathname === '/healthz' && (req.method === 'GET' || req.method === 'HEAD')) {
    return json(res, 200, { status: 'ok', app: 'DukaAnIQ' });
  }
  if (pathname === '/api/voice/status' && req.method === 'GET') {
    return json(res, 200, {
      configured: Boolean(SARVAM_API_KEY),
      provider: 'Sarvam AI',
      sttModel: 'saaras:v4',
      ttsModel: 'bulbul:v4-flash',
      maxClipSeconds: 30,
      audioPlaybackAvailable: true
    });
  }
  if (pathname === '/api/voice/transcribe') {
    if (req.method !== 'POST') { res.setHeader('Allow','POST'); return json(res,405,{error:'Use POST to transcribe audio.'}); }
    return transcribe(req, res, url);
  }
  if (pathname === '/api/voice/speak') {
    if (req.method !== 'POST') { res.setHeader('Allow','POST'); return json(res,405,{error:'Use POST to generate a spoken reply.'}); }
    return speak(req, res);
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8', Allow: 'GET, HEAD' });
    return res.end('Method not allowed');
  }
  if (pathname !== '/' && pathname !== '/index.html') {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Not found');
  }
  try {
    const size = statSync(APP_FILE).size;
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Length': size,
      'Permissions-Policy': 'microphone=(self)'
    });
    if (req.method === 'HEAD') return res.end();
    createReadStream(APP_FILE).pipe(res);
  } catch (error) {
    console.error('Unable to serve DukaAnIQ:', error);
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('DukaAnIQ could not be loaded. Check container logs.');
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('DukaAnIQ running at http://localhost:' + PORT);
  console.log('Sarvam speech services: ' + (SARVAM_API_KEY ? 'configured' : 'key not set; local recording/playback and typed commands remain available'));
});
