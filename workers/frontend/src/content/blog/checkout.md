---
title: Un checkout para varias apps
description: Una sola página de pago alojada que comparten varias aplicaciones, con suscripciones, webhooks y entornos separados.
date: 2026-12-25
stack: [Hono, Drizzle, Cloudflare Workers, Better Auth]
---

Varias de las apps en las que trabajo necesitan cobrar. En lugar de repetir la integración de pagos en cada una, hice un checkout alojado: la app crea el pago, el cliente paga en esa página y vuelve a la app de origen.

## Cómo se integra

- **Un enlace.** Se crea el plan en el panel y se pone su enlace en un botón. No hace falta código.
- **La API.** El servidor de la app crea el pago, útil cuando el precio cambia en cada pedido.
- **El SDK.** Abre el pago dentro de la propia página de la app.

El resultado llega por webhooks firmados. La app entrega el producto cuando recibe el webhook, no cuando el navegador avisa de que terminó, porque el cliente puede cerrar la pestaña antes.

## Un solo Worker

Es un monolito modular: un Worker, una base D1 y módulos que son dueños de sus propias tablas. El volumen no pide microservicios, y tenerlo todo junto resuelve lo más delicado: el cambio de estado de un pago, su asiento contable y el evento que avisa a la app se escriben en un único lote atómico. O se guarda todo, o no se guarda nada.

## No cobrar dos veces

Las peticiones de la API que crean o mueven dinero exigen una cabecera `Idempotency-Key`. Si la app repite la petición con la misma clave y el mismo cuerpo, recibe la misma respuesta y no se crea otro cobro.

También hay un estado para la duda. Si el proveedor no confirma el resultado, el pago queda en `processing` y es el checkout quien lo averigua. La app no tiene que adivinar si debe reintentar.

## Tiempo real sin otro servidor

El panel y la página de pago se actualizan solos mediante WebSockets, con un Durable Object por proyecto. El mensaje es solo un aviso, sin montos ni datos del cliente: el navegador lo recibe y vuelve a pedir el estado. Así, un mensaje perdido o repetido no causa errores, y si el tiempo real falla los cobros siguen funcionando.
