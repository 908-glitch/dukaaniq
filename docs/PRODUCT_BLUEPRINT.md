# DukaAnIQ Product Blueprint

**Status:** Working product foundation  
**Version:** 0.1  
**Product thesis:** A shop's records, payment evidence, customer commitments and local context should become one reliable operating memory that helps a retailer decide what to do next.

## 1. Product definition

DukaAnIQ is a device-independent, voice-first business intelligence companion for India's neighbourhood kirana and general stores.

**Positioning:** Your Shop. Your Intelligence. Your Next Move.  
**Product promise:** Speak. Record. Reconcile. Recover. Anticipate.

DukaAnIQ is not only a digital khata or speech-to-text form. It connects daily shop activity to verified records, financial understanding and merchant-approved actions.

### Four product jobs

1. **Remember** — capture sales, credit, payments, expenses, customer commitments and operational events.
2. **Recover** — track outstanding credit, promised dates, partial payments and follow-up history.
3. **Reconcile** — explain cash differences and connect UPI evidence to the right business record without assuming a match.
4. **Anticipate** — combine the shop's own patterns with weather, calendar and local context to suggest relevant next steps.

The differentiator is the closed loop across all four jobs, not any single AI feature.

## 2. Users and access modes

### Primary: owner/operator
Runs a kirana or general store, often with little time at the counter. Needs fast capture, clear outstanding balances, reliable closing and simple language.

### Access mode A: smartphone owner
Uses a mobile-first PWA for visual overview, voice/text capture, ledger, reconciliation, insight and approvals.

### Access mode B: feature-phone owner
Uses a phone call/IVR, keypad navigation and concise SMS notifications. The product must not assume the phone can run an app or expose SMS automatically.

### Access mode C: hybrid shop
Owner uses a feature phone while a family member or staff member uses a smartphone. They share one store record with permissions and transaction attribution.

### Secondary: staff/family operator
Can create permitted entries; sensitive actions, corrections, exports, customer data access and financial close can require owner approval.

## 3. Research basis and evidence discipline

The initial discovery includes one detailed kirana-owner interview and observations from two shops using keypad phones. These are useful directional findings, not statistically representative market evidence.

Observed themes:
- One interviewed shopkeeper maintains a physical register and separates cash, UPI and udhaar.
- The same merchant described managing approximately 150–200 credit customers independently, reviewing delayed payments and using WhatsApp reminders.
- Staff availability, backups, reliability, customer support and payment-provider experience mattered to the merchant.
- Two observed feature-phone shops used QR payments and SMS notifications despite not using smartphones.
- Rainy-season spoilage/damage and price fluctuation were mentioned as operational concerns.
- Merchant interest in voice-assisted product entry was expressed, but workflow, accuracy and staff access still need validation.

Research gaps to validate with more merchants:
- How often entries are missed and the monetary/time impact.
- How owners distinguish payment notifications from actual bank settlement.
- Whether and when an IVR call is acceptable.
- Who is allowed to enter, edit or confirm records.
- Required languages, accents, code-switching and shop-noise tolerance.
- Backup expectations, trust requirements and willingness to pay.
- What weather-linked recommendations are useful enough to act on.

Do not present interview anecdotes or proposed pilot targets as proven market-wide facts.

## 4. Core product capabilities

### 4.1 Universal capture
Capture cash sales, credit sales, partial/full collections, expenses, refunds and relevant shop notes through:
- Voice input with visible listening state.
- Text entry fallback.
- Guided manual forms.
- Feature-phone IVR.
- Explicitly supported statement or notification imports in later stages.

Every capture has a source, timestamp, actor and verification state.

### 4.2 Understanding and verification
The assistant extracts intent, customer, amount, date/due date, payment mode and transaction type. It must:
- Ask when a name or amount is ambiguous.
- Read back important fields before saving.
- Require merchant confirmation for financial writes.
- Show a clear failure state if speech permission, recognition or network access fails.
- Preserve typed-command fallback on every supported screen.
- Never interpret a failed or partial recognition as a saved transaction.

### 4.3 Shared business memory
A single store-scoped data model powers every interface. Customer balances and cash totals are calculated from confirmed transaction records; they are not independently edited in separate dashboard widgets.

### 4.4 Payment Recovery Intelligence
Track:
- Customer outstanding balance.
- Original credit sale(s).
- Promised payment date.
- Partial and full collections.
- Days overdue and follow-up history.
- Merchant-approved reminder actions.

Prioritisation must be explainable (amount, due date, time overdue, promise history) and must not become a moral judgement or opaque customer credit score.

### 4.5 Conversational Reconciliation
Guide the owner through:
- Opening cash.
- Cash sales and cash collections.
- Cash expenses, supplier payments, refunds and withdrawals.
- Expected cash versus physically counted cash.
- UPI transaction evidence and imported statement entries.
- Unmatched, duplicate, missing or ambiguous items.
- Explicit resolution or acknowledgement of unresolved differences.

