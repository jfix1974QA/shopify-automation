/**
 * Raises GitHub issues from a test run, to QA standards:
 *
 *  1. Confirmed defects (qa/defects.json) -> one "bug" issue each, with severity, steps to reproduce,
 *     expected vs actual, evidence, impact, root cause, recommendation and closure criteria.
 *  2. New failures that an open defect does not fully explain -> one "needs-triage" issue each, so a person
 *     confirms whether it is a product defect, a test problem or an environment problem before it is a bug.
 *  3. Tests blocked by the environment (Shopify bot protection, Claude API unavailable) are never filed.
 *
 * Skips anything that already has an open issue with the same title, so reruns do not duplicate.
 * Runs in CI with the `gh` CLI and GH_TOKEN (issues: write).
 *
 *   node scripts/file-github-issues.mjs [reports/summary.json] [qa/defects.json]
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const summaryFile = process.argv[2] ?? 'reports/summary.json';
const defectsFile = process.argv[3] ?? 'qa/defects.json';
const gh = (...args) => execFileSync('gh', args, { encoding: 'utf8' }).trim();
const repo = process.env.GITHUB_REPOSITORY ?? '';
const runUrl = process.env.GITHUB_RUN_ID ? `${process.env.GITHUB_SERVER_URL}/${repo}/actions/runs/${process.env.GITHUB_RUN_ID}` : '';
// Link to the default branch: CI commits the refreshed qa-reports there before filing issues.
const ref = process.env.REPORTS_REF ?? 'main';
const blob = (p) => (repo ? `${process.env.GITHUB_SERVER_URL}/${repo}/blob/${ref}/${p}` : p);
const raw = (p) => (repo ? `https://raw.githubusercontent.com/${repo}/${ref}/${p}` : p);

import { explain, knownDefectsFrom, triage as verdictOf } from './lib/triage.mjs';

const defects = fs.existsSync(defectsFile) ? JSON.parse(fs.readFileSync(defectsFile, 'utf8')).defects ?? [] : [];
const summary = fs.existsSync(summaryFile) ? JSON.parse(fs.readFileSync(summaryFile, 'utf8')) : { tests: [] };

for (const [name, color] of [
  ['bug', 'd73a4a'], ['automated-test', '5319e7'], ['needs-triage', 'fbca04'],
  ['severity: Critical', 'b60205'], ['severity: High', 'd93f0b'], ['severity: Medium', 'fbca04'], ['severity: Low', 'c2e0c6'],
]) {
  try { gh('label', 'create', name, '--color', color); } catch {}
}
const openTitles = new Set(JSON.parse(gh('issue', 'list', '--state', 'open', '--limit', '500', '--json', 'title')).map((i) => i.title));

function file(title, body, labels) {
  if (openTitles.has(title)) return console.log(`Already open: ${title}`), false;
  const args = ['issue', 'create', '--title', title, '--body', body.slice(0, 60000)];
  for (const l of labels) args.push('--label', l);
  console.log(`Filed: ${gh(...args)}`);
  openTitles.add(title);
  return true;
}

// 1. Confirmed defects
let created = 0;
for (const d of defects) {
  if (d.status === 'Closed') continue;
  const evidence = (d.evidence ?? [])
    .map((e) => (e.file ? `**${e.caption}**\n\n![${e.caption}](${raw(`qa-reports/evidence/${e.file.split('/').pop()}`)})` : e.text ? `**${e.caption}**\n\n\`\`\`\n${e.text}\n\`\`\`` : e.fromTest ? `- ${e.caption} (screenshot in the QA report)` : `- ${e.caption}`))
    .join('\n\n');
  const body = `| Field | Value |
|---|---|
| Defect ID | ${d.id} |
| Severity | **${d.severity}** |
| Priority | ${d.priority} |
| Type | ${d.type} |
| Area | ${d.area} |
| Found by | ${d.foundBy.map((t) => `\`${t}\``).join(', ')} |
| Environment | ${d.environment} |
${d.preconditions ? `\n**Preconditions:** ${d.preconditions}\n` : ''}
### Steps to reproduce
${d.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}

### Expected result
${d.expected}

### Actual result
${d.actual}

### Evidence
${evidence}

### Impact
${d.impact}

### Root cause analysis
${d.rootCause}

### Recommendation
${d.recommendation}

### Acceptance criteria for closure
${d.acceptanceCriteria.map((a) => `- [ ] ${a}`).join('\n')}
${d.references?.length ? `\n### References\n${d.references.map((r) => `- ${r}`).join('\n')}\n` : ''}
---
Full defect report: [3. Defect and QA summary](${blob('qa-reports/3-defect-and-qa-summary.md')}#${d.id.toLowerCase()})${runUrl ? ` · Latest run: ${runUrl}` : ''}`;
  if (file(`${d.id}: ${d.title}`, body, ['bug', 'automated-test', `severity: ${d.severity}`])) created++;
}

// 2. New failures (not fully explained by an open defect) -> needs triage
const known = knownDefectsFrom(defects);
let triage = 0, blocked = 0;
for (const r of summary.tests) {
  const verdict = verdictOf(r, known);
  if (verdict === 'blocked' || verdict === 'ai-unavailable') blocked++;
  if (verdict !== 'failed') continue;
  const { ids, unexplained } = explain(r, known);
  const body = `A test reported a problem that no open defect explains. **Triage within one working day:** confirm it is a product defect (then add it to \`qa/defects.json\` with full details), fix the test, or record it as an environment issue.

| Field | Value |
|---|---|
| Test case | ${r.id} ${r.title} |
| Pack | ${r.pack} |
| Priority | ${r.priority} |
| Script | \`${r.file}\` |

**What the test checks:** ${r.description || r.title}

**New problems:**
${unexplained.map((p) => `- \`${p.slice(0, 400).replace(/`/g, "'")}\``).join('\n')}
${ids.length ? `\nThe same run also showed the known ${ids.join(', ')}.\n` : ''}
**Full failure:**
\`\`\`
${(r.error ?? '').slice(0, 3000)}
\`\`\`

${runUrl ? `Screenshots, trace and video: the **test-report** artifact of ${runUrl}` : ''}`;
  if (file(`[Needs triage] ${r.id}: ${r.title} (${r.pack})`, body, ['needs-triage', 'automated-test'])) triage++;
}

console.log(`Done: ${created} defect issue(s) and ${triage} triage issue(s) filed; ${blocked} environment-blocked failure(s) not filed.`);
