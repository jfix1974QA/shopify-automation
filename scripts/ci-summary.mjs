/**
 * CI helper.
 *   node scripts/ci-summary.mjs summary   append a results table to the GitHub job summary
 *   node scripts/ci-summary.mjs check     the build gate (see below)
 *
 * The gate fails the build only on a failure nobody has explained yet:
 *   - failures fully explained by an open defect in qa/defects.json are expected (the test is catching a known bug);
 *     if the same test reports any other problem as well, that is a new failure
 *   - tests stopped by Shopify bot protection, or AI checks the Claude API could not run, are warnings
 *   - a linked test that now passes is a warning: the defect may be fixed, so re-test and close it
 *   - every selected pack must have produced results (catches a pack that crashed before running anything)
 */
import fs from 'node:fs';
import { explain, linkedDefects, loadKnownDefects, triage } from './lib/triage.mjs';

const s = JSON.parse(fs.readFileSync('reports/summary.json', 'utf8'));
const known = loadKnownDefects();
const by = (verdict) => s.tests.filter((x) => triage(x, known) === verdict);
const passed = [...by('passed'), ...by('flaky')];
const failed = by('failed'), knownDefect = by('known-defect'), blocked = by('blocked'), aiDown = by('ai-unavailable'), skipped = by('skipped');
const line = (x) => `${x.pack} ${x.id} ${x.title}`;
/** What is new about a failure, one line per problem that no open defect explains. */
const news = (x) => explain(x, known).unexplained.map((p) => p.slice(0, 300));

if (process.argv[2] === 'summary') {
  const count = (list, p) => list.filter((x) => x.pack === p).length;
  const lines = [
    '## Storefront test results',
    '',
    `**${passed.length} passed, ${knownDefect.length} known defects, ${failed.length} new failures, ` +
      `${blocked.length} blocked by bot protection, ${aiDown.length} AI checks not run, ${skipped.length} skipped** of ${s.tests.length}`,
    '',
    `Verified (produced a result): **${passed.length + knownDefect.length + failed.length} of ${s.tests.length}** test runs.`,
    '',
    '| Pack | Passed | Known defects | New failures | Blocked | AI not run | Skipped |',
    '|---|---:|---:|---:|---:|---:|---:|',
    ...Object.keys(s.packs).map((p) =>
      `| ${p} | ${count(passed, p)} | ${count(knownDefect, p)} | ${count(failed, p)} | ${count(blocked, p)} | ${count(aiDown, p)} | ${count(skipped, p)} |`),
  ];
  if (failed.length) lines.push('', '### New failures (fail the build)', ...failed.flatMap((x) => [`- **${x.pack}** ${x.id} ${x.title}`, ...news(x).map((p) => `  - \`${p.replace(/`/g, "'")}\``)]));
  if (knownDefect.length)
    lines.push('', '### Known defects (expected failures)', ...knownDefect.map((x) => `- **${x.pack}** ${x.id} ${x.title}: ${explain(x, known).ids.join(', ')}`));
  lines.push('', 'QA reports are committed to `qa-reports/`. Screenshots and traces: the **test-report** artifact.', '');
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join('\n'));
  else console.log(lines.join('\n'));
} else if (process.argv[2] === 'check') {
  let ok = true;

  // Every pack selected for this run must have reported results.
  const PROJECTS = { ui: ['ui', 'ui-mobile'], functional: ['functional'], 'non-functional': ['non-functional'], api: ['api'], regression: ['regression'] };
  const selected = (process.env.PACKS ?? '').split(',').map((p) => p.trim()).filter(Boolean);
  const missing = selected.flatMap((p) => PROJECTS[p] ?? [p]).filter((p) => !s.tests.some((x) => x.pack === p));
  if (missing.length) {
    console.error(`No results from: ${missing.join(', ')}. The pack crashed or was not run; see its job log.`);
    ok = false;
  }

  if (blocked.length) console.log(`::warning::${blocked.length} test(s) were blocked by Shopify bot protection and not verified`);
  if (aiDown.length)
    console.log(`::warning::${aiDown.length} AI check(s) did not run because the Claude API was unavailable (check ANTHROPIC_API_KEY and account credit)`);
  if (knownDefect.length) {
    const ids = [...new Set(knownDefect.flatMap((x) => explain(x, known).ids))].sort();
    console.log(`${knownDefect.length} expected failure(s) from open defects ${ids.join(', ')}:\n${knownDefect.map((x) => `  ${line(x)}`).join('\n')}`);
  }
  for (const x of passed.filter((x) => linkedDefects(x, known).length))
    console.log(`::warning::${x.id} (${x.pack}) passed but is linked to open ${linkedDefects(x, known).join(', ')}. Re-test; if fixed, close the defect in qa/defects.json.`);

  if (failed.length) {
    console.error(`${failed.length} new failure(s), not explained by a known defect:\n${failed.map((x) => [`  ${line(x)}`, ...news(x).map((p) => `    new: ${p}`)].join('\n')).join('\n')}`);
    ok = false;
  }
  if (!ok) process.exit(1);
  console.log('No new failures.');
} else {
  console.error('usage: node scripts/ci-summary.mjs summary|check');
  process.exit(2);
}
