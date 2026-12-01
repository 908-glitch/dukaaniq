# DukaAnIQ Development Roadmap

**Status:** Proposed sequence  
**Rule:** A phase is complete only when its acceptance criteria and tests pass. Scope can change after merchant validation; production reliability must not be traded for feature count.

## Phase 0 — Product foundation (current)
- Confirm product thesis, target users, four core jobs and differentiators.
- Document evidence versus assumptions.
- Agree MVP boundaries, financial invariants and trust requirements.
- Map primary merchant journeys and define product language.

**Exit gate:** Product blueprint and architecture reviewed and versioned in GitHub.

## Phase 1 — Repository and prototype audit
- Keep current prototype as a reference and demo fallback.
- Inventory all current screens, actions, sample data and known limitations.
- Record screenshot states and interaction gaps.
- Establish feature branches, pull requests, CI checks and version tags.
- Confirm Docker Compose starts from a clean clone.

**Exit gate:** Reproducible local run and a documented baseline; no destructive rewrite of the current main branch.

## Phase 2 — Domain model and financial engine
- Define transaction types, statuses, payment modes and source provenance.
- Define customer credit allocations and partial payment rules.
- Define cash expected formula and reconciliation state.
- Define UPI evidence and matching lifecycle.
- Implement deterministic calculations with test fixtures before AI integration.

**Exit gate:** Ledger invariants pass unit and integration tests; duplicate and reversal handling works.

## Phase 3 — Backend and persistence
- Create FastAPI modular monolith.
- Add PostgreSQL, migrations and seeded fictional demo store.
- Add store/user/role tenancy and authentication.
- Add customer, transaction, commitment and audit APIs.
- Add health/readiness endpoints and API documentation.

**Exit gate:** Data survives restart, stores are isolated, and financial writes are auditable.

## Phase 4 — Product UX and client rebuild
- Define design tokens, responsive patterns and accessible components.
- Rebuild Home, Ledger, Hisaab, Insights and IVR around API contracts.
- Add Hindi-default / English full-interface toggle and voice language preference.
- Add explicit loading, error, offline, confirmation and empty states.
- Keep visual hierarchy calm and reduce counter-time interaction complexity.

**Exit gate:** All sections show the same backend data on desktop/mobile; core journey works without speech.

## Phase 5 — Voice capture
- Define schema for commands and confidence/ambiguity.
- Build explicit voice session state machine and transcript preview.
- Implement typed fallback.
- Add Hindi/English/Hinglish command understanding.
- Add ASR/TTS adapter; compare providers with real shop noise and code-switching.
- Require read-back and merchant confirmation; make saves idempotent.

**Exit gate:** Verified test corpus of realistic commands, ambiguous cases, noisy/unsupported/denied states and no duplicate financial writes.

## Phase 6 — Payment recovery intelligence
- Build customer ledger and credit allocation timeline.
- Track promises, partial payments and overdue status.
- Add prioritisation rationale and follow-up history.
- Add merchant-approved reminder preview and send workflow.
- Start with in-app/manual or simulated delivery; connect SMS/WhatsApp only after provider, consent and compliance review.

**Exit gate:** Every reminder is traceable and owner-approved; customer balances reconcile to confirmed transactions.

## Phase 7 — Conversational reconciliation and UPI evidence
- Build opening/counted cash close.
- Add cash expense, collection and refund classification.
- Add statement import (CSV first) and evidence inbox.
- Add matching suggestions with confidence and duplicate detection.
- Require merchant review before allocation.
- Separate customer payment, UPI transaction evidence and bank settlement.

**Exit gate:** Known scenarios produce explainable cash and UPI results; unmatched evidence never changes balances.

## Phase 8 — Shop Intelligence and advisor
- Build deterministic daily brief from confirmed records.
- Add rule-based operational insights and explanations.
- Add weather provider adapter and link weather to store history only after enough data exists.
- Add grounded advisor retrieval with tool allowlist.
- Show source, time window, confidence and recommended next action.
- Measure usefulness with merchant feedback.

**Exit gate:** Advisor cannot invent balances or actions; every financial answer cites records/time windows.

## Phase 9 — Feature-phone IVR and hybrid access
- Validate actual call journeys and language preferences with merchants.
- Select telephony provider after a current cost/coverage/compliance comparison.
- Implement call/session authentication, PIN where appropriate, keypad fallback and safe timeout.
- Connect IVR to the same API and ledger.
- Add concise SMS confirmations with delivery status.
- Add staff permissions and activity attribution.

**Exit gate:** Feature-phone flows pass end-to-end tests with the same ledger invariants as smartphone flows.

## Phase 10 — Pilot, reliability and deployment
- Recruit a small, consent-based pilot cohort.
- Establish baseline measures for recording time, close time, correction rate and confidence.
- Run usability and field tests across smartphone, feature-phone and hybrid users.
- Implement backups, recovery drills, monitoring, support and incident process.
- Deploy staging first, then production with migration/rollback plan.
- Publish privacy, data retention and support policies.

**Exit gate:** Pilot evidence supports continuing; high-severity financial and privacy issues are resolved.

## Phase 11 — Pitch and go-to-market package
- Update the pitch deck to match the product that actually works.
- Separate current functionality, simulated flows and roadmap.
- Present merchant evidence with sample size and limitations.
- Include architecture, provider dependencies, failure plan and cost model.
- Include pricing as a hypothesis until validated.
- Create a 3-minute product demo showing one coherent merchant day.
- Prepare a clear setup guide and reproducible deployment.

**Exit gate:** Demo can be reproduced from a clean environment; all claims can be substantiated.

## Development workflow

1. Work on a feature branch, not directly on `main`.
2. Write acceptance criteria before implementation.
3. Keep pull requests focused and reviewable.
4. Run app checks, domain tests and Docker Compose validation.
5. Record a short changelog and screenshots for UX changes.
6. Merge only when tests pass and the feature is demonstrable.
7. Tag stable milestones (for example, `v0.2-foundation`, `v0.3-ledger`).
8. Never put real merchant records, passwords, API keys or phone numbers in test fixtures or commits.

## Initial priority order

The highest-risk foundations are the financial engine, data consistency, voice command verification and permission/failure handling. Visual polish follows the agreed information architecture; production AI and telephony follow only after core flows are reliable.
