# DukaAnIQ — Voice-first Shop Intelligence Prototype

A responsive single-page app for neighbourhood retailers. It includes five connected sections: Home, Customer Ledger, Hisaab (daily reconciliation), Shop Intelligence, and feature-phone IVR simulation. Hindi is the first-time interface default; use the top-right toggle to switch the full interface to English.

## Run locally with Docker Compose

Prerequisite: Docker Desktop or Docker Engine with the Compose plugin.

```bash
docker compose up --build
```

Open **http://localhost:3000**. The root route serves the DukaAnIQ app directly. The health check is at `/healthz`. Stop with Ctrl+C; run `docker compose down` to remove the container.

No API keys, secrets, or `.env` file are required. `.env.example` documents this explicitly.

## Microphone setup

Use current Chrome or Edge on the same computer running Docker and open `http://localhost:3000`. This localhost origin is treated as a secure context. Press Start listening and allow microphone access when prompted.

If access was previously denied, use the site controls beside the address bar → Site settings → Microphone → Allow, then reload. Also check operating-system microphone privacy settings.

On a phone, a plain HTTP local-network address is generally not a secure context. Use an HTTPS deployment/tunnel for phone microphone access. Do not open the downloaded HTML as a `file://` page for microphone testing.

Microphone permission and speech recognition are separate browser capabilities. Web Speech recognition is not supported in every browser and may depend on an online browser speech service. The app provides clear permission/compatibility messages and a typed-command fallback.

## Prototype scope and limitations

- Demo data is stored in browser local storage on the current device.
- No bank, UPI provider, SMS gateway, telephony provider, cloud database, or production AI model is connected.
- Weather, IVR and advisor content are illustrative/demo experiences.
- Customer transactions require review/confirmation before changing the local demo ledger.

## Languages

- Interface: Hindi by default and English via the full-interface toggle.
- Voice input: Hindi, English (India), and Hinglish option; actual recognition depends on browser support.

## Project files

- `index.html` — responsive app, five sections, shared demo records, language toggle and voice interaction.
- `server.mjs` — Node HTTP server; serves the app at `/` and health status at `/healthz`.
- `Dockerfile` and `docker-compose.yml` — one-command container startup on port 3000.
- `.env.example`, `.gitignore`, `.dockerignore` — environment and repository hygiene.
- `scripts/check-app.mjs` — checks sections, language toggle, shared storage, microphone fallback and inline JavaScript syntax.
- `scripts/test-microphone-flow.mjs` — simulates localhost permission, denied permission and unsupported recognition paths.

## Validate

```bash
node scripts/check-app.mjs
node scripts/test-microphone-flow.mjs
docker compose config
docker compose up --build
```

Then visit `http://localhost:3000` and check all five sections. If speech recognition is unsupported, demonstrate the typed-command path.

## Hackathon submission checklist

1. Public GitHub repository with this code and Docker setup.
2. Public or unlisted YouTube demo video (3 minutes or less).
3. Pitch deck PDF with text covering problem/solution, target users/opportunity, dependencies and failure plan, and launch/growth plan.

The live application link is optional.
