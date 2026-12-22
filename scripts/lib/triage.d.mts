export type TestLike = { id: string; pack: string; status: string; error?: string };
export type Verdict = 'passed' | 'flaky' | 'skipped' | 'blocked' | 'ai-unavailable' | 'known-defect' | 'failed';
export const BOT_BLOCKED: RegExp;
export const AI_UNAVAILABLE: RegExp;
export function loadKnownDefects(file?: string): Map<string, string[]>;
export function linkedDefects(test: TestLike, known: Map<string, string[]>): string[];
export function triage(test: TestLike, known: Map<string, string[]>): Verdict;
export function verifiedRequirements<R extends { tests: string[]; projects?: string[] }, T extends { id: string; pack: string }>(
  requirements: R[],
  tests: T[],
  verdict: (test: T) => string,
): R[];
