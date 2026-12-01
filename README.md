# DukaAnIQ — Voice-first Shop Intelligence

> **Hackathon reviewer: the latest redesigned build is on the feature branch linked below.** The root repository URL submitted in the hackathon form remains valid; open the latest branch to inspect the current UI, mobile navigation and voice-capture implementation.

- **Latest implementation:** [feat/simplified-ui-sarvam-voice](https://github.com/908-glitch/dukaaniq/tree/feat/simplified-ui-sarvam-voice)
- **Change review / implementation notes:** [Pull request #2](https://github.com/908-glitch/dukaaniq/pull/2)
- **Product and system documentation:** [Foundation branch documentation](https://github.com/908-glitch/dukaaniq/tree/foundation/product-blueprint/docs)

The `main` branch retains the earlier working prototype. The feature branch contains the redesigned five-section interface, Hindi/English toggle, app-owned mobile viewport navigation, audio recording/playback, optional Sarvam speech API adapters and current Docker setup. It is intentionally kept separate until physical device and live-provider verification are complete.

## Run the latest build locally

1. Install and start Docker Desktop (Windows/macOS/Linux with Docker Compose).
2. Download the [latest feature branch ZIP](https://github.com/908-glitch/dukaaniq/archive/refs/heads/feat/simplified-ui-sarvam-voice.zip), or clone it:

```bash
git clone --single-branch --branch feat/simplified-ui-sarvam-voice https://github.com/908-glitch/dukaaniq.git
cd dukaaniq
docker compose up --build
```

3. Open **http://localhost:3000** on the same computer running Docker.

The app server exposes `GET /` for the DukaAnIQ interface and `GET /healthz` for its health check. Docker maps host port 3000 to container port 3000. Keep the terminal open while the container runs; stop with Ctrl+C or `docker compose down`.

## Microphone and voice

The redesigned build uses browser MediaRecorder for explicit user-initiated capture, local audio playback and download. Microphone permission is controlled by the browser and must be granted by each user on the served origin. Use `http://localhost:3000` on the computer running Docker, or HTTPS for a separately accessed phone/device. Downloaded `file://` previews and embedded code previews are not reliable microphone origins.

Optional server-side speech services:
- Speech-to-text: Sarvam Saaras v4.
- Spoken response: Sarvam Bulbul v4 Flash.

The app starts without an API key; local audio playback and typed commands remain available. To enable transcription and generated speech, create a private local `.env` from `.env.example` and set `SARVAM_API_KEY`. Never paste the real key into frontend code or commit a real `.env` file. Live provider calls require a valid key and have not been verified in this repository's CI.

## Product scope and honesty about prototype status

- Five sections: Home, Ledger, Hisaab, Shop Intelligence and feature-phone IVR simulation.
- Hindi-first full-interface toggle to English; spoken-language preference is separate.
- Demo financial records are stored in browser localStorage on the current device. There is no cloud database, user authentication or cross-device synchronisation yet.
- IVR, SMS, bank/UPI, live weather and production AI advisor integrations are not connected.
- Voice recording and playback require microphone permission; speech transcription and generated replies additionally require the optional Sarvam key.
- All financial writes in the demo require review/confirmation.

## Engineering checks

The feature branch includes scripts for UI/JavaScript validation, voice API no-key behaviour and simulated MediaRecorder permission handling. GitHub Actions runs the application tests and builds the Docker image on pushes and pull requests.

See the [latest implementation README](https://github.com/908-glitch/dukaaniq/blob/feat/simplified-ui-sarvam-voice/README.md) for setup details and [product documentation](https://github.com/908-glitch/dukaaniq/tree/foundation/product-blueprint/docs) for the roadmap and system design.
