# DukaAnIQ — Voice-first Shop Intelligence

A responsive prototype for neighbourhood retailers. Five connected sections: Home, Ledger, Hisaab, Shop Intelligence and feature-phone IVR simulation.

**Product promise:** Speak. Record. Reconcile. Recover. Anticipate.

## Run locally with Docker Compose

Prerequisite: Docker Desktop or Docker Engine with the Compose plugin.

```bash
docker compose up --build
```

Open **http://localhost:3000**. The root route serves the app and `/healthz` is the health endpoint. Stop with Ctrl+C or use `docker compose down`.

The app starts without an API key or `.env` file. Docker Compose sets an empty `SARVAM_API_KEY` by default.

## Voice: recording, playback, transcription and spoken replies

The assistant now separates capture from speech recognition:

1. Press **Start recording** and allow microphone permission.
2. Record a short command (maximum 28 seconds).
3. Play the audio in the app or download it.
4. Press **Transcribe with Sarvam AI** to request a transcript.
5. Review the parsed customer, amount and transaction details.
6. Confirm the financial entry before it updates the shared demo records.
7. After confirmation, use **Hear DukaAnIQ reply** to request a spoken response.

Audio capture and playback work without a Sarvam key. Speech-to-text and spoken replies need a private server-side key.

### Configure Sarvam (optional)

1. Create an API key in your Sarvam AI account.
2. Copy `.env.example` to `.env`.
3. Put your real key only in that local `.env` file:

```dotenv
SARVAM_API_KEY=your_real_key_here
```

4. Restart:

```bash
docker compose down
docker compose up --build
```

The key is read by `server.mjs`; it is never placed in browser JavaScript. Never commit a real `.env` file.

### Microphone requirements

- On the computer running Docker, open `http://localhost:3000` in a current Chrome, Edge or Safari browser.
- On a separate phone, use an HTTPS deployment/tunnel. Plain HTTP LAN addresses are not equivalent to localhost for microphone access.
- Allow microphone access in browser site settings and operating-system settings.
- If recording is denied or unsupported, typed commands remain available.

### Provider integration

- STT: Sarvam Saaras v4, `POST /api/voice/transcribe`; Hindi, English (India), or Hinglish code-mix.
- TTS: Sarvam Bulbul v4 Flash, `POST /api/voice/speak`.
- Status: `GET /api/voice/status`.
- The server validates audio type and size, limits clips to 8 MB, and returns sanitised errors.
- Provider credentials remain server-side.

Official docs:
- [Sarvam Speech-to-Text](https://docs.sarvam.ai/api/api-guides-tutorials/speech-to-text/rest-api)
- [Sarvam Text-to-Speech](https://docs.sarvam.ai/api/api-guides-tutorials/text-to-speech/rest-api)

## Interface and languages

- Reference-led charcoal/black/olive theme, consistent across all five sections.
- Mobile bottom navigation: Home, Ledger, Hisaab, Insights and IVR.
- Desktop retains a sidebar.
- Hindi is the initial interface language; the full-interface toggle switches between Hindi and English.
- Spoken-command language is a separate setting: Hindi, English India, or Hinglish.

## Prototype boundaries

- Demo records persist in browser localStorage on the current device only; cloud account and cross-device sync are not connected yet.
- Bank/UPI, SMS, telephony and live weather integrations are not connected.
- IVR and advisor/insight content remain prototype/simulated.
- Do not enter real merchant customer/financial data into this demo.

## Project layout

- `index.html`: app UI and shared demo interactions.
- `server.mjs`: Node server and optional Sarvam proxy.
- `Dockerfile`, `docker-compose.yml`: container startup.
- `.env.example`, `.gitignore`, `.dockerignore`: environment and secret hygiene.
- `scripts/`: static, API and MediaRecorder regression tests.
- `docs/`: product, architecture, research and implementation notes.

## Validate

```bash
npm test
docker compose config
docker compose up --build
```

A real Sarvam request requires a valid private API key. The test suite checks the no-key fallback but does not make a paid provider request. The Docker image should be built on a machine with Docker installed.
