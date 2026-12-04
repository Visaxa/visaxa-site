# A22 Evidence Pack — Failure-Case Demonstration

Canonical Article: **A22**
Canonical Decision: **D19**
Prepared/accessed: **2026-12-03**
Status: **Candidate evidence; no vendor pass/fail conclusion**

## Evidence boundary

A22 needs evidence for a decision method: how an owner can ask a candidate system to demonstrate containment, correction, outage behavior and recovery. Public documentation can establish intended behavior and documented limits. It cannot establish defect rates, production reliability, the result in a salon’s account or a vendor’s overall quality.

## Source register

### SRC-01 — NIST SP 800-34 Rev. 1

- **Source:** Contingency Planning Guide for Federal Information Systems
- **Publisher:** U.S. National Institute of Standards and Technology
- **URL:** https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
- **Published/updated:** May 2010; updated November 11, 2010; planning note March 17, 2023
- **Accessed:** 2026-12-03
- **Evidence IDs:** E14
- **Supports:** Recovery plans should be tested; tests should validate recovery procedures and restoration of normal operations; results and corrective actions should be documented.
- **Confidence:** High for the source; medium for translation to a salon purchasing method.
- **Limitations:** Federal information-system contingency guidance, not a salon-software standard or proof of vendor capability.

### SRC-02 — NIST SP 800-92

- **Source:** Guide to Computer Security Log Management
- **Publisher:** NIST
- **URL:** https://csrc.nist.gov/pubs/sp/800/92/final
- **Published:** September 2006
- **Accessed:** 2026-12-03
- **Evidence IDs:** E10
- **Supports:** Logs can support investigation of operational problems; logging requirements should be defined; logging processes should be tested and validated.
- **Confidence:** High for the source; medium for non-security operational correction history.
- **Limitations:** Primarily cybersecurity log management. It does not require a salon vendor to expose a particular audit UI or retention period.

### SRC-03 — GAO 2025 Green Book

- **Source:** Standards for Internal Control in the Federal Government
- **Publisher:** U.S. Government Accountability Office
- **URL:** https://www.gao.gov/greenbook
- **Published:** May 2025; effective fiscal year 2026
- **Accessed:** 2026-12-03
- **Evidence IDs:** E10,E14
- **Supports:** Internal controls support effective operations and reliable reporting; controls should address identified risks and reliable information.
- **Confidence:** High for internal-control principles.
- **Limitations:** Federal control framework, not a product requirement or a substitute for account testing.

### SRC-04 — Square offline payments

- **Source:** Process offline payments
- **Publisher:** Square Support Center, United States
- **URL:** https://squareup.com/help/us/en/article/7777-process-card-payments-with-offline-mode
- **Publication/update date:** Not displayed in the inspected page
- **Accessed:** 2026-12-03
- **Evidence IDs:** E05,E14
- **Supports:** Offline payments can remain pending; documented actions can permanently lose pending payments; pending payments have upload windows; refunds are unavailable while processing and become available after upload.
- **Confidence:** High for documented current US behavior.
- **Limitations:** Device, app, mode, region and future documentation may change. No account test was performed. The article must not generalize this behavior to other vendors.

### SRC-05 — Fresha no-show reversal

- **Source:** Mark appointments as no-show in Fresha
- **Publisher:** Fresha Help Center
- **URL:** https://www.fresha.com/help-center/knowledge-base/calendar/30-mark-appointments-as-no-shows
- **Publication/update date:** Not displayed in the inspected page
- **Accessed:** 2026-12-03
- **Evidence IDs:** E05,E14
- **Supports:** A no-show changes calendar/profile state; the status can be undone; upfront-payment cases present a refund-or-keep-deposit choice.
- **Confidence:** High for documented behavior.
- **Limitations:** Does not establish audit-history coverage, report treatment or behavior in a specific account.

### SRC-06 — Fresha fee correction boundary

- **Source:** Charge no-show and cancellation fees
- **Publisher:** Fresha Help Center
- **URL:** https://www.fresha.com/help-center/knowledge-base/payments/617-charge-no-show-and-cancellation-fees
- **Publication/update date:** Not displayed in the inspected page
- **Accessed:** 2026-12-03
- **Evidence IDs:** E05,E14
- **Supports:** Appointment status, fee, deposit/refund and client notification can be related but distinct consequences; the page states a charged no-show fee cannot be reversed through the described route.
- **Confidence:** High for the documented route.
- **Limitations:** “Cannot be reversed” must not be restated as “no remedy exists.” Support or other payment/refund routes were not tested.

### SRC-07 — Mindbody staff availability

- **Source:** How to manage staff appointment availability and unavailability
- **Publisher:** Mindbody Support
- **URL:** https://support.mindbodyonline.com/s/article/201428436-Managing-staff-appointment-availability?language=en_US
- **Publication/update date:** Not reliably exposed in the inspected page
- **Accessed:** 2026-12-03
- **Evidence IDs:** E05,E14
- **Supports:** Documentation distinguishes available, unavailable and busy; the described app prevents saving over an existing busy appointment while allowing an unavailable period to be overridden for one appointment.
- **Confidence:** Medium-high; search and page access exposed limited metadata.
- **Limitations:** Does not prove behavior under true simultaneous requests, every Mindbody product, data-sharing configuration or API path.

