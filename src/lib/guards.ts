/** Type guards for checking untrusted JSON, shared by the briefing and dossier validators. */

export type Obj = Record<string, unknown>;
export const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
export const isStr = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0;
export const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
export const oneOf = (v: unknown, set: readonly string[]): boolean => typeof v === 'string' && set.includes(v);
