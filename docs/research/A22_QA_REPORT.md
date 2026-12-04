# A22 / D19 QA Report

Prepared: **2026-12-03**
Branch: **research/a22-production-candidate**
Base: **origin/main at d5242325b080ea6a8b06e843a83f8589d01f152e**
Candidate state: **publication authorized; final pre-release QA passed**

## Canonical and editorial checks

- Canonical ownership remains A22 / D19: test whether a system can contain a failure, correct its consequences, reconcile the affected records, and leave an understandable history before commitment.
- A21 remains the upstream test of normal operational and financial agreement. A23 remains the downstream decision about exit and later recovery.
- The article retains three connected constructed scenarios: a booking collision, an incorrect no-show, and an interrupted payment.
- The narrative now begins with the reasonable assumption that a clean demonstration proves the workflow, then replaces that model with a bounded failure-and-recovery test.
- First-person passages describe a hypothetical owner investigation. The article explicitly says the scenarios are constructed and are not results from a salon, vendor account, or hands-on product test.
- Technical and consultant-facing language was reduced. The reusable method is expressed as six owner-readable questions and four outcomes: PASS, CONDITIONAL, UNRESOLVED, and NOT TESTABLE.
- A material untestable dependency cannot silently become a pass.
- No named vendor receives a reliability score or pass/fail verdict. No VisaxaCRM recovery capability is claimed.
- No new Decision, Article, Concept, or Evidence IDs were created.

## Evidence audit

The final public article cites only evidence that materially supports its examples:

- Square's official US offline-payment guidance supports the bounded pending-payment example, upload restrictions, loss warnings, and the documented transition from pending to completed or declined.
- Fresha's official help pages support undoing a no-show and the documented distinction between the appointment-status correction and a separately charged no-show fee.
- NIST SP 800-34 Rev. 1 supports defining and testing recovery procedures and documenting results and corrective actions.
- NIST SP 800-92 supports the narrow proposition that retained event records can help reconstruct a sequence when an organization has defined what it records and retains.

All four source families were inspected on **2026-12-03**. The Square and Fresha pages used by the article were rechecked again immediately before release. Some vendor help pages do not expose reliable publication or update dates.

GAO, Mindbody, Vagaro, and vendor-status material remain in the Evidence Pack as underlying research history but are not used as public factual support in the final article. A fresh Mindbody page check did not yield usable content, so the public candidate makes no Mindbody product claim.

The evidence does not establish failure rates, universal behavior, or observed results in a real salon. No concurrent-booking test, network-outage simulation, processor failure, audit export, restoration request, incident packet, or support transcript was performed.

## Illustration acceptance

- The approved photorealistic desk-and-paper composition was preserved.
- Printed labels remain limited to `APPOINTMENT`, `RECOVERY RECORD`, `CORRECTION`, and `PAYMENT`.
- Owner observations and questions are rendered as blue handwritten notes rather than digitally typeset body copy.
- Each text layer was rendered in the local coordinate system of its paper using a deterministic homography, clipped to the paper surface, and occluded by foreground papers where appropriate.
- Ink was blended with paper texture and lighting rather than placed as a flat overlay.
- No lettering crosses a paper boundary or unrelated object at original resolution or at 375 px article width.
- The appointment note uses the American spelling `Color · Olivia`.
- The circular green stamp reads `PASS IF EXPLAINABLE`; its lettering follows the paper perspective and remains secondary to the handwritten recovery questions.
- The final article asset is a 1536 × 1024 WebP, **276,788 bytes**, reduced from the 2,566,514-byte working PNG by approximately 89%.
- Alt text and caption explicitly describe a fictional recovery record; they do not imply observed salon evidence.

## Automated checks

| Check | Result | Notes |
| --- | --- | --- |
| MDX compilation | PASS | Published candidate compiled successfully. |
| TypeScript (`npx tsc --noEmit`) | PASS | No errors. |
| ESLint (`npm run lint`) | PASS WITH EXISTING WARNINGS | Zero errors; two pre-existing warnings outside A22 remain in `Mermaid.tsx` and `mdx-components.tsx`. |
| Complete test suite (`npm test`) | PASS | 19/19 tests. |
| Production build | PASS | 43 static pages generated with A22 enabled. |
| `git diff --check` | PASS | No whitespace errors. |
| Indexing test | PASS | Published indexable URL expectation updated from 32 to 33; no duplicate URLs. |

## Browser and metadata checks

The authorized published candidate was inspected in the isolated local production build before release.

| Width | HTTP during temporary QA | Horizontal overflow | Console errors/warnings | Illustration |
| --- | --- | --- | --- | --- |
| 375 px | 200 | None | None | Fully visible and readable; paper text remains contained. |
| 768 px | 200 | None | None | Fully visible. |
| 1024 px | 200 | None | None | Fully visible. |
| 1440 px | 200 | None | None | Fully visible and correctly sized in the article column. |

Verified in rendered HTML during temporary QA:

- expected H1, SEO title, and description;
- canonical `https://www.visaxa.app/blog/can-salon-software-recover-from-errors`;
- Article JSON-LD;
- meaningful image alt text and caption;
- contextual A21 link and downstream A23 link;
- no link to an unpublished A-series article;
- no horizontal overflow, clipped paper text, or broken responsive layout.

## Remaining limitations

1. No vendor environment or real salon incident was tested. The article offers a verification method, not product test results.
2. Vendor documentation can vary by plan, region, role, device, integration, processor, and contract.
3. Some official help pages do not provide reliable publication or update dates.
4. The Editorial Roadmap contains stale predecessor statuses. It was deliberately left unchanged because governance cleanup is outside A22 scope.

## Readiness verdict

**READY FOR CONTROLLED PUBLICATION**

The editorial package, evidence boundaries, photographic illustration, production-format MDX, publication-day source refresh, and pre-release QA are complete. Production verification remains required after deployment.
