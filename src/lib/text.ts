// Fallback excerpt for the one post with no `summary` frontmatter field.
export function excerpt(markdown: string, wordCount = 50): string {
  const plain = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<\/?[^>]+>/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const words = plain.split(' ');
  return words.slice(0, wordCount).join(' ') + (words.length > wordCount ? '…' : '');
}
