# AGENTS.md

A [Hono](https://hono.dev) app on Cloudflare Workers. The Hono app is `src/index.ts` (default export); `cloudflare.config.ts` declares it as the Worker's entrypoint, and Vite (`@cloudflare/vite-plugin`) builds it.

`frontend/` is a static [Astro](https://astro.build) site with its own `package.json` and lockfile. It builds to `frontend/dist`, which Vite uses as `publicDir`, so it ships as Workers static assets. The Worker runs first (`runWorkerFirst`) to redirect the root domain to `www`, then falls through to `ASSETS`: put Hono routes under `/api`, above that catch-all.

- Do not move Astro into the root `package.json` or add `workspaces`: `cf` runs the framework it detects, and refuses to run in a workspace root.
- Use the `package.json` scripts, not `cf build` or `cf deploy` directly: those skip the Astro build and would ship a missing or stale site.

## Run

The commands below are written for npm. If the project has a `pnpm-lock.yaml`, `yarn.lock`, or `bun.lock`, use that package manager instead.

- `npm install`
- `npm run dev` builds the frontend and starts `cf dev`. It is for humans; do not start it to check your work.
- `npm run build` builds; `npm run deploy` deploys with the `cf` CLI.

Cloudflare:

- This project uses the `cf` CLI, not wrangler. Do not add a wrangler config.
- `cf` is in beta. Run `npx cf --help` first; it shows how to find a command with `cf cli search`.
- Bindings (KV, D1, R2, vars) are declared in `cloudflare.config.ts` with the `bindings` helpers from `cf/config`. After changing it, run `npm run typecheck` (it regenerates `.cloudflare/types`) and use the generated `Env` type: `new Hono<{ Bindings: Env }>()`. Never write the bindings type by hand.
- Hono CLI runs the app through Vite, so `c.env` has the real local bindings automatically.
- `bindings` is imported from `cf/config`: `bindings.kv()`, `bindings.d1()`, `bindings.r2()`, `bindings.text('value')`. Local bindings need no IDs or options, and Hono CLI uses local namespaces, so there is no need to read the `cf/config` types. Do not create Cloudflare resources (KV, D1, R2) or set IDs unless the user asks.
- A secret (a password, a signing key) is `bindings.secret()`. Put its local value in `.dev.vars` as `NAME=value`; the file is gitignored.

## Hono CLI

Run `npx hono --help` first, and use the CLI instead of a dev server.

## Docs

Fetch https://hono.dev/llms.txt to find the page, then fetch it with the `Accept: text/markdown` header, for example `curl -H "Accept: text/markdown" https://hono.dev/docs/guides/best-practices`.

For Cloudflare (bindings, the `cf` CLI, Workers APIs), start from https://developers.cloudflare.com/llms.txt; its pages also serve markdown with `Accept: text/markdown`.
