# Voice API Integration — Sarvam AI

**Status:** Optional provider adapter implemented; live API credentials not yet configured.

## Purpose
The prior prototype depended on browser Web Speech Recognition, which is inconsistent across browsers. The new interaction uses browser MediaRecorder to capture audio and provides playback/download locally. Speech processing happens only after the user explicitly presses the transcription control.

## Data flow

```text
User gesture -> microphone permission -> MediaRecorder
 -> local audio preview / download
 -> explicit Transcribe action
 -> POST /api/voice/transcribe
 -> Node server -> Sarvam Saaras v4
 -> transcript -> command parser
 -> merchant review -> explicit confirmation
 -> local demo ledger updates
```

Spoken response:
```text
Confirmed transaction -> assistant reply text
 -> explicit Hear DukaAnIQ reply action
 -> POST /api/voice/speak
 -> Node server -> Sarvam Bulbul v4 Flash
 -> browser audio playback
```

## API routes

- `GET /api/voice/status`: provider/configuration state; never returns the API key.
- `POST /api/voice/transcribe?language=hi|en|hinglish`: raw audio body. Hindi maps to `hi-IN`, English to `en-IN`; Hinglish uses `unknown` plus `codemix` mode.
- `POST /api/voice/speak`: JSON with reply text and language. Returns base64 MP3 audio for playback.

The server keeps the key in `SARVAM_API_KEY`. It does not expose it to the browser. Audio upload is bounded to 8 MB and supported audio MIME types are checked. Client capture is capped at 28 seconds.

## Configure

Copy `.env.example` to `.env`, add a private Sarvam key, then restart Docker Compose. Do not commit `.env` or paste the key into frontend code.

Without the key, application startup, local audio playback and typed commands continue to work. Transcription/TTS routes return a clear HTTP 503 message.

## Privacy and user control

- No silent/always-on microphone.
- Recording starts only after an explicit user action.
- Audio is previewed locally before any upload.
- Upload occurs only after the merchant chooses Transcribe.
- The current application does not store audio in a database.
- Financial commands still require review and explicit confirmation.
- Before production use, review provider privacy/retention, consent, data-processing terms and merchant notice.

## Known limitations

- Live STT/TTS calls have not been tested because no private Sarvam API key was supplied.
- Browser recording still needs microphone permission and a secure context (localhost or HTTPS).
- The app remains localStorage-backed; no cross-device or cloud sync.
- Voice capture and API adapter tests simulate browser/provider failure paths; they do not prove recognition accuracy in a noisy shop.

## Official provider docs

- [Sarvam STT REST API](https://docs.sarvam.ai/api/api-guides-tutorials/speech-to-text/rest-api)
- [Sarvam TTS REST API](https://docs.sarvam.ai/api/api-guides-tutorials/text-to-speech/rest-api)
