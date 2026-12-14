// Types for sci-names.mjs, so the site's own code and the tests can import it.

export interface NameIndex {
  species: Map<string, Set<string>>;
  genera: Set<string>;
  epithets: Set<string>;
  common: string[];
  pattern: RegExp;
  commonPattern: RegExp | null;
}

/** HTML for a prose value: escaped by `esc`, with *marked* names in italics. */
export declare function proseHtml(text: unknown, esc: (s: string) => string): string;
/** The same value as plain text, markup removed. */
export declare function plainProse(text: unknown): string;
export declare function nameIndex(taxa?: Array<Record<string, string>>, extra?: Array<Record<string, string>>): NameIndex;
export declare function unmarkedNames(text: unknown, index: NameIndex): Array<{ text: string; start: number }>;
export declare function markNames(text: unknown, index: NameIndex): string;
export declare const PROSE_COLUMNS: Record<string, string[]>;
