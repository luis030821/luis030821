import { Hono } from 'hono'

const app = new Hono<{ Bindings: Env }>()

app.use(async (c, next) => {
  const { hostname, pathname, search } = new URL(c.req.url)
  if (hostname === 'luisgarrido.it.com') {
    return c.redirect(`https://www.luisgarrido.it.com${pathname}${search}`, 301)
  }
  await next()
})

app.get('/api', (c) => {
  return c.text('Hello Hono!')
})

app.get('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
