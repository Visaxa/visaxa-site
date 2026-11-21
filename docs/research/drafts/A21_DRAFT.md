# A21 Draft — Can You Trust the Numbers in Salon Software?

Status: **COMPLETE FIRST DRAFT / OWNER REVIEW**

Canonical ownership: **A21 / D18**

Production-equivalent source: `src/content/blog/can-you-trust-salon-software-reports.mdx`

## Editorial note

The production MDX is the complete article draft and the source of truth for prose review. It is intentionally retained as `draft: true`. This companion draft records the investigation structure, arithmetic and evidence boundary without creating a second independently editable copy of the same article.

## Complete investigation sequence

1. **The dashboard looked convincing.** The narrator initially trusts precise totals, then discovers that unknown demonstration data cannot be independently recomputed.
2. **The total was the end of the story, not the evidence.** The narrator reverses the test: known business events first, reports second.
3. **One completed visit turned into several different facts.** Appointment, sale, payment, deposit, balance, tip, commission and refund states are separated.
4. **Three transactions are calculated outside the software.** A deposit/discount/tip visit, a part-paid visit and a later refund create a closed synthetic dataset.
5. **Expected answers are frozen before entry.** The candidate cannot redefine success after displaying a result.
6. **Individual rows come before summaries.** The owner traces from source event to detail to report and back.
7. **Different totals may all be correct.** The narrator builds a metric contract covering grain, state, time, filters, exclusions and refresh.
8. **The part-paid visit tests state separation.** Completed service is not silently converted into settled payment.
9. **The refund tests time and correction.** Original payment, later refund and downstream effects remain reconstructable.
10. **A corrected total still needs history.** Final correctness without a traceable correction path remains weak evidence.
11. **Four result labels govern the decision.** PASS, EXPLAINED DIFFERENCE, UNRESOLVED DIFFERENCE and NOT TESTABLE.
12. **The method stops before accounting audit or production acceptance.** A21 ends at the A22 failure-case question without linking to an unpublished page.

## Exact synthetic arithmetic used in the complete MDX

### Deposit, discount and tip

- $120 list service price
- minus $10 discount
- equals $110 net service sale
- $30 deposit collected earlier and applied
- $80 remaining service amount collected at checkout
- $18 tip collected at checkout
- $98 new checkout payment
- $128 total tender across both moments, equal to $110 service value plus $18 tip

### Part-paid visit

- $90 net service sale
- $50 collected
- $40 still due

### Later refund

- $60 original settled sale
- $20 later refund
- $40 net retained

### Hypothetical commission rule

- 40% of eligible net service sales after discounts
- excludes deposits and tips
- Scenario A expected commission: $110 × 40% = $44

The full first-person prose, citations, ResearchQuestion, internal links, metadata and source limitations are in the production-format MDX named above. This avoids two prose copies drifting before owner approval.
