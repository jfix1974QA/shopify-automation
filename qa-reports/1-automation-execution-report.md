# 1. Automation Execution Report

[Index](README.md) · [1. Execution report](1-automation-execution-report.md) · [2. Test scripts & scenarios](2-test-scripts-and-scenarios.md) · [3. Defect & QA summary](3-defect-and-qa-summary.md)

**Store:** https://james-qa-shop.myshopify.com · **Run:** 2026-12-22 06:48 UTC · **Environment:** [CI run](https://github.com/jfix1974QA/shopify-automation/actions/runs/50993757048) · Playwright 1.65.0 · Node v22.23.5 · Linux 7.0.0-1020-azure

## Summary

| Test cases | Executions | Passed | Failed | Blocked | Flaky | Skipped | Verified | Pass rate (of verified) | Requirements fully verified | Time |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 78 | 90 | 73 | 3 | 7 | 0 | 7 | **76 of 90** | **96.1%** | 16/23 | 1m 52s |

![status-overview](charts/status-overview.svg)

Pass rate is calculated over verified tests: skipped and blocked tests are excluded. UI tests run twice, on desktop Chrome and on an iPhone 14 (WebKit), so executions exceed test cases.

> **7 executions are Blocked, not failed.** Shopify's bot protection stopped them before they could check anything (or the test was corrected after the run and is awaiting re-test). They say nothing about store quality and are not raised as defects. See "Blocked tests" below.


## Results by test pack

![results-by-pack](charts/results-by-pack.svg)

| Pack | Tests | Passed | Failed | Blocked | Flaky | Skipped | Pass rate | Time |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| UI (desktop) | 12 | 7 | 0 | 4 | 0 | 1 | 100% | 24.0s |
| UI (mobile) | 12 | 7 | 0 | 3 | 0 | 2 | 100% | 24.2s |
| Functional | 29 | 24 | 1 | 0 | 0 | 4 | 96% | 1m 21s |
| Non-functional | 15 | 13 | 2 | 0 | 0 | 0 | 86.7% | 1m 38s |
| API | 17 | 17 | 0 | 0 | 0 | 0 | 100% | 40.6s |
| Regression | 5 | 5 | 0 | 0 | 0 | 0 | 100% | 36.2s |
| **Total** | **90** | **73** | **3** | **7** | **0** | **7** | **96.1%** | **5m 5s** |

![duration-by-pack](charts/duration-by-pack.svg)

## Results by priority

![results-by-priority](charts/results-by-priority.svg)

| Priority | Passed | Failed | Blocked | Flaky | Skipped |
|---|---:|---:|---:|---:|---:|
| P1 (high) | 24 | 0 | 0 | 0 | 0 |
| P2 (medium) | 34 | 2 | 6 | 0 | 5 |
| P3 (low) | 15 | 1 | 1 | 0 | 2 |

## Test coverage

**23 of 23** store requirements have automated tests; **16** were fully verified in this run (every mapped test produced a result) and **17** pass completely.
Coverage includes **37** edge/negative test cases, **4** Claude-powered checks and **16** regression-tagged tests.

![coverage-by-requirement](charts/coverage-by-requirement.svg)

![coverage-heatmap](charts/coverage-heatmap.svg)

