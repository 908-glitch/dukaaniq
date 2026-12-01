# DukaAnIQ Research and Validation Plan

**Version:** 0.1  
**Research base:** Discovery notes and interviews collected in November 2026  
**Caution:** The current evidence is qualitative and small-sample. It is directional, not statistically representative.

## 1. Research evidence available

### Interview: Kirana owner (26 November 2026)
- Approx. 35-minute discovery conversation.
- Merchant described operating a shop established in 2006 and personally working there since 2002. This timeline should be clarified rather than reconciled by assumption.
- Merchant described using a physical register and writing transactions immediately.
- Cash, UPI and udhaar are tracked separately.
- Merchant estimated approximately half of customers buy on credit and half pay immediately.
- Merchant described managing around 150–200 credit customers.
- If a customer does not pay within 3–4 days, the merchant notes it separately, reviews every 7 days and sends WhatsApp reminders requesting a payment screenshot.
- Merchant described receiving UPI settlement in the bank around 4:30–5:00 AM. This is the merchant's own description and must not be generalized as a platform rule.
- Cash is used for some purchases and staff payments.
- Merchant mentioned rainy-season damage/expiry/insects and price fluctuations such as mustard oil.
- Merchant said reliable manpower was difficult to find.
- Merchant expressed interest in voice-assisted product entry and billing, including when the owner is away and staff operate the shop.
- Merchant said reliability, backup and support matter.
- Merchant did not calculate detailed profit regularly; attention was mainly on losses and payment fluctuations.
- Merchant raised GST/composition scheme, filing and barcode costs without a direct interviewer prompt; details are incomplete and need a separate focused study.

### Follow-up with the same merchant (26 November 2026)
- Approx. 3-minute solution follow-up after describing the proposed product.
- Merchant said willingness to pay depends on whether the app works reliably, has support and provides backup.
- Merchant gave no concrete price commitment.
- Merchant independently raised payment-provider experience, cash becoming less common and payment deductions/MDR; exact deductions and tax implications were not verified.
- Since the solution was described before asking about willingness to pay, this is solution-led feedback, not unbiased problem discovery.

### Feature-phone shop observations
- Two shops selling cigarettes and daily-use items were observed/discussed.
- One owner used a keypad/button phone and maintained a notebook.
- Merchants may receive QR payment notifications by SMS on a keypad phone without running a smartphone app.
- This shows a possible digitally connected feature-phone workflow; it does not prove the owner wants IVR or that SMS can be programmatically accessed from every keypad phone.

## 2. Valid implications

- Physical notebook workflows remain important for at least the interviewed merchant.
- Credit tracking and follow-up can be operationally burdensome when customer counts reach the merchant's described scale.
- Reliability, backup and support are part of the value proposition, not only convenience.
- A voice-driven workflow may help with hands-busy/busy-counter interactions, but must be validated under real noise and language conditions.
- Feature-phone users may participate in QR-payment ecosystems; an IVR channel is worth testing, but must not be assumed as a preferred behaviour.
- Payment evidence needs context. A QR notification is not sufficient by itself to identify what purchase it belongs to.
- Operational insights around spoilage, price changes and stock should be validated against real store data.

## 3. Claims that remain hypotheses

Do not present these as validated facts yet:
- A specific percentage of Indian kirana sales is on credit.
- Missed entries cause a specific monthly loss.
- Typing takes a particular number of seconds per transaction.
- Daily reconciliation takes a fixed number of minutes.
- IVR is preferred over notebooks or a lightweight smartphone workflow.
- Retailers will pay a stated subscription price.
- Weather-driven recommendations reliably improve sales or reduce spoilage.
- DukaAnIQ can recover a stated amount of credit or reduce losses by a given percentage.

Market-size and industry claims need independent, credible and current sources before use in a pitch deck.

## 4. Research questions to answer next

### Workflow and frequency
1. Walk me through the last credit sale you recorded.
2. What happens when you forget an entry?
3. How do you determine today's total sales?
4. How do you close the cash drawer at the end of the day?
5. What causes the most frequent mismatch?

### Credit and collections
6. How are partial payments allocated when a customer has several pending purchases?
7. How do customers promise to pay?
8. What is the current follow-up method and how often does it work?
9. What proof do you keep after cash/UPI payment?

### UPI and evidence
10. What exactly appears in your SMS or payment app notification?
11. How do you connect a UPI notification to a customer and their purchase?
12. How do you detect duplicate or delayed notifications?
13. How do you verify that money reached the bank?

### Devices and language
14. Which phone does the owner use? Which phones do staff use?
15. Would the owner answer an automated call during shop hours?
16. What information is safe to read aloud on a shared phone?
17. Which languages and dialects are used at the counter?
18. How much noise is typical during a voice entry?

### Trust and willingness to adopt/pay
19. What would make you stop trusting this tool?
20. What backup and support would you expect?
21. Who in the shop should be allowed to create or correct entries?
22. What do you currently pay for bookkeeping or payment tools?
23. What would need to be true for you to pay monthly?

## 5. Validation methods

- Contextual observation of opening, counter-time and closing workflows.
- Think-aloud usability testing with clickable/functional tasks.
- Wizard-of-Oz voice tests: record permission, transcript, correction and confirmation outcomes before choosing a paid speech provider.
- Command corpus with varied names, amounts, Hindi/English/code-switching and realistic shop noise.
- Diary study for collection promises and close discrepancies.
- Feature-phone concierge test: manually call/observe the IVR flow before implementing live telephony.
- CSV statement import test using anonymised or synthetic records.
- Pricing interviews only after users experience a reliable workflow; separate stated interest from actual commitment.

## 6. Evidence capture template

For every interview/test, record:
- Participant role and shop type (avoid unnecessary personally identifying information).
- Device and language context.
- Observed task and environment.
- Exact user quote where useful and consented.
- What happened, not what the interviewer believes it means.
- Frequency and consequence as reported by participant.
- Current workaround.
- Product implication.
- Confidence and open questions.
- Consent for any audio/photo capture.

## 7. Early validation gates

Before committing to full build:
- At least 5–8 additional retailer interviews across different shop sizes and device types.
- At least 3 contextual workflow observations including daily close.
- Test the voice transaction flow with a realistic command corpus across Hindi, English and code-switching.
- Test the feature-phone flow with at least 3 real feature-phone users.
- Validate if payment recovery and reconciliation are urgent enough to be used weekly.
- Validate what reliability/backups mean in merchant terms.
- Do not set pricing based on one positive response.
