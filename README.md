# Megan y Michelle · Nuestros XV años

Sábado 6 de febrero de 2027 a las 7:00 p. m. en el Salón Hacienda Santa Cecilia, Hidalgo. La invitación usa React 19, Vite y CSS Modules. La versión 3 reúne la web pública y su código fuente en esta carpeta. El generador se conserva por separado.

## Abrir el proyecto

Descomprime el ZIP completo. Puedes abrir `../Megan-y-Michelle.html` para revisar la invitación sin instalar nada. Es una copia autónoma de la última compilación con fotos, ilustraciones, música, fuentes y datos de los pases. Los enlaces de ubicación y WhatsApp requieren conexión.

Para desarrollar, utiliza Node.js 22.12 o una versión posterior compatible. Se probó en Node.js 24. Ejecuta estos comandos en la carpeta que contiene este README.

```sh
npm ci
npm run dev
```

| Comando | Resultado |
| --- | --- |
| `npm test` | Prueba el contador, el calendario, los pases, Maps, WhatsApp y la portada compartida. |
| `npm run lint` | Revisa el código con Oxlint. |
| `npm run build` | Regenera la versión pública en `dist/`. |
| `npm run preview` | Sirve localmente la última compilación. |
| `npm run portatil` | Regenera `dist/` y `../Megan-y-Michelle.html`. |

## Publicar y mostrar el sobre en el chat

La imagen preparada para compartir es `public/sobre-xv.jpg`, un JPEG de 1200 × 630 píxeles. El sobre se usa únicamente en los metadatos para compartir. La confirmación muestra dos mariposas animadas con un corazón. La miniatura es igual para todas las familias y no incluye datos del pase.

1. Decide qué dirección pública tendrá la invitación. Utiliza un dominio corto o una subcarpeta breve, por ejemplo `/xv/`. El generador conserva la dirección que le indiques y añade únicamente el código del pase.
2. Copia `.env.example` como `.env.local` junto a `package.json`. Sustituye la URL del siguiente ejemplo por la tuya, incluida la subcarpeta. Omite el parámetro de los boletos.

```dotenv
VITE_SITE_URL=https://ejemplo.com/xv/
```

3. Ejecuta `npm run portatil`. Si tu alojamiento recibe archivos estáticos, publica solo el **contenido** de `dist/` en la dirección elegida. La compilación inicial del ZIP usa una ruta relativa porque todavía no tiene asignado un dominio.
4. Si tu proveedor compila el código, configura `VITE_SITE_URL` en sus variables de compilación y usa la carpeta `invitacion-xv-megan-y-michelle/` como raíz. El comando es `npm run build` y la carpeta de salida es `dist`. Cuando la URL personalizada está vacía, la configuración también admite las variables de entorno de Vercel, Netlify y Cloudflare Pages que se indican en `vite.config.js`.
5. Abre el código fuente del sitio publicado. El campo `og:image` debe contener la URL completa del JPEG. Comprueba que esa URL abre el sobre sin iniciar sesión. Pega el enlace de un pase en un chat propio y espera a que se cargue la tarjeta antes de enviarlo.

Si un chat sigue mostrando una miniatura anterior, prueba con una liga recién generada. Si en el futuro sustituyes el sobre, puedes cambiar su nombre en `public/`, `vite.config.js` y en la prueba de portada. Vuelve a compilar y publicar. La vista previa final depende del cliente de mensajería y de su caché.

## Personalizar los datos

| Elemento | Archivo |
| --- | --- |
| Datos familiares, frase, fecha, salón, vestimenta, WhatsApp y correcciones por folio | `src/config/info.jsx` |
| Orden de las secciones, apertura, música y animación al deslizar | `src/Invite.jsx` |
| Portada, cuenta regresiva, calendario, familia, recepción, vestimenta, fotos y pase | `src/components/` |
| Colores y tipografías | `src/index.css` |
| Composición, mariposas, puntos, botones y transiciones | `src/styles/Invite.module.css` |
| Fotos y textos del álbum | `public/images/fotos/` y `album` en `src/config/info.jsx` |
| Ilustraciones, dibujo de vestimenta y fondo de tul | `public/images/` |
| Música | `public/audio/music.mp3` |
| Título, fecha y descripción para los chats | `index.html` |
| Cálculos de fecha y enlaces | `src/utils/utilsInvite.js` |
| Validación de pases | `src/utils/tickets.js` |

El contador, la fecha de portada y el calendario usan el inicio de la recepción, `2027-02-06T19:00:00-06:00`, en la zona `America/Mexico_City`. El calendario translúcido marca el día con un corazón. Si cambias los datos, actualiza también los metadatos de `index.html`.

**Ver ubicación** abre una búsqueda con el nombre y la dirección proporcionados. Verifica la entrada del salón antes de enviar las ligas. Para dirigir a los invitados al pin exacto, coloca la URL compartida de Google Maps en `reception.mapUrl`.

### Seis fotografías

Sustituye las ilustraciones por fotos JPEG con estos mismos nombres en minúsculas. Usa preferentemente fotos verticales en proporción 4 a 5, por ejemplo 1200 × 1500 px. El visor permite abrir cada foto completa, pasar con el dedo o usar las flechas y cerrar con Escape.

| Archivo | Texto inicial |
| --- | --- |
| `imagen1.jpg` | Desde pequeñas |
| `imagen2.jpg` | De la mano |
| `imagen3.jpg` | Entre risas |
| `imagen4.jpg` | Las dos, siempre |
| `imagen5.jpg` | Mil sueños |
| `imagen6.jpg` | Nuestros quince |

