---
title: Una plataforma de imágenes con SDK para seis lenguajes
description: Una API para guardar, transformar y firmar imágenes, con herramienta de línea de comandos y SDK para JavaScript, Python, PHP, Kotlin, Swift y Dart.
date: 2026-12-24
stack: [Hono, Cloudflare Images, R2, Drizzle]
---

Subir una imagen es fácil. Servirla en el tamaño y formato correctos para cada pantalla, y que solo la vea quien debe, es lo que se acaba repitiendo en cada proyecto. Esta plataforma lo resuelve una vez.

## Transformar desde la URL

El tamaño, el recorte y el formato se piden como parámetros:

```txt
/ID?w=800&h=600&fit=cover&output=auto
```

Con `output=auto`, el servidor elige AVIF, WebP o JPG según lo que acepte el navegador. Solo pasan los parámetros de una lista conocida y dentro de su rango; el resto se descarta y nunca llega al motor de imágenes.

Las combinaciones que se repiten se guardan como variantes con nombre, por ejemplo `thumb`, y se usan sin volver a escribir los parámetros.

## Imágenes privadas

Una imagen privada se sirve con una URL firmada que caduca. La firma es un HMAC-SHA256 del identificador, los parámetros y la fecha de caducidad, así que nadie puede cambiar el tamaño ni alargar el plazo sin invalidarla.

Los parámetros se ordenan antes de firmar. Es un detalle pequeño, pero permite que seis SDK escritos en lenguajes distintos lleguen a la misma firma que el servidor.

## Desde la terminal

La herramienta de línea de comandos sube archivos sueltos o sincroniza una carpeta entera:

```sh
llampukaq sync ./assets --folder /site
```

Guarda el SHA-256 de cada archivo, de modo que repetir el comando solo sube lo que cambió.
