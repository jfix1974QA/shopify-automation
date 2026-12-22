/**
 * One place that decides what a test result means for the build. Used by the CI gate (ci-summary.mjs),
 * the issue filer, the QA reports and the build history, so they always agree.
 *
 *   passed / flaky / skipped  as Playwright reported them
 *   blocked                   Shopify bot protection stopped the test before it checked anything (environment)
 *   ai-unavailable            the Claude API could not be used (no credit, bad key, rate limit, outage), so the
 *                             AI check never ran (environment; says nothing about the store)
 *   known-defect              failed, and EVERY problem it reported is explained by an open defect. Expected:
 *                             the test is doing its job. It stays visible in every report until the defect is fixed.
 *   failed                    any other failure: new and unexplained. This, and only this, fails the build.
 *
 * Being linked to a defect is not enough. Each open defect lists, per test, patterns for the problems it accounts
 * for ("explains" in qa/defects.json). If the same test reports anything else, the failure is new.
 */
import fs from 'node:fs';

// Only text that a bot-protection page (or our own guard) produces. Generic browser errors such as a closed page
// or a timeout are not listed: they can have other causes, and must not be written off as an environment problem.
export const BOT_BLOCKED =
  /bot protection|verifying your connection|just a moment|verify you are human|connection needs to be verified/i;

export const AI_UNAVAILABLE =
  /credit balance is too low|authentication_error|invalid x-api-key|permission_error|rate_limit_error|overloaded_error|AI features need ANTHROPIC_API_KEY/i;

const isFail = (status) => status === 'failed' || status === 'timedOut' || status === 'interrupted';

/** Map of test key ("NF-05" or "UI-AI-01@ui") to the open defects it is linked to, with the problems each explains. */
export function knownDefectsFrom(defects) {
  const known = new Map();
  for (const d of defects) {
    if (/^closed$/i.test(d.status ?? '')) continue;
    for (const key of d.foundBy ?? []) {
      const patterns = (d.explains?.[key] ?? []).map((p) => new RegExp(p, 'i'));
      known.set(key, [...(known.get(key) ?? []), { id: d.id, patterns }]);
    }
  }
  return known;
}

export function loadKnownDefects(file = 'qa/defects.json') {
  return fs.existsSync(file) ? knownDefectsFrom(JSON.parse(fs.readFileSync(file, 'utf8')).defects ?? []) : new Map();
}

const linksOf = (test, known) => [...(known.get(test.id) ?? []), ...(known.get(`${test.id}@${test.pack}`) ?? [])];

/** Ids of the open defects a test is linked to (by plain id, or id@pack). */
export const linkedDefects = (test, known) => linksOf(test, known).map((d) => d.id);

/**
 * The separate problems a failed test reported. A test that can find several problems in one assertion lists them
 * as "• ..." lines in its message; otherwise each Playwright error is one problem, named by its first line.
 */
export function problemsOf(test) {
  const errors = test.errors ?? (test.error ?? '').split(/\n\n(?=Error: )/);
  return errors.filter((e) => e.trim()).flatMap((e) => {
    const bullets = [...e.matchAll(/^• (.+)$/gm)].map((m) => m[1].trim());
    return bullets.length ? bullets : [e.trim().split('\n')[0].replace(/^Error: /, '')];
  });
}

/** Which linked defects account for the test's problems, and which problems nobody has explained yet. */
export function explain(test, known) {
  const links = linksOf(test, known);
  const ids = new Set();
  const unexplained = [];
  const problems = problemsOf(test);
  for (const p of problems) {
    const by = links.filter((d) => d.patterns.some((re) => re.test(p)));
    if (by.length) by.forEach((d) => ids.add(d.id));
    else unexplained.push(p);
  }
  return { ids: [...ids].sort(), problems, unexplained };
}

export function triage(test, known) {
  if (!isFail(test.status)) return test.status === 'flaky' ? 'flaky' : test.status === 'skipped' ? 'skipped' : 'passed';
  const error = test.error ?? '';
  if (BOT_BLOCKED.test(error)) return 'blocked';
  if (AI_UNAVAILABLE.test(error)) return 'ai-unavailable';
  const { problems, unexplained } = explain(test, known);
  return problems.length && !unexplained.length ? 'known-defect' : 'failed';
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
