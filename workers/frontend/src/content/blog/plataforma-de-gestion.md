---
title: Una plataforma de gestión para varias organizaciones
description: Punto de venta, pedidos, inventario, proveedores y pagos en una sola app, con datos guardados en el dispositivo y pedidos en tiempo real.
date: 2026-06-19
stack: [Next.js, IndexedDB, Centrifugo, Redis]
---

Un negocio suele llevar la caja en un programa, el inventario en una hoja de cálculo y los pedidos en un chat. Esta plataforma los reúne: punto de venta, pedidos, inventario, proveedores y pagos. Una misma instalación sirve a varias organizaciones, cada una con sus tiendas, sus miembros y sus permisos.

## Pensada para conexiones malas

Una caja no puede quedarse en blanco porque se cayó internet. Los datos que ya se consultaron se guardan en IndexedDB, así que las pantallas abren con la última información conocida en lugar de un error. El carrito también se conserva en el dispositivo.

Cuando no hay conexión, la app lo indica en la barra superior y la venta se guarda en una cola local.

## Pedidos en tiempo real

Cada tienda tiene su propio canal. Cuando entra un pedido o cambia de estado, aparece en las pantallas de esa tienda sin recargar.

Detrás hay un servidor Centrifugo con Redis, desplegado con Docker. Centrifugo se encarga de las conexiones abiertas y la API solo publica mensajes.

## Web y Android

La interfaz está hecha con Next.js, en español e inglés, y el mismo código se empaqueta para Android con Capacitor.
