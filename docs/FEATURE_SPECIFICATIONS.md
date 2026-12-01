# DukaAnIQ Feature Specifications

**Version:** 0.1 · **Status:** Proposed · **Scope:** Product behaviour independent of implementation

This document turns the product blueprint into testable feature requirements. Every feature uses the same store data, transaction rules and permission model.

## F01 — Store onboarding and language

### Goal
Make a merchant comfortable setting up the shop, choosing a language and understanding where their data lives.

### Requirements
- First run asks for shop name, preferred interface language, timezone and initial cash float.
- Hindi is the first-run interface default; English is available through a persistent full-interface toggle.
- Voice input language is a separate preference: Hindi, English (India), or Hinglish where the recognition provider supports it.
- Language switching must cover navigation, labels, validation, confirmations, errors, notifications, empty states and generated assistant UI.
- Merchant can change language at any time without losing an in-progress draft.
- Current sync state and data location are always visible.
- Demo mode must be labelled clearly; production mode must never suggest local-only data is cloud-backed.

### Acceptance
- A new user sees Hindi on first run.
- Switching to English updates every visible static and dynamic label.
- Preference survives reload and re-login.
- A partially completed transaction remains intact when the language changes.
- Voice locale can differ from interface language.

## F02 — Home and daily overview

### Goal
Show what matters now, not a dashboard full of competing numbers.

### Primary content
- Today's confirmed sales.
- Total outstanding udhaar and number of customers with a balance.
- Expected cash / last closing state.
- Up to three prioritised actions.
- One short, evidence-backed shop recommendation.
- One primary voice/text entry point.

### Requirements
- Every number links to the relevant records and date range.
- Priorities have a reason and a next action.
- No duplicate cards for the same issue.
- Empty states explain what to do next.
- Owner can open Ledger, Hisaab, Insights or Phone access without losing an active in-app assistant session.

### Acceptance
- A confirmed transaction updates the relevant Home values immediately.
- An unconfirmed draft never changes a KPI.
- Priority cards link to the underlying record or section.
- Mobile shows a calm hierarchy and touch targets suitable for one-handed use.

## F03 — Voice and text assistant

### Goal
Let a retailer record and retrieve shop information in natural language, while keeping financial writes safe.

### Supported intent families
- Credit sale: "Ramesh ko 500 rupaye ka udhaar likh do, Friday ko dega."
- Payment received: "Ramesh ne 200 rupaye cash de diye."
- Expense: "Aaj 150 rupaye transport mein kharch hue."
- Sales/expense queries: "Aaj kitni bikri hui?"
- Outstanding balance: "Ramesh ka kitna baaki hai?"
- Navigation: "Ledger kholo", "Hisaab dikhao."
- Reconciliation: "Mere cash mein 300 rupaye kam hain."

### Interaction state machine
`IDLE -> PERMISSION_CHECK -> LISTENING -> TRANSCRIBING -> PARSING -> CLARIFICATION or REVIEW -> CONFIRMATION -> SAVING -> SAVED`

Failure states include unsupported browser, permission denied, no input device, audio busy, no speech, recognition network failure, ambiguity, user cancellation, offline state and server failure.

### Requirements
- Start is explicit and initiated by user gesture.
- Stop listening ends audio capture; End session closes the assistant session.
- Never use a hidden wake word or silently listen in the background.
- Always show the current state and the recognised transcript.
- Text fallback is available even when speech is unavailable.
- Parse into structured fields: intent, customer, amount, date, due date, payment mode and confidence/ambiguity flags.
- For multiple similar names, ask the merchant to choose.
- For missing mandatory fields, ask one focused question at a time.
- Read back all financially material fields.
- Confirm button clearly states the action (e.g. "Confirm ₹200 payment").
- No write occurs until explicit confirmation.
- Retry must not create duplicates; use an idempotency key.
- Keep one shared assistant component available across all application sections.
- The assistant may navigate within the app while retaining conversation context, but microphone activation remains explicit.

### Acceptance
- Hindi transcript with digits and Devanagari numerals both parse correctly for known test commands.
- A payment cannot be saved without customer, amount and payment mode.
- An ambiguous customer name cannot be auto-selected.
- Denial of permission leaves typed entry fully usable and explains site settings.
- Unsupported SpeechRecognition does not break the rest of the app.
- Duplicate confirmation/retry creates at most one transaction.
- An action can be cancelled without changing balances.

## F04 — Customer ledger and profiles

### Goal
Make customer credit transparent and recoverable.

