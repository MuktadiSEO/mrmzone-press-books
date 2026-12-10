# MRM ZONE Press - books site

Source for [books.mrmzone.com](https://books.mrmzone.com): large print puzzle books, free printable puzzles and a small blog.

## Stack

- [Astro](https://astro.build) static site, plain CSS, no client-side framework
- Output is plain HTML (`build.format: 'file'`), URLs have no trailing slash

## Commands

```bash
npm install
npm run dev
npm run build    # static output in dist/
```

## Adding a book

1. Add `cover.jpg`, `sample-1.jpg`, `sample-2.jpg` to `src/assets/books/<slug>/`.
2. Add an entry to `src/data/books.ts`. Leave `amazonUrl` empty until the paperback is live.

## Adding a blog post

Create a Markdown file in `src/content/blog/`. The file name is the slug (`/blog/<slug>`).

## Site settings

`src/config.ts` holds the site name and the `affiliateLive` flag. Keep it `false` until a tracking ID is set in `amazonTag`.