The assistant asks questions; the merchant supplies evidence and confirms. Never invent an expense to force the books to balance.

### 4.6 Transaction Intelligence Bridge
Payment notifications and statement rows are evidence, not automatically confirmed shop transactions. Match by amount, time, reference and merchant-provided context. Ask the owner to identify unmatched evidence. Keep payment receipt separate from bank settlement.

### 4.7 Shop Intelligence
Use the merchant's own verified history first. External signals such as weather or festivals add context rather than replace evidence.

Example: a forecast of rain plus the shop's historical rainy-day demand may suggest checking tea/snack stock. It must be phrased as a suggestion with an explanation and confidence, not a guaranteed prediction or automatic purchase.

### 4.8 Conversational Business Advisor
Answer grounded questions such as:
- How much udhaar is pending?
- Who promised to pay today?
- What is causing today's cash difference?
- Which expenses changed this week?
- What should I review before closing?

The advisor retrieves verified records and deterministic calculations. It explains the records used and distinguishes confirmed facts from suggestions.

### 4.9 Feature-phone IVR
A phone-call experience with language selection, explicit menu/voice prompts, read-back, confirmation, keypad fallback, concise SMS confirmations and safe session timeout. The IVR is another interface to the same backend, not a separate ledger.

### 4.10 Trust, privacy and control
- Store-level data isolation.
- Role-based staff permissions.
- Explicit confirmation for financial writes and external actions.
- Append-only audit events for correction and reversal.
- Encryption in transit and at rest in production.
- Export, backup and tested recovery.
- Clear source and verification provenance.
- Audio recording off by default unless a clear, consent-based need is established.
- No production secrets in the repository.

## 5. Transaction rules — product invariants

1. Only confirmed records affect financial totals.
2. A credit sale increases customer udhaar but does not increase cash drawer balance.
3. A cash collection reduces customer udhaar and increases expected cash.
4. A UPI collection reduces customer udhaar only after the merchant confirms the payment evidence match; it does not increase cash drawer balance.
5. A payment notification is not proof of bank settlement.
6. A UPI payer identity match alone does not change a balance; amount, transaction and confirmation must be reviewed.
7. Expenses affect cash only when their payment mode is cash. Non-cash expenses affect the relevant account view, not physical cash.
8. Corrections create reversal/correction events; prior financial history is not silently overwritten.
9. Duplicate evidence must be detected or flagged before posting.
10. A failed voice/network action must never appear as saved.

## 6. MVP scope

### First end-to-end merchant journey
1. Owner sees a concise morning brief.
2. Owner records a credit sale to a named customer with a due date.
3. Owner records a partial cash or UPI collection.
4. A payment evidence item is reviewed and matched.
5. Owner closes the day by entering counted cash.
6. DukaAnIQ explains any discrepancy and records the owner's confirmed reason.
7. The same confirmed records update Home, Ledger, Hisaab and Insights.
8. A feature-phone user can complete the supported subset over IVR simulation, then real telephony after integration.

### MVP must include
- Store and user identity model.
- Shared, deterministic transaction ledger.
- Customer directory and transaction history.
- Cash expected-versus-counted calculation.
- UPI evidence inbox and explicit matching.
- Voice/text capture with confirmation.
- Hindi and English full-interface translation; Hinglish voice path where supported.
- Payment commitment and reminder workflow (initially simulated or user-triggered).
- Grounded daily brief and basic advisor.
- Docker Compose development environment.
- Tests for ledger invariants, voice failure paths and reconciliation.
- Public documentation and reproducible setup.

### Not in first MVP
- GST filing/accounting compliance.
- Lending or customer credit scoring.
- Automatic inventory purchasing.
- Full ERP and payroll.
- Unverified integrations with all banks or UPI providers.
- Silent always-on microphone or wake-word listening.
- Automatic reading of SMS on every feature phone.

## 7. Success measures

North-star: **time to a trustworthy daily close** — elapsed time to close with significant differences resolved or explicitly acknowledged.

Supporting measures:
- Time to record a transaction.
- Voice intent/field accuracy and correction rate.
- Percentage of financial writes explicitly confirmed.
- Customer balance correction rate.
- UPI evidence match rate and unresolved evidence count.
- Reconciliation time and unresolved cash difference.
- Follow-up completion and collections recorded.
- Insight usefulness rating and action acceptance.
- Weekly active stores and retention, split by access mode.

Pilot targets must be labelled as targets until measured.

## 8. Product principles

- The merchant stays in control.
- Accuracy beats automation theatre.
- Voice is an input method, not the product by itself.
- One business memory across devices.
- Local language is a core interface decision.
- Explain every financial number.
- Separate evidence, inference and confirmed fact.
- Design for noisy counters, interrupted work and low-end devices.
- Never hide uncertainty or failed synchronisation.
