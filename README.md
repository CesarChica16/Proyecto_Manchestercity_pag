# Manchester City - Fan Page

Portal de aficionados del Manchester City hecho con HTML, CSS y JavaScript. Esta entrega añade interacción con JavaScript a la maquetación de la PEC 4, sobre el mismo proyecto y repositorio.

## Enlaces del proyecto

- [Repositorio en GitHub](https://github.com/CesarChica16/Proyecto_Manchestercity_pag)
- [Web publicada en Vercel](https://proyectomanchestercitypec4.vercel.app/)

## Tecnologías
HTML5
CSS3
JavaScript (archivos externos en js/menu.js y js/index.js)
Remixicon (iconos)
## Páginas del proyecto
Página	Archivo	JavaScript
Inicio	index.html	Sí
Historia	historia.html	Menú pop-up
Títulos	titulos.html	Menú pop-up
Jugadores	jugadores.html	Menú pop-up (pop-up de jugadores pendiente)
Crear Cuenta	crear-cuenta.html	Menú pop-up
## Interacciones añadidas

El menú pop-up está en todas las páginas (js/menu.js). El resto está en la página de Inicio (js/index.js).

Interacción	Cómo funciona
Menú pop-up (todas las páginas)	El botón de las tres rayas añade la clase active al menú y la X se la quita.
Selector de equipaciones	Los botones Local, Visitante y Tercera cambian las imágenes, el título, la descripción y la paleta de colores de la equipación.
Carrusel de imágenes	Las flechas cambian entre las 3 imágenes de cada equipación (frente, trasera y equipo completo). También avanza sola cada 4 segundos y se pausa cuando el ratón está encima. Los puntos y el contador indican la imagen actual.
Botón de like	Al pulsarlo, el corazón vacío cambia a un corazón relleno y el botón cambia de color. Cada equipación guarda su propio like en el navegador (localStorage).
Botón de compartir	En el footer, abre el menú de compartir del dispositivo (WhatsApp, Instagram, X, etc.). Si el navegador no lo permite, copia el enlace de la página.
Enlaces del footer	Los botones llevan a la web oficial del club (mancity.com) y a su Instagram oficial (@mancity). Los enlaces de navegación llevan a cada página y a las secciones de la home (mapa, equipaciones y afición digital).

```mermaid
flowchart TD
    A[El usuario pulsa Local, Visitante o Tercera] --> B[Se guarda la equipación actual]
    B --> C[El índice de imagen vuelve a 0]
    C --> D[Se muestra la primera imagen de esa equipación]
    C --> E[Se actualizan título, descripción y paleta]
    C --> F[Se actualiza el corazón del like]
    D --> G[El usuario usa las flechas]
    G --> H[Cambia a la imagen siguiente o anterior]
```

## Bloques pendientes de la PEC 4

Estos bloques dependen de JavaScript y están en desarrollo:

Sección de comentarios (Inicio): publicar comentarios, mostrar solo los 3 últimos y votar cada comentario.
Pop-up de jugadores (Jugadores): al hacer clic en la tarjeta de un jugador se abrirá una ventana con su imagen.
