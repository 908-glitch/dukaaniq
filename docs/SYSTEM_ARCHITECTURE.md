# DukaAnIQ System Architecture

**Status:** Proposed target architecture  
**Version:** 0.1  
**Decision:** Start as a modular monolith with clean boundaries. Do not introduce microservices before usage and operational needs justify them.

## 1. Target architecture

```text
SMARTPHONE / TABLET / DESKTOP PWA       FEATURE PHONE
- Hindi / English UI                    - IVR call
- Voice and text capture                - Keypad fallback
- Ledger / reconciliation               - SMS alerts
- Advisor / insight                     - Call summary
               |                              |
               +------------- HTTPS ----------+
                              |
                       API / Auth Layer
                              |
                  MODULAR BACKEND (FastAPI)
       +----------------------+----------------------+
       |                      |                      |
  Capture & Voice        Ledger & Customers      Reconciliation
  Intent parsing         Transaction engine      Cash close
  Confirmation           Commitments             UPI evidence
       |                      |                      |
       +----------------------+----------------------+
                              |
                    Shop Intelligence Layer
       +----------------------+----------------------+
       |                      |                      |
   Payment Recovery       Context/Weather        Advisor
   Prioritisation          Pattern analysis       Grounded Q&A
       |                      |                      |
       +----------------------+----------------------+
                              |
                PostgreSQL — source of truth
                              |
           Audit events / background jobs / notifications
                              |
       Provider adapters: ASR/TTS, LLM, weather, SMS, telephony
```

All external providers sit behind adapters so one vendor can be replaced without rewriting product logic.

## 2. Recommended implementation stack

### Client
- React + TypeScript + Vite.
- Mobile-first responsive PWA.
- Accessible component and design-token system.
- Client-side offline queue only for safe draft capture; financial writes require server confirmation.
- Hindi and English UI dictionaries; voice locale selected separately.

### Backend
- Python + FastAPI.
- Pydantic schemas for requests and responses.
- SQLAlchemy 2.x for persistence.
- Alembic for database migrations.
- Modular domain services for ledger, customers, evidence, reconciliation, recovery and insights.

### Data and operations
- PostgreSQL as the canonical business data store.
- Redis and a worker only when scheduled reminders, imports or telephony jobs require asynchronous processing.
- Docker Compose for local development and reproducible judging.
- Structured logs, health checks and request IDs.
- Production deployment behind HTTPS reverse proxy with managed database and automated backups.

### AI and voice
- Speech recognition and speech synthesis behind provider interfaces.
- Browser Web Speech API may be an optional development/demo adapter, not the only production speech route.
- LLM used for language understanding, explanation and suggestions with schema-constrained outputs and controlled tools.
- Deterministic services perform all amounts, balances, cash calculations, duplicate checks and writes.
- The app works without any AI key: text/manual capture and core ledger continue; AI-dependent features disclose that a provider is not configured.

### External integrations (later)
- Weather provider adapter.
- SMS provider adapter.
- Telephony/IVR provider adapter suitable for Indian numbers.
- UPI/bank statement import through user-supplied files first; do not assume access to private payment APIs.
- Provider choice is a separate researched decision before production integration.

## 3. Backend module boundaries

- `auth`: authentication, sessions and role checks.
- `tenancy`: merchant/store isolation.
- `customers`: customer identity and contact preferences.
- `transactions`: append-only financial records and balance projections.
- `capture`: voice/text/manual command lifecycle.
- `evidence`: UPI notifications and statement evidence, matching and duplicate detection.
- `reconciliation`: cash close, UPI review and discrepancy workflow.
- `recovery`: commitments, due dates, reminder history and approval.
- `insights`: deterministic metrics, rules and explanations.
- `advisor`: retrieval and tool orchestration over verified business data.
- `channels`: IVR, SMS and device-specific adapters.
- `audit`: immutable event trail.
- `notifications`: in-app and provider-delivered messages.

## 4. Core data model

Every business record is scoped to a `store_id`. Users belong to a store and have a role.

### Store and people
- `Merchant`: account owner.
- `Store`: business identity, timezone, locale, settings.
- `StoreUser`: user-to-store membership, role and status.
- `Customer`: name, optional phone, aliases, preferred language, active status.

### Financial records
- `Transaction`: store, type, amount in integer minor units (paise), currency, customer/supplier reference, payment mode, occurred_at, created_by, source, status, idempotency key and notes.
- `CreditCommitment`: customer, originating credit transaction, promised date, amount outstanding, status.
- `PaymentEvidence`: source, external reference, amount, payer/payee text, event time, imported_at, evidence status, duplicate fingerprint and matched transaction.
- `TransactionAllocation`: connects a confirmed payment to one or more credit transactions, supporting partial payments and explicit allocation.
- `ExpenseCategory`: shop-defined expense categories.

