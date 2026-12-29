---
title: Tres apps conectadas para un supermercado
description: Una app para clientes, otra para shoppers y otra para proveedores, con una API común para carritos y pagos con tarjeta o PayPal.
date: 2025-12-01
stack: [Next.js, Capacitor, Hono, Cloudflare D1]
---

Un pedido de supermercado pasa por varias manos. Quien compra, quien prepara el pedido y quien abastece la tienda necesitan pantallas distintas, así que en lugar de una app llena de roles hice tres:

- **Clientes:** catálogo, favoritos, carrito, pago y seguimiento del pedido.
- **Shoppers:** los pedidos por preparar, con una lista para ir marcando los productos.
- **Proveedores:** sus productos, sus categorías y los miembros de su equipo.

## Una API para todas

Las apps comparten una API hecha con Hono en Cloudflare Workers. Las cuentas, las direcciones y los datos de facturación están en D1. El carrito está en KV, asociado al usuario: si lo llenas en el móvil, lo encuentras en la web.

La API también cotiza el envío con un servicio de reparto antes de confirmar el pedido, para que el cliente vea el costo total antes de pagar. Se puede pagar con tarjeta o con PayPal.

## De la web al móvil

Las tres apps son proyectos de Next.js empaquetados para Android con Capacitor, con notificaciones push. Los datos consultados se guardan en IndexedDB, por lo que la app abre con contenido mientras se actualiza. Al cerrar sesión, esa copia local se borra.
