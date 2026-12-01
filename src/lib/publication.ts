/** Scan the complete source, including frontmatter and comments. */
export function hasPendingContent(source: string): boolean {
  return /TODO/i.test(source);
}