Para cambiar el recorte de una miniatura, añade `position: '50% 20%'` a la foto correspondiente dentro de `album`. Cambia el texto con `caption` y el nombre de archivo con `file`. Después de los cambios, ejecuta `npm run portatil` y vuelve a publicar.

### Tipografías, animaciones y música

La web incluye Pinyon Script, Cormorant Garamond y Montserrat. Si cuentas con los permisos para usar tus propias fuentes, coloca `RomanceDelighter.ttf` o `Moduley.otf` en `public/fonts/` y reinicia Vite. La primera tiene prioridad. Comprueba el ajuste de la firma en `.names` al sustituirla.

Al tocar **Abrir invitación** vuelan dos mariposas, empieza el vals instrumental y aparece la cuenta regresiva. El botón musical permite pausar y reanudar el audio. También puedes deslizarte en silencio. La web respeta la opción del dispositivo para reducir el movimiento.

## Boletos para adultos

El pase cambia automáticamente entre **Boleto para adulto** y **Boletos para adultos**. El folio es de uso interno y solo se muestra en el generador privado. Guárdalo con el nombre de cada familia para hacer cambios posteriores.

**Si ya usaste la versión 2**, las ligas cortas y los respaldos de esa versión siguen siendo compatibles. Puedes seguir usando el mismo generador. Si vas a abrir la nueva copia del generador en otra ubicación, exporta el respaldo en el archivo anterior e impórtalo en el nuevo antes de crear más pases. Si habías personalizado `attendance.changes`, conserva tus correcciones al actualizar el proyecto.

### Probar sin publicar

1. Abre `../SOLO-PARA-LA-FAMILIA/Generador-de-boletos.html` directamente desde tu computadora.
2. Marca **Probar en mi computadora antes de publicar**. Indica entre 1 y 99 boletos y elige **Crear pase de prueba**.
3. Pulsa **Ver pase** y baja a **Confirma tu asistencia**. Cada cantidad tiene un código de prueba reservado que no consume un pase de envío.

Mantén el HTML de muestra y la carpeta privada en las posiciones del ZIP para que el botón de prueba encuentre el archivo.

### Crear una liga corta

Desmarca el modo de prueba, pega la URL publicada y selecciona la cantidad de boletos. Elige **Crear enlace**, comprueba el pase y usa **Copiar enlace**. El formato es parecido a `https://ejemplo.com/xv/?p=Ab3kMx7Pt9Qr`. El código de este ejemplo es ficticio.

El generador elimina parámetros previos y el fragmento de la dirección. Cada liga incorpora 12 caracteres alfanuméricos aleatorios. La cantidad no se incluye en la URL. Las ligas firmadas de la primera versión siguen funcionando con la clave pública original de este evento. Al actualizar el proyecto, usa el generador nuevo para las próximas familias.

- Guarda el folio, la cantidad, la familia y la liga en tu propio registro. El botón **Crear enlace** marca el código como usado.
- Utiliza un solo navegador, equipo y copia del generador. Antes de cambiar de equipo, mover el archivo o limpiar los datos del navegador, abre **Respaldar los pases usados** y guarda el respaldo. Impórtalo en la nueva copia. El respaldo recuerda los códigos utilizados y no contiene la lista de invitados.
- Hay 512 pases distintos para **cada** cantidad de 1 a 12 boletos y 64 para **cada** cantidad de 13 a 99. Son 11,712 pases de envío además de los de prueba. La lista está preparada para este evento y no requiere base de datos ni servicios de acortamiento.
- El proyecto público incluye en `public/pases-v2.json` las huellas SHA-256 de la serie. El generador privado conserva los códigos originales. Mantén juntos el catálogo y su versión correspondiente del generador. Evita ejecutar `scripts/crear-generador.mjs` durante el desarrollo normal o en producción. El script es para iniciar una serie completamente nueva y se detiene si encuentra la actual. Reemplazar la serie invalidaría las ligas cortas emitidas con la anterior.

Una liga con pase válido muestra los boletos para adultos y prepara un mensaje para el número 55 7850 1882 con la cantidad reservada. El mensaje omite el folio. La URL general permite consultar lugares. Una liga modificada o cancelada dirige a una consulta sin confirmar una cantidad. El envío lo hace el invitado en WhatsApp. No hay registro automático de asistencia. Una liga se puede reenviar y el texto de WhatsApp se puede editar. Compara las confirmaciones con la lista de familias y los lugares reservados.

### Cambiar o cancelar una liga que ya enviaste

En `src/config/info.jsx`, dentro de `attendance.changes`, escribe el folio de 12 caracteres en mayúsculas que aparece en el generador, omitiendo la palabra «Folio». Los ejemplos siguientes son ficticios.

```js
changes: {
  'AB12CD34EF56': 3,
  'BA98FE76DC54': 0,
},
```

El primer pase queda con tres lugares. El segundo se cancela. Guarda, compila y vuelve a publicar. Los invitados conservan la misma URL. Crear una liga nueva por separado mantiene vigente la anterior hasta que la canceles.

## Qué se conserva en privado

Guarda el generador, los respaldos, el listado familiar y el ZIP completo fuera de la web y de cualquier repositorio público. La invitación, las fotos, el lugar y el número de contacto estarán al alcance de quien reciba el enlace. Publica solo las imágenes aprobadas por la familia. Antes de subirlas, revisa los datos de ubicación de las fotografías.
