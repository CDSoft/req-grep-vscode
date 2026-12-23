const TAG_RE = /\[[^:\[\]]+(:[^\[\]]+\])/gd;

export function findTagInLine(line: string, character: number): string | undefined {
  for (const match of line.matchAll(TAG_RE)) {
    const [start, end] = match.indices![0];
    if (character >= start && character < end) {
      return match[1];
    }
  }
  return undefined;
}

export function globalSearchQuery(tags: string[]): string {
  return '\\[' + tags.join('|') + ':[^\\[\\]]+\\]';
}