### Closing and intelligence
- `ReconciliationSession`: business date, opening cash, calculated expected cash, counted cash, difference, status and closer.
- `ReconciliationItem`: discrepancy/evidence item, explanation, confirmation and resolution state.
- `Insight`: insight type, inputs/references, generated_at, confidence, explanation and expiry.
- `RecommendedAction`: action, rationale, source records, approval state, actor and completion.
- `AuditEvent`: append-only actor, action, entity, before/after reference, timestamp and request ID.

Products, suppliers and inventory should be added when validated as MVP-critical, not added as speculative complexity.

## 5. Transaction lifecycle

```text
Capture input
   -> Parse into typed command
   -> Validate fields and permissions
   -> Resolve customer / ambiguity
   -> Show read-back
   -> Merchant confirms
   -> Commit transaction in database
   -> Append audit event
   -> Recalculate derived balances
   -> Return receipt and updated UI
```

Use explicit statuses such as `DRAFT`, `PENDING_CONFIRMATION`, `CONFIRMED`, `REJECTED`, `REVERSED`. A draft or unconfirmed payment must not affect balances.

## 6. Financial calculation rules

Store money as integer paise; format as rupees only at display time.

- Customer outstanding = confirmed credit allocations minus confirmed payments allocated to those credits, adjusted by confirmed reversals.
- Expected cash = opening cash + confirmed cash sales + confirmed cash collections - confirmed cash expenses - confirmed cash supplier payments - confirmed cash refunds/withdrawals, plus/minus explicitly typed cash adjustments.
- Credit sales do not change physical cash.
- UPI payments do not change physical cash.
- UPI settlement into a bank account is a separate event from the customer's payment.
- Unmatched evidence does not change customer balances.
- Duplicate evidence cannot be posted twice.
- Corrections append reversals or adjustment entries; do not silently overwrite financial history.

All formulas need unit tests and example-based acceptance tests before connecting a UI.

## 7. API outline

Initial REST resources:
- `POST /api/v1/auth/session`
- `GET /api/v1/me`
- `GET/POST /api/v1/customers`
- `GET /api/v1/customers/{id}/ledger`
- `GET/POST /api/v1/transactions`
- `POST /api/v1/transactions/{id}/confirm`
- `POST /api/v1/transactions/{id}/reverse`
- `GET/POST /api/v1/payment-evidence`
- `POST /api/v1/payment-evidence/{id}/match`
- `POST /api/v1/reconciliation-sessions`
- `POST /api/v1/reconciliation-sessions/{id}/close`
- `GET /api/v1/insights/daily`
- `POST /api/v1/assistant/interpret`
- `GET /healthz` and `GET /readyz`

API contracts must be versioned, validated and documented with OpenAPI.

## 8. Voice architecture and failure handling

A voice action is a state machine, not a single microphone button:

`IDLE -> PERMISSION_CHECK -> LISTENING -> TRANSCRIBING -> PARSING -> NEEDS_CLARIFICATION or PENDING_CONFIRMATION -> SAVING -> SAVED`

Failure states include `PERMISSION_DENIED`, `UNSUPPORTED`, `NETWORK_ERROR`, `NO_SPEECH`, `LOW_CONFIDENCE`, `CANCELLED` and `SAVE_FAILED`.

Requirements:
- No silent or always-on listening.
- Explicit start, pause/stop and end controls.
- Permission requested only after user gesture.
- Clear browser/device guidance on denial.
- Typed fallback always available.
- Display transcript and parsed fields before financial confirmation.
- Network retry must be idempotent to avoid duplicate transactions.
- If speech recognition is unavailable, all non-voice app functions remain usable.
- Keep audio ephemeral by default; define retention and consent before any recording storage.

## 9. Security and privacy baseline

- Tenant isolation enforced in backend queries and tests.
- Password/session security and secure cookies in production.
- Role-based permissions and least privilege.
- HTTPS in hosted environments.
- Validate and rate-limit external-facing endpoints.
- Protect against CSRF/XSS/SQL injection.
- Secrets only in deployment environment, never in Git.
- Redact phone numbers, audio and sensitive financial data from logs.
- Audit all financial writes, approvals, reversals and exports.
- Merchant can export and request deletion under the product policy.
- Backups must be encrypted and restoration tested.
- Avoid collecting raw audio unless required and consented.

## 10. Environments and deployment

### Local
Docker Compose: frontend, backend and PostgreSQL. Optional provider integrations disabled by default. Seeded fictional demo data.

### Staging
HTTPS, isolated staging database, test provider accounts, synthetic data and test phone numbers.

### Production
HTTPS, managed PostgreSQL, encrypted backups, monitoring, alerting, log redaction, migrations and rollback procedure.

Do not expose PostgreSQL publicly. Keep demo and real merchant data isolated.

## 11. Engineering quality gates

Every feature must include:
- Product acceptance criteria.
- UI states: loading, empty, success, error, offline and permission denied where applicable.
- Unit tests for domain logic.
- Integration tests for API/database behaviour.
- End-to-end tests for the main merchant journey.
- Accessibility and mobile layout review.
- Hindi/English content review.
- Docker build and startup verification.
- Documentation of simulated versus live integrations.
