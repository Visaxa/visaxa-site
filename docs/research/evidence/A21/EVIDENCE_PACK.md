# A21 Evidence Pack — Pre-Contract Report and State Verification

Status: **COMPLETE FOR PUBLICATION CANDIDATE WITH KNOWN LIMITATIONS**

Access date: **2026-11-21**

## Evidence boundary

This pack supports a buyer-run consistency test using synthetic salon events. It does not establish that reporting errors are common, that any named vendor produces incorrect results, that a candidate passed, or that a bounded pre-contract test is an accounting audit.

No salon account, vendor sandbox, real transaction, processor settlement, staff commission record or VisaxaCRM capability was tested. All numerical scenarios are constructed.

## Canonical evidence mapping

| Evidence ID | A21 use | Boundary |
| --- | --- | --- |
| E10 | Audit/change history and the ability to reconstruct a correction | A log proves only what it records; coverage, retention and access must be verified |
| E11 | Appointment, sale, client-balance and report-detail rows | Definitions, state timing, filters and authority must be declared |
| E12 | Payment, deposit, refund, processor and ledger records | Financial records do not by themselves prove service delivery or appointment state |
| E14 | Synthetic scenario, expected result, observed result and decision | A candidate test does not establish production reliability |

## Source register

| Ref | Evidence | Source | Publisher | Publication / update | What it supports | Confidence | Limitation |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A21-S01 | E11,E12,E14 | [Standards for Internal Control in the Federal Government: 2025 Revision](https://www.gao.gov/products/gao-25-107721), full report paras. 10.15–10.18 | U.S. Government Accountability Office | Published 2025-05-15; effective FY2026; accessed 2026-11-21 | Transaction controls may include verification and reconciliation; information-processing objectives include completeness, accuracy and validity | HIGH for general control principles | Federal-government standard, not a salon procurement test or accounting opinion |
| A21-S02 | E11,E12 | [Publication 583: Starting a Business and Keeping Records](https://www.irs.gov/publications/p583) | U.S. Internal Revenue Service | Rev. 2024-12; accessed 2026-11-21 | Computerized records should support and verify entries, reconcile with books/returns and identify underlying source documents | HIGH for U.S. recordkeeping principle | Tax recordkeeping guidance; does not define software acceptance or report design |
| A21-S03 | E10 | [Audit trail — CSRC Glossary](https://csrc.nist.gov/glossary/term/audit_trail) | U.S. National Institute of Standards and Technology | Current glossary; accessed 2026-11-21 | An audit trail is a chronological record sufficient to reconstruct a sequence from inception to result | HIGH for terminology | Security context; does not prove a product exposes a complete business audit trail |
| A21-S04 | E11,E14 | [Update appointment statuses](https://www.fresha.com/help-center/knowledge-base/calendar/600-update-appointment-statuses) | Fresha Help Center | No date displayed; accessed 2026-11-21 | Current documented appointment states can be manual or automatic; a completed appointment can have a linked sale while payment remains unpaid or part-paid | HIGH for documented Fresha behavior | Product-specific and time-sensitive; no account behavior observed |
| A21-S05 | E11,E12,E14 | [Unpaid and part-paid sales](https://www.fresha.com/help-center/knowledge-base/sales/102325-unpaid-and-part-paid-sales) | Fresha Help Center | No date displayed; accessed 2026-11-21 | Current documentation distinguishes unpaid, part-paid and later-completed balances | HIGH for documented Fresha behavior | Does not establish other vendors' state models or a local result |
| A21-S06 | E11,E12 | [Finance summary report](https://www.fresha.com/help-center/knowledge-base/reports/335-finance-summary-article-1) | Fresha Help Center | No date displayed; accessed 2026-11-21 | Sales, payments, liabilities, deposits, redemptions, tips, refunds and current/earlier-period payment states use distinct sections and definitions | HIGH for current report definitions | Definitions may change; documentation is not evidence that any account reconciles |
| A21-S07 | E11,E12 | [Payments summary report](https://www.fresha.com/help-center/knowledge-base/reports/345-payments-summary-article-1) | Fresha Help Center | No date displayed; accessed 2026-11-21 | Payment date can differ from sale date; deposit/gift-card redemptions and some liability activity are excluded to avoid double counting | HIGH for scoped definitions | Product-specific exclusions; wording contains a potential ambiguity around deposit refunds and requires local inspection |
| A21-S08 | E11,E12 | [Reports & Insights glossary](https://www.fresha.com/help-center/knowledge-base/reports/270-reports-and-insights-glossary) | Fresha Help Center | No date displayed; accessed 2026-11-21 | Summary and detailed reports have different purposes; commission activity lists sales with commissions payable; documented refresh may be delayed | HIGH for documented taxonomy | Does not define a salon's commission policy or prove report correctness |
| A21-S09 | E12 | [Manage customer refunds](https://squareup.com/help/us/en/article/6116-process-refunds) | Square Support Center, United States | No date displayed; accessed 2026-11-21 | Full, partial, itemized and custom refunds can have different reporting and settlement consequences | HIGH for current US documentation | Square-specific; not evidence of a salon discrepancy or a universal refund model |
| A21-S10 | E12,E14 | [Manage unprocessed and uncompleted transactions](https://squareup.com/help/us/en/article/5391-transaction-status-report) | Square Support Center, United States | No date displayed; accessed 2026-11-21 | An uncompleted transaction can exist without a completed charge; status and later action matter | HIGH for current US documentation | Product-specific; does not prove a selected candidate supports the same report |

## Claim map

| Claim | Sources | Status | Safe publication boundary |
| --- | --- | --- | --- |
| Verification and reconciliation are distinct control activities that can test completeness, accuracy and validity | S01 | SUPPORTED | Present as a transferable control principle, not a salon accounting standard |
| Computerized summaries should remain traceable to underlying source documents | S02 | SUPPORTED | Apply as a buyer question; do not claim tax compliance from the test |
| A correction trail should help reconstruct events from start to result | S03 | SUPPORTED as a definition | Candidate access and coverage remain NOT TESTED |
| Completed appointment and fully settled payment are not necessarily the same state | S04,S05,S10 | SUPPORTED for cited examples | Use to justify testing state separation, not to generalize exact labels |
| Sales, payments, deposits, liabilities, refunds, tips and commissions can follow different report definitions | S06,S07,S08,S09 | SUPPORTED for cited examples | Require the candidate's own definitions; do not demand identical totals |
| A small synthetic dataset can prove full accounting correctness | None | NOT SUPPORTED | Explicitly reject; the test is bounded consistency evidence |
| Any unexplained difference proves a vendor defect | None | NOT SUPPORTED | Check definitions, filters, timing, data entry and configuration first |
| A21's constructed arithmetic occurred in a real system | None | NOT SUPPORTED | Mark every example as hypothetical/constructed |

## Constructed calculations

### Scenario A

```text
list service price                 $120
less checkout discount             $10
net service sale                   $110

deposit collected earlier           $30
remaining service amount            $80
tip collected at checkout           $18
new checkout payment                $98

total tender across both moments   $128
  = $110 service value + $18 tip
  = $30 prior deposit + $98 checkout payment
```

This does not prescribe how a vendor labels each field. It creates known facts that candidate records must explain without double-counting the redeemed deposit.

### Scenario B

```text
net service sale                    $90
payment received                    $50
remaining balance                   $40
```

### Scenario C

```text
original settled sale               $60
later partial refund                $20
net retained after refund           $40
```

### Hypothetical commission policy

```text
eligible net service sales         $110
commission rate                     40%
expected commission                 $44
```

The article must state that commission eligibility, refund treatment and settlement timing come from the salon's actual policy and applicable law/contract, not from this example.

## Required evidence for a real candidate verdict

1. Candidate-specific report definitions, filters, refresh timing and state meanings.
2. Synthetic input sheet and frozen expected-results worksheet.
3. Screenshots or exports of individual appointment, sale, payment, liability, refund and commission rows.
4. Recomputed summary tie-out with differences classified.
5. Correction-history evidence showing actor, time, original state and downstream result where available.
6. A list of untestable dependencies, including processor settlement, final permissions, integrations and production-only behavior.

## Verdict rule

- PASS requires all material expected facts to be traceable and reconciled under declared definitions.
- EXPLAINED DIFFERENCE may pass only when the reason and scope are documented.
- UNRESOLVED DIFFERENCE does not pass.
- A material NOT TESTABLE dependency remains an explicit contract or implementation-acceptance condition and does not count as PASS.

## Evidence limitations

- No first-party product test was conducted.
- Official vendor documentation supports only the described current behavior and cannot prove a local result.
- Fresha pages do not display publication/update dates and should be refreshed before publication and every 90 days while cited.
- The Payments summary wording around liability transactions is not a substitute for inspecting candidate detail rows.
- No universal report refresh interval, commission definition, pass threshold or sample size is supported.
- The method does not replace bookkeeping, tax, payroll, legal or audit advice.
- No VisaxaCRM claim is supported or made.

## Refresh triggers

- official report, payment, refund, deposit, commission or appointment-state documentation changes;
- a cited URL redirects, becomes region-inapplicable or removes the claimed definition;
- the candidate publication date changes materially;
- a real product test becomes available and contradicts the constructed method;
- A22, A26 or A29 ownership changes through the canonical SOT process.
