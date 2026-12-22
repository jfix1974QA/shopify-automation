export type TestLike = { id: string; pack: string; status: string; error?: string; errors?: string[] };
export type Verdict = 'passed' | 'flaky' | 'skipped' | 'blocked' | 'ai-unavailable' | 'known-defect' | 'failed';
export type KnownDefects = Map<string, { id: string; patterns: RegExp[] }[]>;
export const BOT_BLOCKED: RegExp;
export const AI_UNAVAILABLE: RegExp;
export function knownDefectsFrom(defects: { id: string; status?: string; foundBy?: string[]; explains?: Record<string, string[]> }[]): KnownDefects;
export function loadKnownDefects(file?: string): KnownDefects;
export function linkedDefects(test: TestLike, known: KnownDefects): string[];
export function problemsOf(test: TestLike): string[];
export function explain(test: TestLike, known: KnownDefects): { ids: string[]; problems: string[]; unexplained: string[] };
export function triage(test: TestLike, known: KnownDefects): Verdict;
export function verifiedRequirements<R extends { tests: string[]; projects?: string[] }, T extends { id: string; pack: string }>(
  requirements: R[],
  tests: T[],
  verdict: (test: T) => string,
): R[];
