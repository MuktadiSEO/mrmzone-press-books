export const SITE = {
  name: 'MRM ZONE Press',
  url: 'https://books.mrmzone.com',
  tagline: 'Large print puzzle books that are easy on the eyes',
  description:
    'Large print puzzle books for adults and seniors from MRM ZONE Press. Word search, number search, sudoku, futoshiki and calcudoku, plus free printable puzzles.',
  gumroad: 'https://muktadi.gumroad.com',
  // Amazon Associates: keep affiliateLive false until amazonTag is filled in.
  affiliateLive: true,
  amazonTag: 'mrmzonebooks-20',
};

export function amazonLink(url: string): string {
  if (!url) return '';
  if (!SITE.affiliateLive || !SITE.amazonTag) return url;
  return url + (url.includes('?') ? '&' : '?') + 'tag=' + SITE.amazonTag;
}