| ID | Area | Requirement | Test cases | Executions | Passed | Failed | Blocked | Skipped | Status |
|---|---|---|---|---:|---:|---:|---:|---:|---|
| R01 | Storefront | Home page renders correctly | UI-01, UI-05, UI-AI-01, REG-03 | 7 | 5 | 0 | 2 | 0 | ⚠️ Partly verified |
| R02 | Storefront | Navigation and menus | UI-01, UI-07, REG-01 | 5 | 4 | 0 | 0 | 1 | ✅ Passing |
| R03 | Product | Product page content | UI-02, FN-01, UI-AI-02, REG-04, NF-08 | 7 | 5 | 0 | 2 | 0 | ⚠️ Partly verified |
| R04 | Product | Product variants | FN-05, FN-27 | 2 | 2 | 0 | 0 | 0 | ✅ Passing |
| R05 | Cart | Add to cart | FN-02, FN-03, FN-18, FN-21, REG-01, REG-02, UI-08 | 8 | 6 | 0 | 0 | 2 | ✅ Passing |
| R06 | Cart | Quantity validation | FN-15, FN-16, FN-17, API-10, API-12, API-13 | 6 | 3 | 0 | 0 | 3 | ✅ Passing |
| R07 | Product | Inventory and sold-out handling | FN-04, API-09, FN-17 | 3 | 2 | 0 | 0 | 1 | ✅ Passing |
| R08 | Cart | Cart management | FN-06, FN-07, FN-08, FN-29, FN-19, FN-20, UI-04, UI-AI-03, REG-05 | 11 | 8 | 1 | 2 | 0 | ❌ Failing |
| R09 | Cart | Pricing and discounts | FN-01, FN-19, FN-22, FN-23, API-05 | 5 | 5 | 0 | 0 | 0 | ✅ Passing |
| R10 | Checkout | Checkout hand-off | FN-09, REG-01 | 2 | 2 | 0 | 0 | 0 | ✅ Passing |
| R11 | Discovery | Search | FN-10, FN-11, FN-24, FN-25, FN-26, API-04, REG-02 | 7 | 7 | 0 | 0 | 0 | ✅ Passing |
| R12 | Discovery | Collections and sorting | UI-03, FN-12, FN-13, FN-28 | 5 | 5 | 0 | 0 | 0 | ✅ Passing |
| R13 | Storefront | Contact form | FN-14 | 1 | 1 | 0 | 0 | 0 | ✅ Passing |
| R14 | Storefront | Responsive and mobile layout | UI-06, UI-07 | 2 | 2 | 0 | 0 | 0 | ✅ Passing |
| R15 | Quality | Accessibility (WCAG 2.1 AA) | NF-05, NF-06, UI-08 | 4 | 2 | 1 | 0 | 1 | ❌ Failing |
| R16 | Quality | Performance | NF-01, NF-02, NF-03, NF-14 | 4 | 4 | 0 | 0 | 0 | ✅ Passing |
| R17 | Quality | Reliability and error handling | NF-04, NF-12, NF-15, API-03, API-14 | 5 | 5 | 0 | 0 | 0 | ✅ Passing |
| R18 | Quality | Security | NF-09, NF-10, NF-11, NF-13, FN-24 | 5 | 5 | 0 | 0 | 0 | ✅ Passing |
| R19 | Quality | SEO | NF-07, NF-08 | 2 | 1 | 1 | 0 | 0 | ❌ Failing |
| R20 | API | Products API | API-01, API-02, API-03, API-04 | 4 | 4 | 0 | 0 | 0 | ✅ Passing |
| R21 | API | Cart API | API-05, API-06, API-07, API-08, API-11, API-15, API-16, API-17 | 8 | 8 | 0 | 0 | 0 | ✅ Passing |
| R22 | Quality | Content quality | UI-AI-04 | 2 | 0 | 0 | 1 | 1 | 🚧 Blocked |
| R23 | Quality | Visual regression | REG-03, REG-04, REG-05 | 3 | 3 | 0 | 0 | 0 | ✅ Passing |

## Slowest tests

![slowest-tests](charts/slowest-tests.svg)

## Failed tests

| Test | Pack | Priority | Failure |
|---|---|---|---|
| FN-29 pressing Enter in the quantity box keeps the shopper on the cart page | functional | P2 | Error: pressing Enter in the quantity box sent the shopper to checkout |
| NF-05 no critical or serious WCAG 2.1 AA violations on key pages | non-functional | P2 | Error: / |
| NF-07 key pages have title, meta description, canonical and social image | non-functional | P3 | Error: /: meta description |

See [3. Defect & QA summary](3-defect-and-qa-summary.md) for triage and defects raised.

## Blocked tests

These did not produce a result about the store and must be re-run once Shopify recognises the test traffic (crawler access signature, see the README).

| Test | Pack | Reason |
|---|---|---|
| UI-AI-01 home page looks like a working, professional store | ui | AI check not run: the Claude API was unavailable (credit balance is too low). Environment issue, not a store defect; check ANTHROPIC_API_KEY and account credit, then re-run. |
| UI-AI-02 product page shows everything a shopper needs | ui | AI check not run: the Claude API was unavailable (credit balance is too low). Environment issue, not a store defect; check ANTHROPIC_API_KEY and account credit, then re-run. |
| UI-AI-03 cart page clearly shows the item and how to check out | ui | AI check not run: the Claude API was unavailable (credit balance is too low). Environment issue, not a store defect; check ANTHROPIC_API_KEY and account credit, then re-run. |
| UI-AI-04 product descriptions have no typos or placeholder text | ui | AI check not run: the Claude API was unavailable (credit balance is too low). Environment issue, not a store defect; check ANTHROPIC_API_KEY and account credit, then re-run. |
| UI-AI-01 home page looks like a working, professional store | ui-mobile | AI check not run: the Claude API was unavailable (credit balance is too low). Environment issue, not a store defect; check ANTHROPIC_API_KEY and account credit, then re-run. |
| UI-AI-02 product page shows everything a shopper needs | ui-mobile | AI check not run: the Claude API was unavailable (credit balance is too low). Environment issue, not a store defect; check ANTHROPIC_API_KEY and account credit, then re-run. |
| UI-AI-03 cart page clearly shows the item and how to check out | ui-mobile | AI check not run: the Claude API was unavailable (credit balance is too low). Environment issue, not a store defect; check ANTHROPIC_API_KEY and account credit, then re-run. |

## How this was run

```bash
npx playwright test          # all packs
npm run qa-reports           # build these reports
```

Full interactive report with a trace for every test: `npx playwright show-report reports/html`.
