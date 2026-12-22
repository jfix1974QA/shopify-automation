/** Unit tests for the triage rules, using failures this project has really seen. Run with: npm run test:unit */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { explain, loadKnownDefects, triage } from './triage.mjs';

const known = loadKnownDefects();
const run = (id, errors, extra = {}) => ({ id, pack: 'ui', status: 'failed', errors, error: errors.join('\n\n'), ...extra });
const badge = (path, bg = '#45c0b6') =>
  `• ${path}: [serious] color-contrast -> #NoMediaStandardBadge | <span class="badge badge--bottom-left">Sale</span> | Element has insufficient color contrast of 2.21 (foreground color: #ffffff, background color: ${bg}, font size: 9.0pt)`;
const a11y = (...lines) => [['Error: /: serious or critical accessibility violations', ...lines, '', 'expect(received).toBe(expected)'].join('\n')];
const ai = (...lines) => [['Error: AI check failed: "The page looks like a professional online store"', 'Reasoning.', ...lines, '', 'expect(received).toBe(expected)'].join('\n')];
const COPY = "• [test-or-sample-copy] The hero reads 'James QA Test Store'";

test('a failure fully explained by an open defect is known', () => {
  assert.equal(triage(run('NF-05', a11y(badge('/'), badge('/collections/all'))), known), 'known-defect');
  assert.equal(triage(run('UI-AI-01', ai(COPY)), known), 'known-defect');
  assert.equal(triage(run('UI-AI-04', ['Error: product copy problems\n• [empty] gift-card: Description is empty.\n\nexpect(received)']), known), 'known-defect');
  assert.equal(triage(run('FN-29', ['Error: pressing Enter in the quantity box sent the shopper to checkout\n\nexpect(received).toBe(expected)']), known), 'known-defect');
  const seo = run('NF-07', ['Error: /: meta description\n\nexpect(locator)', 'Error: /collections/all: og:image\n\nexpect(locator)']);
  assert.equal(triage(seo, known), 'known-defect');
  assert.deepEqual(explain(seo, known).ids, ['DEF-004', 'DEF-005']);
});

test('a new problem is not hidden by a known defect in the same test', () => {
  const broken = run('UI-AI-01', ai(COPY, '• [broken-image] The hero banner shows a broken-image icon'));
  assert.equal(triage(broken, known), 'failed');
  assert.deepEqual(explain(broken, known).unexplained, ['[broken-image] The hero banner shows a broken-image icon']);
  // Build #59: the page was a Cloudflare 502 error, and was written off as DEF-003.
  assert.equal(triage(run('UI-AI-01', ai('• [error-page] The page is a 502 Bad Gateway error')), known), 'failed');
  assert.equal(triage(run('NF-05', a11y(badge('/'), '• /cart: [critical] button-name -> button.remove | <button> | Button has no text')), known), 'failed');
  assert.equal(triage(run('NF-05', a11y(badge('/', '#eeeeee'))), known), 'failed');
  assert.equal(triage(run('NF-07', ['Error: /: meta description\n\nexpect', 'Error: /: canonical\n\nexpect']), known), 'failed');
  assert.equal(triage(run('NF-07', ['Error: /products/x: og:image\n\nexpect']), known), 'failed');
  assert.equal(triage(run('UI-AI-04', ['Error: product copy problems\n• [spelling] ski-wax: "snowbord"']), known), 'failed');
});

test('timeouts and closed pages are failures, not blocks, even in a linked test', () => {
  const closed = run('NF-07', ['Test timeout of 60000ms exceeded.', 'Error: /: meta description\n\nexpect', 'Error: page.goto: Target page, context or browser has been closed'], { status: 'timedOut' });
  assert.equal(triage(closed, known), 'failed');
  assert.equal(triage(run('FN-29', ['Test timeout of 60000ms exceeded.'], { status: 'timedOut' }), known), 'failed');
});

test('a failure with no error text, or in an unlinked test, is new', () => {
  assert.equal(triage(run('NF-05', []), known), 'failed');
  assert.equal(triage(run('FN-01', ['Error: price is wrong']), known), 'failed');
});

test('environment problems are not failures', () => {
  assert.equal(triage(run('FN-01', ['Error: Blocked by Shopify bot protection on /cart']), known), 'blocked');
  assert.equal(triage(run('UI-AI-01', ['BadRequestError: 400 Your credit balance is too low']), known), 'ai-unavailable');
});

test('the results of passing, flaky and skipped tests are unchanged', () => {
  for (const status of ['passed', 'flaky', 'skipped']) assert.equal(triage({ id: 'NF-05', pack: 'ui', status }, known), status);
});

test('every open defect says which problems it explains, for every test it is linked to', () => {
  for (const d of JSON.parse(fs.readFileSync('qa/defects.json', 'utf8')).defects.filter((x) => x.status !== 'Closed'))
    for (const key of d.foundBy) assert.ok(d.explains?.[key]?.length, `${d.id} needs "explains" patterns for ${key}`);
});
