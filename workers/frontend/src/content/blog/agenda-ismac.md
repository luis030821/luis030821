---
title: La agenda virtual de ISMAC
description: Notas, calendario, dibujo, álbumes de fotos y un asistente con IA para un instituto de educación superior, en web, Android y escritorio.
date: 2026-03-06
stack: [Next.js, Capacitor, Tauri, Workers AI]
repo: https://github.com/Software-Ismac/Agenda
---

ISMAC es un instituto de educación superior de Ecuador. Su agenda virtual reúne en una app lo que un estudiante usa a diario: notas, calendario, un lienzo para dibujar, álbumes de fotos y un asistente con IA. El código es público.

## Notas que no se pierden

Las notas se editan con un editor por bloques. Los cambios pendientes se guardan en el dispositivo, con IndexedDB, y se envían al servidor cada cierto tiempo y al cambiar de pantalla. Una nota solo sale de la lista de pendientes cuando el servidor confirma que la recibió, así que un corte de conexión no borra lo escrito.

## Un asistente que conoce el instituto

El asistente usa Llama 3.3 en Workers AI y responde con información del instituto, como su historia o su calendario de eventos. La respuesta se muestra a medida que se genera. También puede crear imágenes con FLUX.1.

## Un código, tres plataformas

La interfaz es una sola app de Next.js. Capacitor la empaqueta para Android y Tauri para escritorio, y en la web funciona directamente en el navegador. La API corre en Cloudflare Workers, con los datos en D1.
