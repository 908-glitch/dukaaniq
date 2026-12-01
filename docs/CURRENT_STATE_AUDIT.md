# Current Prototype Audit

**Audited:** 1 December 2026  
**Branch/source:** `main` at the time of audit  
**Purpose:** Preserve the current demo and make the rebuild evidence-led.

## 1. Repository baseline

- Public repository: `908-glitch/dukaaniq`.
- Current app entry: `index.html`.
- App is a single HTML file of approximately 104 KB and 380 lines.
- CSS and a large inline JavaScript block are embedded in the same file.
- The inline script is approximately 73 KB.
- Five view containers exist: Home, Ledger, Hisaab, Insights and Phone IVR.
- Docker setup and a small Node static server were added.
- The app currently uses browser localStorage for persistence.
- The app does not make API fetch calls or connect to a backend service.
- No cloud database, account authentication, store tenancy or cross-device synchronisation exists.
- No production SMS, telephony, bank/UPI, weather or LLM provider integration exists.

## 2. Existing behaviour observed in source

### Home
Shows sample sales, outstanding balance, pending customer count, expected cash and up to three priority cards. It is derived from a browser-held state object.

### Ledger
Renders a customer list, outstanding balances, due/status fields and basic Payment/Remind actions. It has a recent activity list, but not yet a full customer-profile and allocation timeline.

### Hisaab
Shows expected and counted cash, a difference, a closing summary, and UPI evidence review. The current calculation is:
`openingCash + cashSales + cashCollections - cashExpenses`
clamped to zero. This omits several transaction categories required by the target product (supplier cash payments, refunds/withdrawals and explicit adjustments). The current screen is not a server-backed immutable close session.

### Insights
Produces sample/rule-based briefings from the current state. It is not a grounded production AI advisor and does not currently use a live weather source or a trained prediction system.

### Phone IVR
A browser-based keypad and SMS simulation. It is not connected to a telephony provider. The reviewed source contains a fixed example entry path rather than a general backend-connected IVR.

### Voice assistant
Uses the browser Web Speech Recognition API where available, with explicit session and permission handling plus a typed-command fallback. It first checks secure context and requests microphone permission through `getUserMedia`, then starts browser speech recognition. Speech recognition support/service availability differs by browser. This is not a backend multilingual ASR pipeline.

### Languages
Hindi is set as initial UI language and English toggle exists. Current translation uses runtime text-node/attribute translation helpers and a translation function rather than a maintained translation catalogue with stable message keys. Dynamic content can therefore escape consistent translation.

## 3. Important domain logic observations

- A customer balance is mutated directly in the browser state when a voice confirmation or IVR simulation is confirmed.
- Transaction objects are appended to a local array, but the app does not have a backend journal, database constraints or transaction-allocation table.
- Current expected-cash calculation relies on a few aggregate properties, not a full canonical transaction journal.
- The prototype's UPI flow is a user-confirmation simulation, not provider or bank verification.
- Activity history and sample SMS live in the browser state.
- The code is a useful interaction prototype, not a durable financial system.

## 4. Technical debt and risks

| Area | Current limitation | Target treatment |
|---|---|---|
| Application structure | One large HTML file and embedded script | Componentised TypeScript client with domain boundaries |
| State | In-memory object plus localStorage | Server-owned state; typed client cache |
| Persistence | Device/browser only | PostgreSQL with migrations and backups |
| Identity | No real auth or store membership | Secure auth and store/user tenancy |
| Ledger | Direct balance mutation | Append-only journal and payment allocation |
| Money | Display and calculations use JS numbers | Integer paise, validated decimal input |
| Reconciliation | Simple aggregate cash formula | Derive from confirmed typed transactions |
| UPI | Sample evidence and manual simulated match | Evidence inbox, dedupe and reviewed allocation |
| Voice | Browser SpeechRecognition | Provider abstraction, command schema and fallbacks |
| i18n | Runtime text replacement | Complete key-based Hindi and English dictionaries |
| AI | Rule-based/sample advisor | Grounded retrieval and deterministic tools |
| Weather | Static/sample context | Provider adapter and measured relevance |
| IVR | Simulated keypad flow | Real telephony only after validation |
| Permissions | Mostly UI-level prototype actions | Backend-enforced roles and audit |
| Testing | Source/microphone smoke scripts | Unit, API, integration, E2E and security tests |
| Deployment | Static Node server container | Backend, DB, client, migration and health checks |

## 5. What to preserve

- Muted olive/charcoal/off-white visual language.
- Five-section information architecture as a starting point.
- Voice assistant as a shared entry point.
- Hindi-first interface toggle.
- Merchant-confirmed transaction review.
- Cash and UPI reconciliation concept.
- Payment-recovery focus.
- Feature-phone as an access requirement.
- Responsive desktop/mobile adaptation.
- Sample journey and merchant language, while clearly labelling synthetic data.

## 6. What not to mistake for production readiness

- A visible microphone button does not prove speech recognition works on every device.
- A simulated IVR does not prove calls or SMS can be made.
- A UPI notification does not prove bank settlement.
- A sample weather card does not establish predictive demand.
- A localStorage update does not equal cloud synchronisation or backup.
- A generated summary does not equal a grounded AI advisor.
- A Dockerfile does not prove the image has been built and run in a clean environment.

## 7. Migration approach

1. Tag/preserve the current prototype as the demo baseline.
2. Build backend domain logic and tests independently of the UI.
3. Rebuild the client against documented API contracts.
4. Import only fictional seed data into the new database.
5. Keep old HTML in a clearly labelled `prototype/archive` path or git tag after a reviewed migration.
6. Do not copy any real customer data into the new system.
7. Keep old and new implementations separate until the new end-to-end journey passes.
