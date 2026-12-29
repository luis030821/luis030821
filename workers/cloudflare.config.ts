import { bindings, defineConfig } from 'cf/config'
import * as entrypoint from './src/index.ts' with { type: 'cf-worker' }

export default defineConfig({
  worker: {
    name: 'frontend',
    compatibilityDate: '2026-12-17',
    entrypoint,
    domains: ['www.luisgarrido.it.com', 'luisgarrido.it.com'],
    // Assets would otherwise answer on the root domain before the redirect to www
    assets: { runWorkerFirst: true },
    env: {
      ASSETS: bindings.assets(),
      // Declare bindings here.
      // No options are needed for local development:
      // MY_KV: bindings.kv(),
      // MY_DB: bindings.d1(),
      // MY_BUCKET: bindings.r2(),
      // MY_VAR: bindings.text('my-variable'),
    }
  }
})
