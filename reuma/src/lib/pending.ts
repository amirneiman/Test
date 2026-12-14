/**
 * The pending system.
 *
 * Any value that is not yet supplied is wrapped in `pending(label)`.
 * - In draft mode (PUBLIC_DRAFT=true) the page renders the optional `draft`
 *   sample, visibly marked, and the corner badge lists the label.
 * - In a production build, any *required* pending value fails the build
 *   (see `assertNothingPending`, called from src/pages/index.astro).
 */

export const DRAFT = import.meta.env.PUBLIC_DRAFT === 'true';

const PENDING = Symbol.for('reuma.pending');

export interface Pending<T = string> {
  readonly [PENDING]: true;
  /** What is missing, for whoever fills it in. */
  readonly label: string;
  /** Sample rendered in draft mode only. Never reaches production. */
  readonly draft?: T;
  /** Required values fail the production build. Default true. */
  readonly required: boolean;
}

export type Maybe<T> = T | Pending<T>;

export function pending<T = string>(
  label: string,
  opts: { draft?: T; required?: boolean } = {},
): Pending<T> {
  return { [PENDING]: true, label, draft: opts.draft, required: opts.required ?? true };
}

export function isPending<T>(v: Maybe<T> | unknown): v is Pending<T> {
  return typeof v === 'object' && v !== null && (v as any)[PENDING] === true;
}

/**
 * Resolve a value for rendering. Returns the real value, or the draft sample
 * in draft mode. `isDraft` tells the component to apply the draft marking.
 */
export function resolve<T>(v: Maybe<T>): { value: T | undefined; isDraft: boolean } {
  if (!isPending(v)) return { value: v, isDraft: false };
  return { value: DRAFT ? v.draft : undefined, isDraft: true };
}

export interface PendingEntry {
  path: string;
  label: string;
  required: boolean;
}

/** Walk the content object and list every pending value with its path. */
export function collectPending(obj: unknown, path = 'site'): PendingEntry[] {
  if (isPending(obj)) return [{ path, label: obj.label, required: obj.required }];
  if (Array.isArray(obj)) return obj.flatMap((v, i) => collectPending(v, `${path}[${i}]`));
  if (obj && typeof obj === 'object') {
    return Object.entries(obj).flatMap(([k, v]) => collectPending(v, `${path}.${k}`));
  }
  return [];
}

/** Fails a production build while any required value is still a placeholder. */
export function assertNothingPending(obj: unknown): void {
  if (DRAFT) return;
  const missing = collectPending(obj).filter((p) => p.required);
  if (missing.length === 0) return;
  const list = missing.map((p) => `  • ${p.path} — ${p.label}`).join('\n');
  throw new Error(
    `\n\nProduction build blocked: ${missing.length} required value(s) are still placeholders.\n` +
      `Fill them in src/content/site.ts, or build a preview with PUBLIC_DRAFT=true.\n\n${list}\n`,
  );
}
