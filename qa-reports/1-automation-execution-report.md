# 1. Automation Execution Report

[Index](README.md)

**Store:** https://james-qa-shop.myshopify.com · **Run:** 2026-12-22 10:47 UTC · **Environment:** [CI run](https://github.com/jfix1974QA/shopify-automation/actions/runs/51037906120) · Playwright 1.65.0 · Node v22.23.5 · Linux 7.0.0-1020-azure

## Summary

| Test cases | Executions | Passed | Failed | Blocked | Flaky | Skipped | Verified | Pass rate (of verified) | Requirements fully verified | Time |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 78 | 90 | 77 | 6 | 0 | 0 | 7 | **83 of 90** | **92.8%** | 20/23 | 1m 16s |

![status-overview](charts/status-overview.svg)

Pass rate is calculated over verified tests: skipped and blocked tests are excluded. UI tests run twice, on desktop Chrome and on an iPhone 14 (WebKit), so executions exceed test cases.


## Results by test pack

![results-by-pack](charts/results-by-pack.svg)

| Pack | Tests | Passed | Failed | Blocked | Flaky | Skipped | Pass rate | Time |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| UI (desktop) | 12 | 9 | 2 | 0 | 0 | 1 | 81.8% | 35.3s |
| UI (mobile) | 12 | 9 | 1 | 0 | 0 | 2 | 90% | 36.8s |
| Functional | 29 | 24 | 1 | 0 | 0 | 4 | 96% | 57.9s |
| Non-functional | 15 | 13 | 2 | 0 | 0 | 0 | 86.7% | 1m 18s |
| API | 17 | 17 | 0 | 0 | 0 | 0 | 100% | 36.3s |
| Regression | 5 | 5 | 0 | 0 | 0 | 0 | 100% | 34.2s |
| **Total** | **90** | **77** | **6** | **0** | **0** | **7** | **92.8%** | **4m 38s** |

![duration-by-pack](charts/duration-by-pack.svg)

## Results by priority

![results-by-priority](charts/results-by-priority.svg)

| Priority | Passed | Failed | Blocked | Flaky | Skipped |
|---|---:|---:|---:|---:|---:|
| P1 (high) | 24 | 0 | 0 | 0 | 0 |
| P2 (medium) | 38 | 4 | 0 | 0 | 5 |
| P3 (low) | 15 | 2 | 0 | 0 | 2 |

## Test coverage

**23 of 23** store requirements have automated tests; **20** were fully verified in this run (every mapped test produced a result) and **18** pass completely.
Coverage includes **37** edge/negative test cases, **4** Claude-powered checks and **16** regression-tagged tests.

![coverage-by-requirement](charts/coverage-by-requirement.svg)

![coverage-heatmap](charts/coverage-heatmap.svg)

| ID | Area | Requirement | Test cases | Executions | Passed | Failed | Blocked | Skipped | Status |
|---|---|---|---|---:|---:|---:|---:|---:|---|
| R01 | Storefront | Home page renders correctly | UI-01, UI-05, UI-AI-01, REG-03 | 7 | 5 | 2 | 0 | 0 | ❌ Failing |
| R02 | Storefront | Navigation and menus | UI-01, UI-07, REG-01 | 5 | 4 | 0 | 0 | 1 | ✅ Passing |
| R03 | Product | Product page content | UI-02, FN-01, UI-AI-02, REG-04, NF-08 | 7 | 7 | 0 | 0 | 0 | ✅ Passing |
| R04 | Product | Product variants | FN-05, FN-27 | 2 | 2 | 0 | 0 | 0 | ✅ Passing |
| R05 | Cart | Add to cart | FN-02, FN-03, FN-18, FN-21, REG-01, REG-02, UI-08 | 8 | 6 | 0 | 0 | 2 | ✅ Passing |
| R06 | Cart | Quantity validation | FN-15, FN-16, FN-17, API-10, API-12, API-13 | 6 | 3 | 0 | 0 | 3 | ✅ Passing |
| R07 | Product | Inventory and sold-out handling | FN-04, API-09, FN-17 | 3 | 2 | 0 | 0 | 1 | ✅ Passing |
| R08 | Cart | Cart management | FN-06, FN-07, FN-08, FN-29, FN-19, FN-20, UI-04, UI-AI-03, REG-05 | 11 | 10 | 1 | 0 | 0 | ❌ Failing |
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
| R22 | Quality | Content quality | UI-AI-04 | 2 | 0 | 1 | 0 | 1 | ❌ Failing |
| R23 | Quality | Visual regression | REG-03, REG-04, REG-05 | 3 | 3 | 0 | 0 | 0 | ✅ Passing |

## Slowest tests

![slowest-tests](charts/slowest-tests.svg)

## Failed tests

| Test | Pack | Priority | Triage | Failure |
|---|---|---|---|---|
| FN-29 pressing Enter in the quantity box keeps the shopper on the cart page | functional | P2 | Known: DEF-007 | Error: pressing Enter in the quantity box sent the shopper to checkout |
| NF-05 no critical or serious WCAG 2.1 AA violations on key pages | non-functional | P2 | Known: DEF-001 | Error: /: serious or critical accessibility violations |
| NF-07 key pages have title, meta description, canonical and social image | non-functional | P3 | Known: DEF-002, DEF-004, DEF-005 | Error: /: meta description |
| UI-AI-01 home page looks like a working, professional store | ui | P2 | Known: DEF-003 | Error: AI check failed: "The page looks like a professional online store: a header with logo and navigation, a clear hero or featured section, no broken images, |
| UI-AI-04 product descriptions have no typos or placeholder text | ui | P3 | Known: DEF-002 | Error: product copy problems |
| UI-AI-01 home page looks like a working, professional store | ui-mobile | P2 | Known: DEF-003 | Error: AI check failed: "The page looks like a professional online store: a header with logo and navigation, a clear hero or featured section, no broken images, |

See [3. Defect & QA summary](3-defect-and-qa-summary.md) for triage and defects raised.

## Blocked tests

None.

## How this was run

```bash
npx playwright test          # all packs
npm run qa-reports           # build these reports
```

Full interactive report with a trace for every test: `npx playwright show-report reports/html`.
