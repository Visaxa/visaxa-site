# A21 Article Design — Prove the Report Before You Trust the Dashboard

Status: **PUBLICATION CANDIDATE FOR OWNER REVIEW**

## Canonical ownership

- Article ID: **A21**
- Decision ID: **D18 — Can reports and states be proven correct?**
- Concepts: **C09 operational source of truth; C18 metric contract and reconciliation; C20 appointment/payment state separation**
- Evidence: **E10 audit/access/system logs; E11 raw operational records; E12 accounting/processor/ledger records; E14 acceptance and failure-case tests**
- Predecessor: **A20 / D17** — representative users can attempt the required work.
- Successor: **A22 / D19** — the candidate must demonstrate what happens when the workflow fails or is corrected.
- Entry condition: the salon has a credible candidate and can obtain a sandbox, trial, guided working session, or sample account containing a small known dataset.
- Exit condition: the owner has defined the expected facts before entry, traced each synthetic event through appointment, sale, payment, balance, report and correction surfaces, reconciled the arithmetic, and classified every difference as explained, unresolved, or not testable. A material NOT TESTABLE dependency remains an explicit contract or acceptance condition and prevents an unconditional PASS.

## Exact question owned

> How can a salon owner verify before signing that a candidate system's appointment states, payments, balances, commissions and reports represent the same known business events correctly?

## Questions owned elsewhere

- A18: What evidence should make a vendor claim trustworthy?
- A20: Can representative staff and clients complete the required tasks?
- A22: How does the system behave under failure, concurrency, outage and recovery?
- A26: Is the configured production operation ready for go-live acceptance?
- A29: Does operational truth remain stable after months of real use?

A21 uses synthetic events to test pre-contract consistency. It does not certify accounting, accept an implementation, measure long-term drift, or prove that a named vendor is defective.

## Reader state

- Initial assumption: “The dashboard total looks plausible, so the reporting must be right.”
- Emotional trigger: the owner fears underpaying staff, misreading revenue, losing track of deposits, or discovering an unexplained balance after signing.
- Incorrect model: a polished total proves the records underneath it.
- What the reader fears losing: confidence in daily closeout, client balances, staff compensation and management decisions.
- Leaving decision: proceed, request a bounded retest or contract condition, or reject a candidate whose material records cannot be traced and reconciled.

## Core thesis

### One sentence

A dashboard becomes trustworthy only when a salon owner can predict a small known set of business events, trace each event through its underlying records, and reconcile every displayed total to those records under declared definitions and timing.

### Supporting claims

1. Appointment completion, sale creation, payment settlement, deposit redemption and refund status are different facts; equal-looking labels are not evidence that they share one state.
2. A small synthetic dataset with predeclared expected results is more diagnostic than a plausible dashboard filled with unknown demonstration data.
3. Summary totals must be traceable down to individual rows and back to source events, while correction history must preserve enough evidence to explain what changed.

### Important limitation

This method checks internal consistency in a bounded candidate environment. It is not an accounting audit, does not establish production reliability and cannot test unavailable integrations, settlement timing, permissions or correction history.

### Must not imply

- that every vendor uses the same report definitions;
- that sales, payments, deposits, tips and commissions should have identical totals;
- that a mismatch proves a software defect;
- that one passing sample predicts all future reporting;
- that VisaxaCRM has passed the method.

## Investigation sequence

| Section | Initial model | Discovery | Better model | Evidence |
| --- | --- | --- | --- | --- |
| The dashboard looked convincing | Plausible total equals correct report | Unknown demo data cannot be independently recomputed | Start with facts the owner already knows | GAO; IRS; editorial method |
| One visit became several facts | Completed visit equals paid visit | Appointment, sale, payment and liability states answer different questions | Name the expected state for each record | Fresha official documentation |
| Build a tiny closed dataset | More records make a better test | Unknown history creates ambiguity | Use a few synthetic events and no unexplained opening balances | E14 constructed test |
| Write expected arithmetic first | Check the screen after entry | Expectations can move to fit the result | Freeze the expected worksheet before operating the candidate | GAO verification/reconciliation principle |
| Trace rows before totals | Dashboard total is the evidence | Summary values can conceal omissions or different scopes | Trace source event → detail row → summary and back | NIST audit-trail principle; IRS source-document traceability |
| Different may be correct | Unequal values prove error | Timing, definitions and states can legitimately differ | Compare like with like using a metric contract | Fresha report definitions |
| Corrections need a trail | Correct final number is sufficient | A deleted/replaced record may hide how the result was reached | Inspect correction, actor, time and downstream adjustment | NIST audit-trail principle; vendor-specific limits |
| Decide before signing | Any polished output is acceptable | Untraceable material facts remain purchase risk | Proceed / retest / condition / reject by consequence | Editorial synthesis |

