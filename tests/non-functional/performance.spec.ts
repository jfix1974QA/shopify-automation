import { test, expect } from '../../src/fixtures';
import { findAvailableProduct } from '../../src/utils/storefront';

/**
 * Non-functional pack: performance budgets.
 * Budgets are deliberately generous for a dev store; tighten them in BUDGET once you have a baseline.
 *
 * Each page is loaded several times with an empty cache and judged on the median, so one slow load proves nothing.
 * Server response time is kept apart from the page's own speed: Shopify runs the servers, so a slow response is
 * reported as a warning (and the performance quality gate is not met), while a slow page fails the test. The other
 * timings are counted from the first byte, so one slow response is not reported again as four slow measurements.
 */
const LOADS = 3;
const TTFB_BUDGET_MS = 1500;
const BUDGET = { domContentLoadedMs: 2500, loadMs: 6500, lcpMs: 2500, pageWeightKb: 4000 };
type Metrics = Record<'ttfbMs' | keyof typeof BUDGET, number>;

const median = (values: number[]) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];

async function measure(page: import('@playwright/test').Page, path: string): Promise<Metrics> {
  const res = await page.goto(path, { waitUntil: 'load' });
  expect(res?.status(), `${path} should load normally`).toBe(200);
  return page.evaluate(async () => {
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    // A server can send a quick "103 Early Hints" reply before the page itself, and responseStart times that one.
    // finalResponseHeadersStart is when the real response began.
    const firstByte = (nav as PerformanceNavigationTiming & { finalResponseHeadersStart?: number }).finalResponseHeadersStart || nav.responseStart;
    const lcp = await new Promise<number>((resolve) => {
      let value = 0;
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) value = e.startTime;
      }).observe({ type: 'largest-contentful-paint', buffered: true });
      setTimeout(() => resolve(value), 1500);
    });
    const bytes = performance
      .getEntriesByType('resource')
      .reduce((sum, r) => sum + ((r as PerformanceResourceTiming).transferSize || 0), nav.transferSize || 0);
    return {
      ttfbMs: Math.round(firstByte - nav.requestStart),
      domContentLoadedMs: Math.round(nav.domContentLoadedEventEnd - firstByte),
      loadMs: Math.round(nav.loadEventEnd - firstByte),
      lcpMs: Math.round(Math.max(0, lcp - firstByte)),
      pageWeightKb: Math.round(bytes / 1024),
    };
  });
}

test.describe('Non-functional: performance', () => {
  const pages: [string, string, () => Promise<string>][] = [
    ['NF-01', 'home page', async () => '/'],
    ['NF-02', 'collection page', async () => '/collections/all'],
    ['NF-03', 'product page', async () => `/products/${(await findAvailableProduct()).product.handle}`],
  ];

  for (const [id, name, path] of pages) {
    test(`${id}: ${name} loads within performance budget`, {
      tag: ['@non-functional', '@performance', '@P2'],
      annotation: {
        type: 'description',
        description: `Load the page ${LOADS} times with an empty cache and take the median. After the first byte, DOMContentLoaded must be under ${BUDGET.domContentLoadedMs}ms, load under ${BUDGET.loadMs}ms and LCP under ${BUDGET.lcpMs}ms, with under ${BUDGET.pageWeightKb}KB transferred. A server response (TTFB) over ${TTFB_BUDGET_MS}ms is reported as a warning.`,
      },
    }, async ({ page }, testInfo) => {
      test.setTimeout(120_000);
      const url = await path();
      const cdp = await page.context().newCDPSession(page);
      const loads: Metrics[] = [];
      for (let i = 0; i < LOADS; i++) {
        await cdp.send('Network.clearBrowserCache');
        loads.push(await measure(page, url));
      }
      const m = Object.fromEntries((Object.keys(loads[0]) as (keyof Metrics)[]).map((k) => [k, median(loads.map((l) => l[k]))])) as Metrics;
      await testInfo.attach('metrics', { body: JSON.stringify({ budget: { ttfbMs: TTFB_BUDGET_MS, ...BUDGET }, median: m, loads }, null, 2), contentType: 'application/json' });
      testInfo.annotations.push({ type: 'metrics', description: Object.entries(m).map(([k, v]) => `${k}=${v}`).join(', ') });
      if (m.ttfbMs > TTFB_BUDGET_MS)
        testInfo.annotations.push({ type: 'warning', description: `Slow server response: median ${m.ttfbMs}ms over ${LOADS} loads (budget ${TTFB_BUDGET_MS}ms)` });
      for (const key of Object.keys(BUDGET) as (keyof typeof BUDGET)[]) {
        expect.soft(m[key], `${key} ${m[key]} exceeds budget ${BUDGET[key]}`).toBeLessThanOrEqual(BUDGET[key]);
      }
    });
  }

  test('NF-04: no JavaScript errors on key pages', {
    tag: ['@non-functional', '@P2', '@regression'],
    annotation: { type: 'description', description: 'Visit home, collection, product and cart pages. No uncaught JavaScript errors may occur.' },
  }, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(`${page.url()}: ${e.message}`));
    const { product } = await findAvailableProduct();
    for (const path of ['/', '/collections/all', `/products/${product.handle}`, '/cart']) {
      await page.goto(path, { waitUntil: 'load' });
    }
    expect(errors).toEqual([]);
  });
});
