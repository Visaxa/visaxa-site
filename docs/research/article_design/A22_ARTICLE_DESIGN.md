# A22 Article Design — Make Vendors Demonstrate the Failure Cases

Status: **Production candidate design**
Canonical Article ID: **A22**
Canonical Decision ID: **D19**
Prepared: **2026-12-03**
Publication status: **Unpublished**

## 1. Decision ownership

- **Canonical question:** Can the system survive exceptions and failure?
- **Owner-facing question:** Before I trust salon software, can I see what happens when two actions collide, a status is wrong, a payment is pending, or the connection fails—and can the business recover without losing the truth?
- **Canonical purpose:** Test concurrency, correction, outage and recovery.
- **Primary fear:** Client harm and revenue loss hidden behind a polished happy-path demonstration.
- **Desired outcome:** Recovery confidence bounded by observable evidence.
- **Concepts:** C10 operational capacity; C11 resource identity; C19 scheduling integrity and failure recovery; C20 appointment/payment state separation; C25 operational truth monitoring.
- **Evidence types:** E10 audit/access/system logs; E13 public status and incident history; E14 failure-case test; E16 independent owner discussion or moderated review.

### Questions owned elsewhere

- **A21 / D18:** Do the normal appointment, payment, balance and report records reconcile under a small known dataset?
- **A23 / D20:** Can the business export, roll back, offboard or leave later under documented terms?
- **A26 / D23:** Has the configured implementation passed go-live acceptance?
- **A29 / D26:** Does operational truth remain stable after go-live?

### Entry and exit

- **Entry condition:** The owner has already defined expected records and can reconcile the happy path under A21, or has a material failure concern that requires direct demonstration.
- **Exit condition:** The owner has a written failure-case record showing the starting state, trigger, expected containment, actual observable states, recovery route, residual evidence and unresolved conditions. Material `NOT TESTABLE` cases prevent an unconditional pass.
- **Next decision:** A23 / D20 — if the system or vendor cannot recover adequately, can the business leave or recover later?

## 2. Reader state

- **Emotional trigger:** The demo looked controlled, but the owner knows the front desk is not controlled. Two people act at once, the internet drops, a client is marked incorrectly, or a payment remains uncertain.
- **Current stage:** Pre-contract evidence gathering, after adoption and report-consistency tests.
- **Reasonable initial assumption:** A successful normal transaction proves the workflow is dependable.
- **Incorrect model to replace:** A corrected final screen is proof that the failure was safely resolved.
- **Better model:** A corrected screen is only the ending. The owner must still see what changed, prevent the mistake from spreading, make the affected records agree again and understand the correction.
- **Decision after reading:** Whether the candidate has demonstrated bounded recovery for the salon’s material failure cases, or whether the result remains conditional or unresolved.

## 3. Core thesis

**One-sentence thesis:** Do not ask a vendor whether the system is reliable; make the candidate demonstrate how one defined salon workflow fails, contains damage, recovers and explains the final state.

Supporting claims:

1. A happy-path pass establishes normal consistency, not behavior under simultaneous action, outage, correction or delayed processing.
2. A visible correction is incomplete evidence unless related appointment, payment, client, notification and report states are reconciled.
3. Recovery confidence comes from a repeatable scenario and inspectable record, not from a generic uptime statement or a presenter’s reassurance.

Important limitation:

- A bounded candidate demonstration cannot establish production reliability, frequency of failure, processor settlement behavior, complete incident response or future vendor performance.

The article must not imply:

- that any named vendor has failed the test;
- that public status history predicts a salon’s future outage exposure;
- that an audit trail or backup is complete merely because documentation mentions one;
- that a pre-contract environment can reproduce every production dependency.

## 4. Investigation narrative

| Section | Initial model | Discovery | Better model | Evidence |
| --- | --- | --- | --- | --- |
| Opening | A convincing normal demonstration proves the workflow is dependable | Every action occurred in the right order | Normal correctness and recovery are separate decisions | A21 boundary |
| The collision | A calendar warning is enough | Both the receptionist and online client may leave with different beliefs | Check what each person sees, which appointment remains and whether any false confirmation was sent | Constructed scenario; public documentation cannot prove simultaneous behavior |
| The wrong no-show | Changing the status back restores everything | Deposit, fee, notification, history and report may have changed separately | Follow every consequence after the visible status is corrected | Fresha no-show and fee documentation |
| The outage | A payment is either paid or failed | A supported payment can remain pending and staff actions can make recovery worse | Make uncertainty visible and establish what staff may safely do until the result is known | Square offline-payment documentation |
| The recovered screen | A green state proves recovery | The owner still needs to understand the original action and correction | Preserve an owner-readable explanation of what happened | NIST log-management principles |
| The demonstration record | Ask the vendor to “show recovery” | An improvised demo can avoid the difficult condition | Agree on six owner questions before the result is known | NIST contingency testing; E14 method |
| Decision | Any eventual correction is a pass | Delay and unexplained residue can harm clients or money | Classify contained/recovered/explained, conditional, unresolved or not testable | Editorial synthesis |
| Next question | A poor result ends the evaluation | Optionality becomes the next decision | Ask whether the business can leave or recover later | A23 |

