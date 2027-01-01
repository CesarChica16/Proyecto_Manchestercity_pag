/* ========== perfil de prueba ========== */

const FORM_CUENTA = document.getElementById('form-cuenta')
const ESTADO_CUENTA = document.getElementById('estado-cuenta')

function obtenerPerfil() {
    return JSON.parse(localStorage.getItem('citizen-perfil'))
}

function perfilActivo() {
    return localStorage.getItem('citizen-activo') === 'true'
}

if (FORM_CUENTA) {
    FORM_CUENTA.addEventListener('submit', (event) => {
        event.preventDefault()

        const datos = new FormData(FORM_CUENTA)

        const perfil = {
            nombre: datos.get('nombre').trim(),
            usuario: datos.get('usuario').trim(),
            equipacion: datos.get('equipacion')
        }

        if (!perfil.nombre || !perfil.usuario) return

        localStorage.setItem(
            'citizen-perfil',
            JSON.stringify(perfil)
        )

        localStorage.setItem('citizen-activo', 'true')

        ESTADO_CUENTA.textContent =
            'Perfil de prueba creado correctamente.'

        FORM_CUENTA.reset()
        actualizarMenu()
    })
}

/* ========== menú del perfil ========== */

const MENU_PERFIL = document.getElementById('menu-perfil')
const MENU_SALIR = document.getElementById('menu-salir')
const NOMBRE_PERFIL = document.getElementById('nombre-perfil')
const CERRAR_SESION = document.getElementById('cerrar-sesion')

function actualizarMenu() {
    const perfil = obtenerPerfil()
    const activo = perfilActivo() && perfil

    if (MENU_PERFIL) {
        MENU_PERFIL.hidden = !activo
    }

    if (MENU_SALIR) {
        MENU_SALIR.hidden = !activo
    }

    if (NOMBRE_PERFIL && activo) {
        NOMBRE_PERFIL.textContent = '@' + perfil.usuario
    }
}

if (CERRAR_SESION) {
    CERRAR_SESION.addEventListener('click', () => {
        localStorage.setItem('citizen-activo', 'false')
        location.href = 'index.html'
    })
}

actualizarMenu()

/* ========== comentarios ========== */

const FORM_COMENTARIO =
    document.getElementById('form-comentario')

const INPUT_COMENTARIO =
    document.getElementById('comment-input')

const MURO =
    document.getElementById('muro-comentarios')

const ESTADO_COMENTARIO =
    document.getElementById('estado-comentario')

const CONTADOR_CARACTERES =
    document.getElementById('contador-caracteres')

function obtenerComentarios() {
    return JSON.parse(
        localStorage.getItem('citizen-comentarios') || '[]'
    )
}

function guardarComentarios(comentarios) {
    localStorage.setItem(
        'citizen-comentarios',
        JSON.stringify(comentarios)
    )
}

if (FORM_COMENTARIO) {

    INPUT_COMENTARIO.addEventListener('input', () => {
        CONTADOR_CARACTERES.textContent =
            INPUT_COMENTARIO.value.length + ' / 280'
    })

    FORM_COMENTARIO.addEventListener('submit', (event) => {
        event.preventDefault()

        if (!perfilActivo()) {
            ESTADO_COMENTARIO.textContent =
                'Crea un perfil de prueba para comentar.'
            return
        }

        const texto = INPUT_COMENTARIO.value.trim()

        if (!texto) return

        const perfil = obtenerPerfil()
        const comentarios = obtenerComentarios()

        comentarios.unshift({
            usuario: perfil.usuario,
            texto: texto,
            votos: []
        })

        guardarComentarios(comentarios.slice(0, 3))

        FORM_COMENTARIO.reset()
        CONTADOR_CARACTERES.textContent = '0 / 280'
        ESTADO_COMENTARIO.textContent = ''

        mostrarComentarios()
    })

    mostrarComentarios()
}

function mostrarComentarios() {

    if (!MURO) return

    const comentarios = obtenerComentarios()
    MURO.replaceChildren()

    comentarios.forEach((comentario, indice) => {

        const tarjeta = document.createElement('article')
        tarjeta.className = 'comentario'

        const autor = document.createElement('strong')
        autor.textContent = '@' + comentario.usuario

        const texto = document.createElement('p')
        texto.textContent = comentario.texto

        const boton = document.createElement('button')
        boton.type = 'button'
        boton.className = 'btn-voto'
        const icono = document.createElement('i')
        icono.className = 'ri-thumb-up-fill'

        boton.append(icono, ' ' + comentario.votos.length)

        const perfil = obtenerPerfil()

        const votado = perfilActivo() &&
            perfil &&
            comentario.votos.includes(perfil.usuario.toLowerCase())

        boton.setAttribute('aria-pressed', Boolean(votado))

        boton.addEventListener('click', () => {

            if (!perfilActivo()) {
                ESTADO_COMENTARIO.textContent =
                    'Crea un perfil de prueba para votar.'
                return
            }

            const usuario =
                obtenerPerfil().usuario.toLowerCase()

            const votos = comentarios[indice].votos

            if (votos.includes(usuario)) {
                comentarios[indice].votos =
                    votos.filter(voto => voto !== usuario)
            } else {
                votos.push(usuario)
            }

            guardarComentarios(comentarios)
            mostrarComentarios()
        })

        tarjeta.append(autor, texto, boton)
        MURO.append(tarjeta)
    })
}

/* ========== boton de me gusta ========== */

const BTN_LIKE = document.getElementById('btn-like')
const AVISO_LIKE = document.getElementById('aviso-like')
const SELECTORES_KIT = document.querySelectorAll('.kit-selector button')

function obtenerKitActual() {
    return document.querySelector(
        '.kit-selector button[aria-pressed="true"]'
    )?.dataset.kit
}

if (AVISO_LIKE) {
    AVISO_LIKE.classList.add('hidden')
}

if (AVISO_LIKE) {
    AVISO_LIKE.classList.remove('hidden')
}

function obtenerLikes() {
    return JSON.parse(
        localStorage.getItem('citizen-likes') || '{}'
    )
}

function mostrarLike() {

    if (!BTN_LIKE) return

    const kit = obtenerKitActual()
    const perfil = obtenerPerfil()
    const likes = obtenerLikes()

    const activo = perfilActivo() &&
        perfil &&
        (likes[kit] || []).includes(perfil.usuario.toLowerCase())

    BTN_LIKE.setAttribute('aria-pressed', Boolean(activo))

    const icono = BTN_LIKE.querySelector('i')

    if (icono) {
        icono.className = activo
            ? 'ri-heart-fill'
            : 'ri-heart-line'
    }
}

if (BTN_LIKE) {

    BTN_LIKE.addEventListener('click', () => {

        if (!perfilActivo()) {
            AVISO_LIKE.classList.remove('hidden')
            return
        }

        AVISO_LIKE.classList.add('hidden')

        const kit = obtenerKitActual()
        const usuario = obtenerPerfil().usuario.toLowerCase()
        const likes = obtenerLikes()

        likes[kit] = likes[kit] || []

        if (likes[kit].includes(usuario)) {
            likes[kit] =
                likes[kit].filter(voto => voto !== usuario)
        } else {
            likes[kit].push(usuario)
        }

        localStorage.setItem(
            'citizen-likes',
            JSON.stringify(likes)
        )

        mostrarLike()
    })

    SELECTORES_KIT.forEach(boton => {
        boton.addEventListener('click', mostrarLike)
    })

    mostrarLike()
}