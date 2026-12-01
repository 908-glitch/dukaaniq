# DukaAnIQ Decision Log

This log records decisions and the reasoning behind them. Revisit an entry only with evidence, a clear trade-off and a migration plan.

## D001 — Modular monolith before microservices
**Decision:** Start with a modular FastAPI backend and clear domain packages.  
**Reason:** The product is early, the team is small, and transactional consistency is more important than independent service deployment.  
**Revisit when:** team ownership, load or reliability boundaries justify extraction.

## D002 — PostgreSQL as source of truth
**Decision:** Use PostgreSQL for store, user, customer, transaction, evidence, reconciliation and audit data.  
**Reason:** Strong relational constraints and transactions are appropriate for financial records.  
**Revisit when:** there is measured evidence of a specialized storage need.

## D003 — Deterministic financial engine
**Decision:** AI can interpret and explain; deterministic application code computes balances, cash and allocations.  
**Reason:** Financial arithmetic and state changes must be testable, repeatable and auditable.  
**Non-negotiable:** LLM must never directly write balances or invent transaction totals.

## D004 — Append-only correction history
**Decision:** Financial corrections use reversals/adjustments and audit events, not silent mutation.  
**Reason:** Merchants need to understand who changed what and why.

## D005 — One ledger across access channels
**Decision:** Smartphone, web and IVR use the same API and store ledger.  
**Reason:** Device independence is a core product promise. Separate channel databases would create conflicting records.

## D006 — Explicit voice activation
**Decision:** No always-on microphone or hidden wake word. Start and stop are explicit, state is visible, and typed fallback is always available.  
**Reason:** Privacy, battery, browser security and user trust.

## D007 — Provider adapters for speech and telephony
**Decision:** Do not hardwire a single speech, LLM, weather, SMS or telephony vendor into domain logic.  
**Reason:** Pricing, language quality, availability and India coverage need evaluation and may change.

## D008 — No automatic bank-settlement inference
**Decision:** A UPI notification or imported payment evidence is not equivalent to bank settlement.  
**Reason:** Transaction receipt, payer identification, business allocation and settlement are separate events.

## D009 — Hindi-first interface with independent speech locale
**Decision:** Hindi is the first-run UI default; English is a full UI alternative. Voice locale is separately selectable.  
**Reason:** UI language and spoken-language preference may differ; mixing them causes poor control and recognition behaviour.

## D010 — Local demo is not production sync
**Decision:** Keep localStorage only for the disposable prototype. Production app uses authenticated server persistence.  
**Reason:** Local browser state cannot guarantee backup, multi-device consistency or shop-user access.

## D011 — Weather as contextual intelligence
**Decision:** Weather should influence a recommendation only when linked to local store hours and the shop's own relevant data.  
**Reason:** A forecast card alone is not a defensible product differentiator.
