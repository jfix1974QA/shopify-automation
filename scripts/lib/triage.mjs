/**
 * One place that decides what a test result means for the build. Used by the CI gate (ci-summary.mjs),
 * the issue filer, the QA reports and the build history, so they always agree.
 *
 *   passed / flaky / skipped  as Playwright reported them
 *   blocked                   Shopify bot protection stopped the test before it checked anything (environment)
 *   ai-unavailable            the Claude API could not be used (no credit, bad key, rate limit, outage), so the
 *                             AI check never ran (environment; says nothing about the store)
 *   known-defect              failed, and the test is linked to an open defect in qa/defects.json. Expected:
 *                             the test is doing its job. It stays visible in every report until the defect is fixed.
 *   failed                    any other failure: new and unexplained. This, and only this, fails the build.
 */
import fs from 'node:fs';

export const BOT_BLOCKED =
  /bot protection|verifying your connection|just a moment|verify you are human|connection needs to be verified|Target page, context or browser has been closed/i;

export const AI_UNAVAILABLE =
  /credit balance is too low|authentication_error|invalid x-api-key|permission_error|rate_limit_error|overloaded_error|AI features need ANTHROPIC_API_KEY/i;

const isFail = (status) => status === 'failed' || status === 'timedOut' || status === 'interrupted';

/** Map of test key ("NF-05" or "UI-AI-01@ui") to the ids of the open defects it is linked to. */
export function loadKnownDefects(file = 'qa/defects.json') {
  const known = new Map();
  if (!fs.existsSync(file)) return known;
  for (const d of JSON.parse(fs.readFileSync(file, 'utf8')).defects ?? []) {
    if (/^closed$/i.test(d.status ?? '')) continue;
    for (const key of d.foundBy ?? []) known.set(key, [...(known.get(key) ?? []), d.id]);
  }
  return known;
}

/** Open defects a test is linked to (by plain id, or id@pack). */
export function linkedDefects(test, known) {
  return [...(known.get(test.id) ?? []), ...(known.get(`${test.id}@${test.pack}`) ?? [])];
}

export function triage(test, known) {
  if (!isFail(test.status)) return test.status === 'flaky' ? 'flaky' : test.status === 'skipped' ? 'skipped' : 'passed';
  const error = test.error ?? '';
  if (BOT_BLOCKED.test(error)) return 'blocked';
  if (AI_UNAVAILABLE.test(error)) return 'ai-unavailable';
  if (test.id && linkedDefects(test, known).length) return 'known-defect';
  return 'failed';
}

/**
 * How many requirements were really checked, not just mapped to tests. A test counts when it produced a result
 * (pass or fail) and no run of it was blocked. A requirement counts when all of its tests do.
 * `verdict` returns passed, flaky, failed, known-defect, blocked, ai-unavailable or skipped for a test run.
 */
export function verifiedRequirements(requirements, tests, verdict) {
  const checked = (id, projects) => {
    const v = tests.filter((t) => t.id === id && (!projects || projects.includes(t.pack))).map(verdict);
    return v.some((x) => ['passed', 'flaky', 'failed', 'known-defect'].includes(x)) && !v.some((x) => x === 'blocked' || x === 'ai-unavailable');
  };
  return requirements.filter((r) => r.tests.every((id) => checked(id, r.projects)));
}