## 5. Failure-case demonstration method

For each material scenario record:

1. **Business promise:** the invariant that must remain true, such as one professional cannot be committed to two incompatible appointments.
2. **Known starting state:** client, appointment, staff/resource, payment and report state before the trigger.
3. **Failure trigger:** simultaneous edit, wrong status, declined or pending payment, connection loss, delayed integration or interrupted correction.
4. **Allowed temporary state:** what may remain pending, for how long and who can see it.
5. **Containment:** which harmful action is blocked, warned, queued or escalated.
6. **Recovery action:** who performs it, with which permission and under what time limit.
7. **Reconciliation:** appointment, client, money, notification and report states after recovery.
8. **Residual evidence:** actor, time, original state, correction and downstream result—or an explicit statement that this is unavailable.
9. **Stop rule:** the condition under which the salon stops the scenario rather than creating further uncertainty or client harm.
10. **Classification:** `PASS`, `CONDITIONAL`, `UNRESOLVED`, or `NOT TESTABLE`.

### Decision rule

- **PASS:** The failure is bounded, the authoritative state is restored, related material states reconcile, and the owner can explain the sequence from retained evidence.
- **CONDITIONAL:** The result depends on a declared plan, device, permission, processor, integration or support commitment that still requires account-specific proof.
- **UNRESOLVED:** The final business state is contradictory, harmful, or cannot be reconstructed.
- **NOT TESTABLE:** The required environment, integration, permission, failure trigger or record is unavailable. A material not-testable case is not a pass.

## 6. AI usefulness

The page should expose a concise answer near the beginning, define “recovery” in owner-readable terms, present a reusable scenario template, and separate documented vendor behavior from the editorial decision method.

Extractable answer:

> Test salon software recovery with one defined failure case. Record the known starting state, trigger, allowed pending state, expected containment, recovery action and every related final record. Pass only when the operation is restored, material states reconcile and the correction remains explainable. A critical case the vendor cannot demonstrate remains conditional or not testable—not proven safe.

Copyable question:

> If two people change the same appointment at nearly the same time, which change wins—and what evidence remains?

## 7. Internal links

- **Upstream:** A21, after explaining that normal consistency is already established; anchor meaning: test known transactions and reports before testing failure.
- **Downstream:** A23, in the final section; anchor meaning: verify whether the business can leave or recover later.
- No link belongs inside the copyable question.
- Avoid additional links unless a factual sentence requires a source.

## 8. Metadata recommendation

- **Public title:** Can Salon Software Recover from Errors? Test the Failure Cases Before You Sign.
- **Slug:** `can-salon-software-recover-from-errors`
- **SEO title:** How to Test Salon Software Failure and Recovery
- **SEO description:** Test how salon software handles booking conflicts, wrong statuses, pending payments, outages, corrections and recovery before you sign.
- **Subtitle:** A polished workflow proves the normal path. A useful failure-case demonstration shows what remains true when actions collide, records are corrected, or the connection disappears.

## 9. Illustration concept

A photorealistic salon-owner desk with overlapping appointment, correction, payment and recovery papers. Form headings are printed; individual observations are written in blue ballpoint. Perspective-aware handwriting, physical clipping and foreground occlusion make the records feel handled rather than diagrammed. The image is explicitly fictional and communicates that a corrected status does not explain every affected record.

## 10. Failure review

- **Generic SEO risk:** turning the article into “five signs software is reliable.”
- **Technical risk:** explaining database transactions, event sourcing or distributed systems instead of the owner’s observable evidence.
- **A21 drift:** spending the article recalculating normal reports rather than challenging the workflow with failure.
- **A23 drift:** treating export, cancellation or offboarding as the primary recovery method.
- **A26 drift:** presenting full go-live acceptance rather than bounded pre-contract evidence.
- **Sales risk:** implying VisaxaCRM already passes these scenarios.
- **Vendor-criticism risk:** converting documented limitations into claims of defect or poor quality.

## 11. Drafting status

**READY FOR OWNER PUBLICATION APPROVAL WITH KNOWN LIMITATIONS.** No real vendor environment, salon incident, concurrent test, outage simulation or recovery record has been inspected. The article remains a method, not a result, and requires publication-day source verification.
