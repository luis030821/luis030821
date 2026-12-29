```txt
npm install
npm run dev
```

```txt
npm run deploy
```

The site is an Astro project in `frontend/`, served as Workers static assets; Hono handles `/api`. `npm run dev` serves a built copy, so to edit the site with hot reload run:

```txt
cd frontend
npm run dev
```

To publish a post, add a Markdown file to `frontend/src/content/blog/`; the fields it needs are in `frontend/src/content.config.ts`, and its file name becomes the URL.

Bindings are declared in `cloudflare.config.ts`. To generate the `Env` type from it, run:

```txt
npm run typecheck
```

Then pass `Env` as the generic when instantiating `Hono`:

```ts
// src/index.ts
const app = new Hono<{ Bindings: Env }>()
```
