# DukaAnIQ UX and Design System

**Version:** 0.1 · **Status:** Proposed design foundation

## 1. Experience principles

1. **Counter-first:** The interface must work during interruptions, noise and multitasking.
2. **One primary action:** Make the next step obvious; secondary operations are progressive disclosure.
3. **Conversation, not forms:** Voice and short prompts guide capture, but the merchant can always inspect fields.
4. **Trust before speed:** Financial entries are previewed and confirmed.
5. **One shop, one memory:** Every screen reflects the same confirmed records.
6. **Language is foundational:** Hindi-first is a default, English is equally supported, and voice locale is separately configurable.
7. **Accessible by design:** Large targets, readable type, contrast and low cognitive load.
8. **Visible state:** Listening, saving, saved, offline, permission denied and sync status must never be ambiguous.

## 2. Brand and visual tokens

| Token | Value | Use |
|---|---|---|
| Olive | `#667653` | Primary brand/action |
| Olive dark | `#536344` | Hover/active states |
| Charcoal | `#171A18` | Primary text/nav |
| Off-white | `#F7F7F4` | Main canvas |
| White | `#FFFFFF` | Cards and surfaces |
| Stone | `#D9DDD5` | Borders and dividers |
| Muted | `#777C75` | Secondary text |
| Soft olive | `#EEF2EA` | Selected/quiet state |
| Success | Muted green | Confirmed/complete only |
| Warning | Muted amber | Needs review/pending |
| Error | Muted red | Failed/unsafe state only |

Avoid decorative semantic colours and overuse of shadows or cards. A status colour must correspond to a real state.

## 3. Typography and language

- Primary: Inter or equivalent robust sans serif.
- Devanagari: Noto Sans Devanagari.
- Figures: tabular numerals where possible.
- Hindi and English layouts must tolerate different string lengths.
- Do not mix languages inside one sentence unless the merchant's selected voice mode is Hinglish.
- Use familiar retail language: udhaar, jama, hisaab, nakad, UPI. Validate regional alternatives with merchants.
- All product strings use translation keys, not runtime string replacement.
- Store language and speech locale separately.

## 4. Information architecture

Primary navigation:
1. Home — what's important today.
2. Ledger — customer accounts and recovery.
3. Hisaab — cash close and UPI evidence.
4. Shop Intelligence — daily brief, trends and advisor.
5. Phone/IVR — accessible feature-phone flow and demo.

A global assistant entry point is available from all sections, but does not silently listen.

## 5. Shared voice interaction component

### Persistent visual behaviour
- On every section, provide one consistent microphone/assistant entry point.
- Opening it shows a compact panel/sheet with language, current state, transcript and text fallback.
- State labels: Ready, Requesting permission, Listening, Processing, Review needed, Saving, Saved, Permission denied, Unsupported, Offline.
- Only one Start/Listen control is primary at a time.
- Stop listening stops the current capture; End session deactivates the session.
- The assistant remains available during in-app navigation, but the app must visibly indicate microphone state.
- Backgrounding/screen lock may stop recognition; clearly resume only after user action.

### Command confirmation card
Show:
- Detected action.
- Customer / item.
- Amount.
- Due date or payment mode.
- Source: voice or typed.
- Any uncertainty or missing field.
- Explicit Confirm and Cancel.
No transaction should be saved from an unreviewed transcript.

## 6. Screen behaviour

### Home
- Two to four key metrics, with sales and pending udhaar as top candidates.
- A compact list of up to three priorities.
- One recommended next action with reason.
- Main voice/text action.
- Full details live in relevant sections, not repeated on Home.

### Ledger
- Search and basic filters visible immediately.
- Use customer rows/cards with balance and next due date.
- A profile view shows timeline and allocation history.
- Payment capture prompts for mode and amount, supports partial amount, and previews new balance before save.
- Reminder is a preview/approval flow, not an unlabelled direct send.

### Hisaab
- Guided step sequence: review inflows/outflows → count cash → inspect difference → resolve/log → close.
- Expected vs counted are visually clear.
- Explain the components of expected cash.
- Unmatched UPI items are separately labelled as evidence requiring review.
- A missing expense suggestion is a question, never an automatic write.

### Shop Intelligence
- Show only a few ranked insights.
- Each has "Why this?" and a source/time range.
- Separate confirmed fact from predicted/estimated signal.
- Advisor responses can cite underlying ledger records/time period in UI.

### IVR
- Numbered prompts, short spoken sentences and keypad fallback.
- Language selection and repeat option.
- Confirm/cancel before writes.
- Display a matching visual transcript for demo/test.
- Clearly label simulation until telephony provider is connected.

## 7. Responsive behaviour

- Mobile first: compact header and top/sticky section nav that does not overlap OS navigation areas.
- Bottom safe-area inset respected.
- Large touch targets (minimum 44 CSS px recommended).
- Horizontal tables become scrollable or card-based.
- On desktop, sidebar and multi-column workspace are available.
- Tablet uses a compact sidebar or horizontal navigation.
- Modals become bottom sheets on small screens.
- Keyboard focus and escape/cancel behaviour work on desktop.
- Avoid hover-only actions.

## 8. Microinteractions

- Microphone: subtle pulsing only while actually listening.
- Permission request: explicit waiting state.
- Transcript: appear after recognition; do not auto-save.
- Confirmation: one checkmark after server acknowledgement.
- Balance update: subtle count transition only after confirmed save.
- Reconciliation: reveal difference breakdown; no celebratory animation when unresolved.
- Loading: skeletons or concise status for long tasks.
- Errors: state what happened and the next recovery step.
- Motion duration generally 150–250 ms; respect reduced-motion preferences.

## 9. Accessibility and resilience

- WCAG 2.2 AA target for contrast and core controls.
- Keyboard support and visible focus.
- Screen-reader labels for icon buttons.
- No information conveyed by colour alone.
- Support large text and browser zoom.
- Keep critical path usable on low-end Android and slow networks.
- Use reduced motion when requested.
- Do not make audio the only way to complete a task.

## 10. Content guidelines

- Short, direct instructions.
- Say "payment recorded" only after server acknowledgement.
- Say "UPI evidence received" when settlement is not confirmed.
- Say "needs review" rather than "wrong" for ambiguity.
- Use respectful customer reminder language.
- Never imply that a prediction is a fact.
- Keep sample/demo labels visible in development and judge demos.
