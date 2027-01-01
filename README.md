Manchester City – Fan Page

Portal de aficionados del Manchester City desarrollado con HTML, CSS y JavaScript. Incluye información del club, su historia, títulos, jugadores y una sección de participación de aficionados.

## Enlaces

- [Repositorio en GitHub](https://github.com/CesarChica16/Proyecto_Manchestercity_pag)
- [Web en Vercel](https://proyectomanchestercitypec4.vercel.app/)

## Tecnologías

- HTML5 para la estructura de las páginas.
- CSS3 para los estilos y la adaptación a distintas pantallas.
- JavaScript para las interacciones.
- Remix Icon para los iconos.

## Estructura

```text
├── index.html
├── historia.html
├── titulos.html
├── jugadores.html
├── crear-cuenta.html
├── css/
│   └── index.css
├── js/
│   ├── index.js
│   └── demo.js
├── media/
└── README.md
```

## Cómo abrir el proyecto

1. Descarga o clona el repositorio.
2. Abre la carpeta en Visual Studio Code.
3. Abre `index.html` con un servidor local, por ejemplo Live Server.
4. Navega por las páginas desde el menú.

## Interacciones

- El menú desplegable se abre y se cierra desde la cabecera.
- El selector permite elegir entre las equipaciones local, alterna y tercera.
- El carrusel cambia de imagen con las flechas y avanza automáticamente cada 3 segundos. Se pausa al pasar el cursor sobre la imagen.
- Las fichas de jugadores incluyen ventanas con sus fotografías.
- El formulario crea un perfil de prueba guardado en el navegador.
- Afición Digital permite publicar comentarios y votar. Se conservan los tres comentarios más recientes.
- Cada equipación tiene un estado de me gusta independiente por nombre de usuario de prueba.

`js/index.js` contiene el menú, el carrusel y las ventanas de jugadores. `js/demo.js` contiene la lógica del perfil de prueba, los comentarios y los votos y me gusta.

## Datos de prueba

Los datos se guardan mediante `localStorage` en el navegador utilizado. No existe una base de datos compartida ni un sistema real de cuentas. Los datos pueden desaparecer si se borran los datos del navegador.

## Comprobaciones pendientes

- Comprobar que `index.html` incluya el elemento `aviso-like` utilizado en `js/demo.js`, o que el código compruebe su existencia antes de usarlo. Sin esa comprobación, el botón de me gusta puede detenerse al pulsarlo.
- Verificar en el navegador que el corazón se rellena al votar y vuelve a quedar vacío al retirar el voto.
- Revisar las declaraciones CSS con paréntesis incorrectos y probar la presentación en móvil y escritorio.