### Customer list
- Search by name, alias and permitted phone suffix.
- Filter by pending, overdue, settled and recently active.
- Show current balance, oldest due date, latest activity and next promised date.
- Sort by due date, balance or last activity.

### Customer profile
- Contact and language preferences.
- Opening balance with provenance.
- Chronological credit sales, payments, reversals and adjustments.
- Remaining balance by originating credit entry.
- Promises and follow-up timeline.
- Receipt/share options only after merchant confirmation.

### Requirements
- Customer balance is derived from confirmed records and allocations.
- Partial payments are supported and allocated transparently.
- Multiple credit entries can be paid in a merchant-selected or explicit order.
- Editing a phone number does not change identity or transaction history.
- Customer merge requires owner permission and full audit trail.
- Reminder action previews exact customer, amount, message and destination; no automatic sending without consent.

### Acceptance
- Customer total equals the sum of all confirmed outstanding credit allocations.
- Every displayed amount can be traced to records.
- Partial payment reduces the correct outstanding item(s).
- Reversal restores the correct balance with a visible correction event.
- Reminder is not marked sent unless a provider confirms delivery/acceptance.

## F05 — Payment Recovery Intelligence

### Goal
Help the shopkeeper decide whom to follow up with and why.

### Inputs
- Outstanding amount.
- Due/promised date.
- Days since due date.
- Previous follow-up date and response.
- Merchant-entered context such as "will pay after salary."

### Prioritisation
Use transparent rules and show the reason, e.g. "₹800 promised yesterday; no payment recorded yet." Do not use hidden risk scores or judgemental labels.

### Actions
- Call customer (manual action).
- Copy/share approved reminder.
- Mark follow-up attempt and outcome.
- Record payment or new promise.
- Snooze with a merchant-selected date.

### Acceptance
- Follow-up history never changes financial balance.
- A promise is not treated as a payment.
- Reminder language is respectful and opt-in.
- Due/overdue status follows store-local date and documented policy.

## F06 — Hisaab: cash reconciliation

### Goal
Make daily close a guided evidence review rather than an unexplained calculator.

### Expected cash
`opening float + confirmed cash sales + confirmed cash collections - confirmed cash expenses - confirmed cash supplier payments - confirmed cash refunds/withdrawals + explicit cash adjustments`

Credit sales and UPI transactions do not change the physical cash drawer.

### Workflow
1. Choose business date and confirm opening float.
2. Review day's cash inflows and outflows.
3. Enter physically counted cash.
4. See exact difference and contributing records.
5. Resolve only with a specific expense/payment/adjustment or log as unresolved.
6. Confirm close; retain a snapshot and audit record.
7. Reopen only through an owner-authorised correction flow.

### Acceptance
- Expected cash is deterministic and reproducible from records.
- A shortage is not auto-labelled as a missing expense.
- A difference cannot be hidden by changing a KPI.
- Closed-day summary is immutable except through a correction/reopen process.
- Cash count and reconciliation survive reload and backend restart.

## F07 — UPI and payment evidence bridge

### Goal
Connect payment evidence to customer credit without assuming that a notification is a business record or bank settlement.

### Evidence fields
- Source/provider.
- External reference or fingerprint.
- Amount and currency.
- Event time and received/imported time.
- Sender/payer/payee text if available.
- Raw evidence location/hash, subject to privacy policy.
- Evidence status and review history.

### States
`RECEIVED -> UNMATCHED -> REVIEWING -> MATCHED` or `POSSIBLE_DUPLICATE`, `REJECTED`, `IGNORED`.

### Requirements
- CSV statement import is the first controlled integration path.
- Parse preview before saving imported evidence.
- Dedupe by stable reference/fingerprint and amount/time fallback.
- Suggested customer match explains matching signals.
- Merchant explicitly confirms the evidence and allocation.
- Payment receipt and bank settlement are separate records.
- Unmatched evidence never changes any customer balance.
- Duplicate evidence cannot be allocated twice.

### Acceptance
- Re-importing the same statement does not duplicate evidence.
- Matching evidence changes outstanding only after confirmation and allocation.
- A notification alone is not described as settlement.
- Merchant can reject a proposed match without altering ledger.

## F08 — Shop Intelligence and weather context

### Goal
Turn shop data into a small number of useful next actions.

### First insights
- Outstanding credit concentration and follow-up priorities.
- Daily/weekly sales and expense movement.
- Unresolved cash difference.
- Unmatched UPI evidence.
- Unusual changes against the shop's own baseline.
- Weather/context-based stock checks when the store has enough relevant history.

