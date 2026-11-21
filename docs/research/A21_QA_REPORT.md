# A21 Editorial and Technical QA Report

Date: **2026-11-21**

Verdict: **READY FOR OWNER REVIEW WITH KNOWN LIMITATIONS**

## Repository truth

- Base: `origin/main` at `a3e382042194dc3631ee23b07d0dff09bd2f713b`.
- A20 is published at `/blog/will-your-staff-use-new-salon-software`.
- A21 had no existing design, evidence pack, draft, MDX candidate or illustration before this worktree.
- A21 / D18 is the next unpublished canonical decision after A20 / D17.
- A22 / D19 remains the next canonical decision.
- The Editorial Roadmap is stale: it records A19 and A20 as PLANNED even though both have published MDX and production commits. This task does not rewrite the roadmap.
- The Fresha Applied SEO Research article remains published and unchanged.
- Muse Article 2, the privacy/audit worktree, A23 draft and `quality` remain untouched.

## Ownership and cannibalization review

### A18

A18 tests whether a vendor claim has adequate evidence. A21 uses definitions and artifacts but owns a different decision: whether a buyer-controlled known dataset reconciles across operational and financial states.

### A20

A20 observes whether representative users can complete realistic work. A21 begins after that task succeeds and checks whether the resulting records are correct.

### A26

A26 owns configured go-live acceptance across roles, clients, exceptions, permissions and money. A21 is narrower and earlier: a pre-contract consistency test in a candidate environment.

### A29

A29 samples real events after go-live to detect drift over time. A21 uses synthetic events once, before commitment, to prove that the candidate's state/report model can be understood and reconciled.

Conclusion: the article adds a distinct pre-contract method and does not substantially duplicate the published pages.

## Claim audit

- No real salon, interview, vendor trial or discrepancy is asserted.
- The opening now states directly that the first-person investigation is constructed and not a hands-on account test or real salon result.
- Every numerical example is identified as constructed or synthetic.
- Fresha and Square are used only as scoped examples from current official documentation.
- No vendor is ranked or accused of incorrect reporting.
- No VisaxaCRM capability or superiority claim appears.
- Government control and recordkeeping sources are explicitly bounded; they do not certify the method as an accounting audit.
- The article distinguishes documented vendor behavior from local proof.

## Arithmetic audit

Automated arithmetic check passed:

- `$120 - $10 = $110`
- `$110 - $30 = $80`
- `$80 + $18 = $98`
- `$30 + $98 = $128`
- `$110 × 40% = $44`
- `$90 - $50 = $40`
- `$60 - $20 = $40`

The text does not double-count the deposit as new checkout cash. Commission is conditional on a hypothetical salon policy and is not presented as a universal rule.

## Internal links

- A20: contextual predecessor near the opening.
- A18: evidence method where expected results are frozen.
- A19: economic consequence near the decision rule.
- A22: plain-text next question only; no dead link.

## Metadata and indexing boundary

- Slug: `can-you-trust-salon-software-reports`
- Canonical URL when published: `https://www.visaxa.app/blog/can-you-trust-salon-software-reports`
- SEO title and description are present.
- Existing template will generate canonical and Article JSON-LD after publication.
- `draft: true` excludes the candidate from route generation, blog/research indexes, sitemap, feed and IndexNow.
- Existing indexing test remains at 31 published indexable URLs and passes. It should be changed only in the publication task.
- Candidate date `2026-11-21` must be reconfirmed or changed to the actual publication date when publication is authorized.

## Illustration QA

Asset: `public/blog/can-you-trust-salon-software-reports/every-total-needs-a-trail.svg`

- Contains `<title>` and `<desc>`.
- MDX supplies meaningful alt text and caption.
- Five-second message: a plausible total must be reconstructed from known records.
- The unsupported `$258` dashboard total and conflicting `One date` wording were removed; the dashboard now presents only an unexplained clean-looking summary.
- Desktop composition uses physical dashboard, worksheet and pencil-note papers.
- Mobile composition reduces detail and gives each record two lines rather than shrinking text into a cramped column.
- Visually checked in the actual article at 1440 px, 768 px and 375 px.
- No horizontal overflow at any checked width.
- No text crossed a paper boundary or overlapped another text block after the mobile correction.

## Final editorial corrections

- The KeyTakeaway now states that PASS requires all material facts to be traceable, recomputable and explained.
- Material NOT TESTABLE dependencies remain explicit conditions and cannot be counted as PASS in the MDX, Article Design or Evidence Pack.
- First-person execution language was changed to a planned/conditional test where it could imply actual vendor-environment use.

## Technical QA

- MDX compile: PASS.
- Synthetic arithmetic: PASS.
- ESLint: PASS with two pre-existing unrelated warnings (`Mermaid.tsx` hook dependency; MDX `<img>` optimization).
- TypeScript: PASS.
- Node tests: 17/17 PASS.
- Production build: PASS with `draft: true`; A21 correctly absent from generated public routes.
- Responsive browser check: PASS at 1440, 768 and 375 px.
- Draft-only local browser check temporarily used `draft: false`; the final file was restored to `draft: true`.

## Known limitations

1. No candidate product environment was available, so the method—not a vendor result—is ready.
2. Official Fresha pages show no update date and require refresh on publication day.
3. Commission, tax and settlement rules remain salon-, contract- and jurisdiction-specific.
4. Trial environments may omit processor settlement, production permissions, integrations and complete correction history.
5. This is not accounting, payroll, tax, legal or audit advice.

## Publication gate

Owner approval is still required. On authorization, recheck volatile vendor documentation, set the truthful publication date, change `draft` to `false`, update the published-URL indexing test, rerun the full validation suite, commit only the A21 package, push and verify production.