## Synthetic verification dataset

The article uses three deliberately small scenarios. They are constructed examples, not observed product results.

### Scenario A — deposit, discount and tip

- Service list price: **$120**
- Deposit collected earlier: **$30**
- Checkout discount: **$10**
- Net service sale before tax: **$110**
- Deposit applied at checkout: **$30**
- Remaining service amount collected at checkout: **$80**
- Tip collected at checkout: **$18**
- New checkout payment: **$98**
- Total value tendered across deposit and checkout: **$128**

Expected records are not expected to display one universal total. The appointment should show its intended completion state; the sale should explain $120 less $10; the liability record should explain the $30 deposit redemption; the checkout payment should explain $80 plus $18; the tip should remain distinguishable from service revenue.

### Scenario B — completed but part-paid

- Net service sale: **$90**
- Payment collected: **$50**
- Remaining client balance: **$40**

The intended lesson is that service completion and payment settlement can differ. The exact labels and available behavior must be verified in the candidate.

### Scenario C — later partial refund

- Original settled sale: **$60**
- Later refund: **$20**
- Net retained amount after refund: **$40**

The owner checks the original transaction, refund record, report date basis, client-facing status and any compensation consequence without assuming one report owns all five questions.

### Commission check

The salon supplies its own policy before the test. The constructed example uses **40% of eligible net service sales after discounts, excluding tips and deposits**. Under that policy, Scenario A creates **$44** of commission (`$110 × 40%`). This is arithmetic under a stated hypothetical policy, not a recommended compensation rule and not evidence about a vendor.

## Practical method

1. Freeze opening conditions: zero or explicitly stated balances, date/time zone, location, staff member, tax treatment and report refresh state.
2. Write the expected fact table before entering anything.
3. Enter each event once with synthetic client and payment data.
4. Inspect the individual appointment, sale, payment, liability, refund and commission-eligible rows.
5. Define each report's grain, date basis, included states, exclusions, filters and refresh timing.
6. Recompute expected summaries from the detail rows.
7. Correct one event and inspect the preserved history and downstream adjustment.
8. Classify the result: PASS, EXPLAINED DIFFERENCE, UNRESOLVED DIFFERENCE or NOT TESTABLE.

## Decision rule

- **Proceed / PASS:** every material expected fact is traceable; arithmetic ties under declared definitions; differences are explained; corrections remain inspectable. No material dependency remains NOT TESTABLE.
- **Retest:** a bounded configuration, report filter, refresh delay or documented misunderstanding plausibly explains the result.
- **Contract condition:** a material dependency cannot be reproduced before purchase and must remain explicit; this is not a PASS.
- **Reject:** a required material state cannot be represented, traced or reconciled, or an unexplained difference remains after a fair retest.

## Internal links

1. Link A20 near the opening: usable workflows do not prove correct records.
2. Link A18 where the owner asks for report definitions and evidence rather than accepting a claim.
3. Link A19 where the article explains that an unverified reporting dependency is part of economic risk.
4. Do not link to unpublished A22. End with its decision question in plain text.

## AI usefulness

The concise answer must expose:

- the exact problem: dashboard plausibility is not record-level proof;
- the rule: predict, enter, trace, define, reconcile and correct a small known dataset;
- the state distinction: appointment, sale, payment, liability, refund and commission are separate;
- the result labels: pass, explained, unresolved, not testable;
- the boundary: consistency test, not accounting audit or production acceptance;
- the next question: how the candidate behaves when something fails.

## Illustration

One editorial SVG: a physical closeout worksheet sits beneath a glossy-looking dashboard slip. Three transaction artifacts—deposit/service/tip, part-paid visit and refund—visibly reconstruct the total. A red pencil note asks “Can every number find its row?” The five-second message is: **the total is credible only when the owner can trace it to known records.**

## Recommended metadata

- Public title: **Can You Trust the Numbers in Salon Software? Test Them Before You Sign.**
- Slug: `can-you-trust-salon-software-reports`
- SEO title: **How to Test Salon Software Reports Before You Sign**
- SEO description: **Use a small known dataset to verify appointment states, deposits, payments, balances, refunds, commissions, and salon software reports before committing.**

## Publication boundary

The MDX remains `draft: true`. The candidate date is 2026-11-21 for review and must be reconfirmed on the authorized publication day. No roadmap, SOT or graph status is changed by this design.