### SRC-08 — Vagaro restoration scope

- **Source:** Restore Deleted Information and Files
- **Publisher:** Vagaro Support
- **URL:** https://support.vagaro.com/hc/en-us/articles/35900291870747-Restore-Deleted-Information-and-Files
- **Updated:** January 12, 2026
- **Accessed:** 2026-12-03
- **Evidence IDs:** E05,E14
- **Supports:** Restoration scope can differ by record type and may require support or a fee; settings changes use a separate changelog route.
- **Confidence:** High for documented categories.
- **Limitations:** No restoration was performed. Documentation does not establish recovery time, completeness, downstream reconciliation or historical versions.

### SRC-09 — Mindbody public status history

- **Source:** Mindbody Status and incident history
- **Publisher:** Mindbody
- **URLs:** https://status.mindbodyonline.com/ and https://status.mindbodyonline.com/history
- **Publication/update date:** Continuously updated
- **Accessed:** 2026-12-03
- **Evidence IDs:** E13
- **Supports:** An official status history can identify affected components, incident phases, workarounds and recovery updates.
- **Confidence:** High for published status records.
- **Limitations:** Absence of a recorded incident does not prove absence of problems; history does not prove an individual salon’s impact or complete root cause.

## Claim map

| Claim category | Support | Status | Publication wording |
| --- | --- | --- | --- |
| Recovery plans should be tested rather than merely described | SRC-01 | SUPPORTED as general principle | Translate cautiously to a bounded vendor demonstration |
| Correction evidence should preserve enough sequence to investigate the final state | SRC-02,SRC-03 | PARTIALLY SUPPORTED | Use as a decision principle, not a universal product requirement |
| Offline payment can have a material pending state and time-limited recovery conditions | SRC-04 | SUPPORTED for documented Square US behavior | Name the vendor and scope; do not generalize |
| Undoing an appointment status may require separate payment/deposit decisions | SRC-05,SRC-06 | SUPPORTED for documented Fresha routes | Use as an example of state separation, not a defect claim |
| Availability and collision rules need direct testing | SRC-07 | PARTIALLY SUPPORTED | Documentation shows intended handling, not simultaneous-request proof |
| Restore options can vary by record type and fee/support route | SRC-08 | SUPPORTED for documented Vagaro behavior | Do not claim completeness or measured recovery time |
| Status history can inform failure questions | SRC-09 | SUPPORTED | Do not convert history into reliability ranking |
| Any named vendor passes A22 | None | NOT SUPPORTED | Do not publish |
| A failure-case test predicts production failure frequency | None | NOT SUPPORTED | Explicitly reject |
| VisaxaCRM passes the scenarios | None | NOT SUPPORTED | Do not claim |

## Scenario evidence requirements

For a real candidate, collect:

1. plan, region, device, role and permission context;
2. written starting state and expected invariant;
3. timestamps and screenshots before, during and after the trigger;
4. appointment, client, payment, notification and report records;
5. audit/change history available to the owner;
6. vendor incident/status material where relevant;
7. recovery instructions, support commitment and time limit;
8. unresolved dependencies and actions that could worsen the failure.

## Outstanding uncertainties

- No vendor trial or production account was used.
- No concurrent booking test was run.
- No network or processor outage was simulated.
- No real audit export, status incident packet or support transcript was inspected.
- No evidence establishes equivalent behavior across plans, regions, devices or integrations.
- Recovery time and recovery point objectives were not verified for any vendor.
- Public help content may change before publication and must be refreshed on the authorized publication date.

## Publication safety verdict

The evidence supports an owner-facing testing method and bounded documented examples. It does not support vendor rankings, reliability scores, failure rates, pass/fail verdicts or VisaxaCRM claims.

## Final public-source selection

The final public article cites only the sources that materially support its published claims:

- SRC-01 and SRC-02 for the limited general principles of planned recovery testing and useful event records;
- SRC-04 for current Square US pending offline-payment behavior, prohibited device actions, upload limits and refund timing;
- SRC-05 and SRC-06 for the distinction between undoing a Fresha no-show status and resolving related deposit or fee consequences.

SRC-03 (GAO), SRC-07 (Mindbody), SRC-08 (Vagaro) and SRC-09 (Mindbody status history) remain part of the underlying research record but are not cited in the final public draft because they do not materially support a claim that survived the editorial revision. The Mindbody help page also did not expose usable content during the final December 3 browser recheck, so the public article makes no current Mindbody product-behavior claim.

Final verification on 2026-12-03:

- Square, both Fresha pages and both NIST publication records were accessible and their cited claims were rechecked.
- No fresh vendor-account test was performed.
- All time-sensitive vendor documentation must be checked again on the authorized publication date.
