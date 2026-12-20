import type { ImageMetadata } from 'astro';

const images = import.meta.glob<{ default: ImageMetadata }>('../assets/books/*/*.jpg', { eager: true });
const img = (slug: string, name: string) => images[`../assets/books/${slug}/${name}.jpg`].default;

export interface Book {
  slug: string;
  title: string;
  subtitle: string;
  kind: string;
  hook: string;
  intro: string;
  features: string[];
  howItWorks: string;
  goodFor: string;
  specs: { label: string; value: string }[];
  gumroadUrl: string;
  amazonUrl: string; // empty until the paperback is live on Amazon
  cover: ImageMetadata;
  samples: { src: ImageMetadata; alt: string }[];
  accent: string;
}

const base = (puzzles: string, pages: string) => [
  { label: 'Puzzles', value: puzzles },
  { label: 'Pages', value: pages },
  { label: 'Page size', value: '8.5 x 11 in (also A4 in the printable edition)' },
  { label: 'Solutions', value: 'Included at the back' },
];

const raw: Omit<Book, 'cover' | 'samples'>[] = [
  {
    slug: 'large-print-number-search',
    title: 'Large Print Number Search Puzzles',
    subtitle: '100 number find puzzles for adults and seniors with big 20pt digits',
    kind: 'Number search',
    hook: 'Like a word search, but with numbers.',
    intro:
      'If you love the calm focus of a word search but want something fresh, number search is for you. There is no tricky vocabulary and no spelling. You simply hunt for the hidden numbers and cross them off the list.',
    features: [
      '100 puzzles, one per page',
      '3,600 hidden numbers to find, 36 in every puzzle',
      'True large print: bold 20pt digits in a clear, well-spaced grid',
      'Three levels: Easy, Medium and Hard',
      'Every number appears exactly once, so there are no confusing duplicates',
      'Complete solutions at the back',
    ],
    howItWorks:
      'Each page has a grid of digits and a list of numbers. Easy puzzles run across and down. Medium puzzles add diagonals. Hard puzzles use all eight directions, including backwards.',
    goodFor: 'Word search fans who want a change, and anyone who prefers numbers to words.',
    specs: base('100', '114'),
    gumroadUrl: 'https://muktadi.gumroad.com/l/wymohe',
    amazonUrl: 'https://www.amazon.com/dp/B0HV53P9P1',
    accent: '#12707a',
  },
  {
    slug: 'futoshiki-large-print',
    title: 'Futoshiki Large Print',
    subtitle: '100 greater-than logic puzzles for adults, 5x5 to 7x7, easy to hard',
    kind: 'Futoshiki',
    hook: 'Bigger or smaller? That is the whole puzzle.',
    intro:
      'Futoshiki is a classic Japanese number puzzle. Fill every row and column with different numbers and obey each greater-than and less-than sign between the squares. The rules take one minute to learn, and the logic keeps you hooked.',
    features: [
      '100 puzzles, one per page',
      'Three sizes: 34 Easy 5x5, 33 Medium 6x6 and 33 Hard 7x7',
      'Large print: big rounded squares and bold signs with room to write',
      'Exactly one solution for every puzzle, so no guessing is needed',
      'Clear rules and solving tips for complete beginners',
      'All solutions at the back',
    ],
    howItWorks:
      'Every row and column must contain each number once. The small arrows between squares tell you which neighbour is bigger. Follow the chains of signs and the grid falls into place.',
    goodFor: 'Sudoku solvers who want a fresh kind of logic puzzle.',
    specs: base('100', '111'),
    gumroadUrl: 'https://muktadi.gumroad.com/l/mmxewg',
    amazonUrl: 'https://www.amazon.com/dp/B0HVKDHY9V',
    accent: '#c62828',
  },
  {
    slug: 'calcudoku-6x6-large-print',
    title: 'Calcudoku 6x6 Large Print',
    subtitle: '100 math logic puzzles for adults, easy to hard, one per page',
    kind: 'Calcudoku',
    hook: 'Love sudoku? Meet its math cousin.',
    intro:
      'Calcudoku blends number logic with simple arithmetic. Fill every row and column with the numbers 1 to 6, and make each cage hit its target using plus, minus, times or divide. There is no guessing and no advanced math.',
    features: [
      '100 puzzles: 34 Easy, 33 Medium and 33 Hard',
      'One puzzle per page with room to write and erase',
      'Large print: big bold numbers that are easy on the eyes',
      'Exactly one solution for every puzzle',
      'A clear how-to-play guide with a solved example and a progress chart',
      'All solutions at the back',
    ],
    howItWorks:
      'The grid is divided into cages. Each cage shows a target number and a sign. The numbers you write in that cage must make the target, and no number may repeat in a row or column.',
    goodFor: 'Puzzle lovers who enjoy a little mental arithmetic with their logic.',
    specs: base('100', '110'),
    gumroadUrl: 'https://muktadi.gumroad.com/l/gqjark',
    amazonUrl: 'https://www.amazon.com/dp/B0HVCL7MP1',
    accent: '#16264a',
  },
  {
    slug: 'very-easy-sudoku-giant-print',
    title: 'Very Easy Sudoku in Giant Print',
    subtitle: '100 gentle 4x4 and 6x6 puzzles for seniors and beginners',
    kind: 'Easy sudoku',
    hook: 'Sudoku made gentle. Big numbers, small grids.',
    intro:
      'These small 4x4 and 6x6 puzzles are quick to finish and printed in giant, easy-to-read numbers. It is a calm, friendly way to enjoy sudoku, whether as a first step or as a relaxing daily puzzle.',
    features: [
      '100 puzzles: 50 on a 4x4 grid and 50 on a 6x6 grid',
      'Giant print: numbers up to 64pt, one puzzle on every page',
      'Very easy and easy levels only',
      'Exactly one solution for every puzzle',
      'Simple rules explained with a solved example',
      'All solutions at the back',
    ],
    howItWorks:
      'Fill the empty squares so that every row, every column and every thick-bordered box has each number once. The 4x4 puzzles use 1 to 4 and the 6x6 puzzles use 1 to 6.',
    goodFor: 'Beginners, and anyone who finds standard 9x9 sudoku too small or too long.',
    specs: base('100', '110'),
    gumroadUrl: 'https://muktadi.gumroad.com/l/wmclhl',
    amazonUrl: 'https://www.amazon.com/dp/B0HVT3Y7KB',
    accent: '#5b2a86',
  },
  {
    slug: 'missing-vowels-word-search',
    title: 'Missing Vowels Word Search Large Print',
    subtitle: '60 themed puzzles for adults and seniors - work out the word, then find it',
    kind: 'Word search',
    hook: 'A word search with a twist: the vowels have gone missing.',
    intro:
      'Every word in the list has lost its vowels. First you work out what the word is, then you hunt for it in the grid. It is two puzzles in one, and a gentle workout for memory and vocabulary.',
    features: [
      '60 themed puzzles, one per page',
      'Large print: bold 20pt letters in a clear, well-spaced grid',
      'Friendly themes: food, travel, nature, home, weather and more',
      'Three levels: Easy, Medium and Hard',
      'Over 800 words to work out and find',
      'Full solutions at the back',
    ],
    howItWorks:
      'Read each clue, such as BRD or CFF, and work out the full word. Then find it in the grid. Easy puzzles run across and down, Medium adds diagonals, and Hard uses all eight directions.',
    goodFor: 'Word search fans who want something new, and anyone who enjoys a vocabulary challenge.',
    specs: base('60', '78'),
    gumroadUrl: 'https://muktadi.gumroad.com/l/riotzxn',
    amazonUrl: 'https://www.amazon.com/dp/B0HWSZHBBH',
    accent: '#c8462f',
  },
  {
    slug: 'coffee-tea-word-search',
    title: 'Coffee & Tea Word Search Large Print',
    subtitle: '60 cosy themed puzzles for adults and seniors - cafes, bakery and breakfast',
    kind: 'Word search',
    hook: 'Pour a cup. Pick up a pencil.',
    intro:
      'Sixty relaxing word searches for anyone who loves a good cup of coffee or tea. Every puzzle has a warm, friendly theme, from the coffee menu and types of tea to the bakery counter and a cosy afternoon.',
    features: [
      '60 themed puzzles, one per page',
      'Large print: bold 20pt letters in a clear grid',
      'Themes: coffee, tea, cafes, bakery, breakfast and more',
      'Three levels: Easy, Medium and Hard',
      'Over 800 words to find',
      'Full solutions at the back',
    ],
    howItWorks:
      'Find each word from the list hidden in the grid and circle it. Easy puzzles run across and down, Medium adds diagonals, and Hard uses all eight directions, including backwards.',
    goodFor: 'Coffee lovers, tea drinkers and anyone who wants a calm, cosy puzzle break.',
    specs: base('60', '78'),
    gumroadUrl: 'https://muktadi.gumroad.com/l/ixcplv',
    amazonUrl: 'https://www.amazon.com/dp/B0HWV1LKBR',
    accent: '#4a2c1a',
  },
];

// Only books whose paperback is live on Amazon are shown on the site.
export const allBooks: Book[] = raw.map((b) => ({
  ...b,
  cover: img(b.slug, 'cover'),
  samples: [
    { src: img(b.slug, 'sample-1'), alt: `A puzzle page from ${b.title}` },
    { src: img(b.slug, 'sample-2'), alt: `A solutions page from ${b.title}` },
  ],
}));

export const books: Book[] = allBooks.filter((b) => b.amazonUrl);

export const getBook = (slug: string) => books.find((b) => b.slug === slug);