### Weather principle
Weather is a context signal, not a standalone forecast card. Combine forecast, location, store hours, product/category history and merchant feedback. Example: "Rain is likely during your evening hours; on comparable rainy evenings your tea/snack sales were higher. Check stock." Do not forecast sales when there is insufficient store history.

### Acceptance
- Each insight includes time window, data sources and reason.
- Low-data confidence is explicitly labelled.
- No recommendation implies a purchase/order has been placed.
- Weather provider failure does not break the rest of the app.
- A merchant can dismiss or rate an insight.

## F09 — Conversational business advisor

### Goal
Answer shop questions using verified store records.

### Requirements
- Use a deterministic tool for totals, balances and date windows.
- LLM may classify question, select an allowlisted retrieval/calculation tool and explain the returned result.
- LLM may not directly write ledger records or invent totals.
- Answers show the period and relevant source records.
- If data is insufficient or contradictory, say so and ask one clarifying question.
- Suggestions are separate from confirmed facts.

### Acceptance
- Asking for total pending balance returns the same result as ledger calculation.
- Advisor cannot update data without an explicit structured workflow.
- Every money answer includes the relevant business date/period.
- Missing data is not presented as zero.

## F10 — Feature-phone IVR and hybrid operations

### Goal
Give a feature-phone user access to the same shop memory.

### Initial IVR journey
- Call and authenticate.
- Select language using keypad or speech.
- Listen to concise menu.
- Capture one transaction at a time.
- Read back customer, amount and due date.
- Confirm/cancel with keypad.
- Read balance or today's summary.
- Receive SMS confirmation after server acknowledges save.

### Requirements
- IVR session and app call the same backend transaction service.
- Phone number alone is not sufficient for sensitive financial access; use PIN or stronger approved mechanism.
- Session timeout and call disconnect discard unconfirmed drafts.
- Keypad fallback is always available.
- Never save a transaction when DTMF/voice input is partial or ambiguous.
- Staff actions identify staff actor; owner can review.

### Acceptance
- IVR save appears immediately in smartphone ledger after server confirmation.
- A cancelled or dropped call creates no financial entry.
- Wrong PIN rate is limited and sensitive data is not read aloud before authentication.
- SMS receipt states "recorded in DukaAnIQ", not "bank settled", unless independently confirmed.

## F11 — Staff roles, audit and data protection

### Initial roles
- Owner: full control, settings, close/reopen, export and staff management.
- Manager: operational entries, review and permitted reconciliation.
- Staff: limited capture and customer lookup according to owner settings.

### Requirements
- Server enforces access; hiding a button is not security.
- Every financial write records actor, source, timestamp, device/session and confirmation.
- Audit log is append-only.
- Sensitive exports and corrections require stronger authorisation.
- Phone, financial and audio data are minimised and redacted from logs.
- Merchant can export data and request deletion.

### Acceptance
- Automated tests prove cross-store access is denied.
- Staff cannot perform owner-only actions by calling API directly.
- Audit records survive reversal and correction.
- Secrets and real customer data never enter Git.

## F12 — Offline and sync

### Requirements
- Read-only cached view may be available offline.
- Draft capture queue can save a local draft with unique client ID and visible "not synced" state.
- Financial writes are confirmed only after server acknowledgement.
- Retries are idempotent.
- Conflict resolution is explicit; last-write-wins is not acceptable for financial records.
- Show last successful sync time and pending draft count.

### Acceptance
- Offline draft is not counted in balance.
- Reconnect uploads draft once and requests confirmation if required.
- Same request replay cannot duplicate a transaction.
- User can discard an unsynced draft.

## F13 — Trust and operational reliability

- Backup schedule and restore drills.
- Monitoring for API, database, queue and provider failures.
- Data export and support route.
- Incident communication for outage/data sync.
- Clear "last synced" and service state.
- Privacy notice, consent and retention settings.
- Accessibility for larger text, contrast and low-end devices.

## MVP acceptance journey

A single owner should be able to:
1. Create a store and customer.
2. Record a ₹500 credit sale to Ramesh with a promised date.
3. Confirm the read-back.
4. Record a ₹200 partial cash payment and see ₹300 outstanding.
5. Import or add a ₹450 UPI evidence item, review and reject or match it without false allocation.
6. Close the day with opening float, inflows, expenses and counted cash.
7. Resolve or explicitly acknowledge a difference.
8. Ask the advisor what remains pending and receive a sourced answer.
9. Access the same records through the supported IVR journey.
10. Reload/sign in on another device and see the same server-backed records.

The journey must be tested with fictional data and recorded as a repeatable end-to-end test.
