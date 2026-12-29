/* ========== popup ========== */

const TRIGGER_MENU = document.getElementById('trigger-menu')
const POPUP_MENU = document.getElementById('popup-menu')
const CLOSE_MENU = document.getElementById('close-menu')


TRIGGER_MENU.addEventListener('click', () => {
    POPUP_MENU.classList.add('active')
})

CLOSE_MENU.addEventListener('click', () => {
    POPUP_MENU.classList.remove('active')
})

/* ========== carrucel ========== */

const IMAGEN_ROTATIVA = document.getElementById('imagen-rotativa')

if (IMAGEN_ROTATIVA) {

    // 1. Constantes
    const KITS = {
        local: {
            nombre: 'local',
            imagenes: [
                'camisa_titular_frente', 
                'camisa_titular_trasera', 
                'equipo_titular_completo'
            ]
        },
        alterna: {
            nombre: 'alterna',
            imagenes: [
                'camisa_alterna_frente', 
                'camisa_alterna_trasera', 
                'equipo_alterno_completo'
            ]
        },
        tercera: {
            nombre: 'tercera',
            imagenes: [
                'camisa_tercera_frente', 
                'camisa_tercera_trasera', 
                'equipo_tercero_completo'
            ]
        }
    }

    const SOURCE_AVIF = document.getElementById('source-avif')
    const SOURCE_WEBP = document.getElementById('source-webp')
    const ESCENA = document.querySelector('.kit-escena')
    const NEXT_BUTTON = document.getElementById('next')
    const BACK_BUTTON = document.getElementById('back')
    const BOTONES_KIT = document.querySelectorAll('.kit-selector button')
    const PUNTOS = document.querySelectorAll('.puntos span')
    const CONTADOR = document.querySelector('.kit-contador')


    let kitActual = 'local'
    let currentIndex = 0
    let intervalo


    function mostrarImagen() {
        const kit = KITS[kitActual]
        const nombre = kit.imagenes[currentIndex]

        SOURCE_AVIF.srcset = 'media/' + nombre + '.avif'
        SOURCE_WEBP.srcset = 'media/' + nombre + '.webp'
        IMAGEN_ROTATIVA.src = 'media/' + nombre + '.jpg'
        IMAGEN_ROTATIVA.alt = 'Equipación ' + kit.nombre + ', imagen ' + (currentIndex + 1)
        CONTADOR.textContent = (currentIndex + 1) + ' / ' + kit.imagenes.length

        PUNTOS.forEach((punto, i) => {
            punto.classList.toggle('activo', i === currentIndex)
        })
    }

    function nextImageHandler() {
        currentIndex = (currentIndex + 1) % KITS[kitActual].imagenes.length
        mostrarImagen()
    }

    function backImageHandler() {
        const total = KITS[kitActual].imagenes.length
        currentIndex = (currentIndex - 1 + total) % total
        mostrarImagen()
    }

    function stopInterval() {
        clearInterval(intervalo)
    }

    function startInterval() {
        stopInterval()
        intervalo = setInterval(nextImageHandler, 3000)
    }


    NEXT_BUTTON.addEventListener('click', nextImageHandler)
    BACK_BUTTON.addEventListener('click', backImageHandler)
    ESCENA.addEventListener('mouseenter', stopInterval)
    ESCENA.addEventListener('mouseleave', startInterval)

    BOTONES_KIT.forEach((boton) => {
        boton.addEventListener('click', () => {
            kitActual = boton.dataset.kit
            currentIndex = 0
            mostrarImagen()
            BOTONES_KIT.forEach((b) => {
                b.setAttribute('aria-pressed', b === boton)
            })
            startInterval()
        })
    })

    mostrarImagen()
    startInterval()
}

/* ========== equipo ========== */

const ABRIR_DONNARUMMA = document.getElementById('abrir-donnarumma')
const CERRAR_DONNARUMMA = document.getElementById('cerrar-donnarumma')
const POPUP_DONNARUMMA = document.getElementById('popup-donnarumma')
if (POPUP_DONNARUMMA) {
    ABRIR_DONNARUMMA.addEventListener('click', () => {
        POPUP_DONNARUMMA.showModal()
    })

    CERRAR_DONNARUMMA.addEventListener('click', () => {
        POPUP_DONNARUMMA.close()
    })
}

const ABRIR_RUBENDIAS = document.getElementById('abrir-rubendias')
const CERRAR_RUBENDIAS = document.getElementById('cerrar-rubendias')
const POPUP_RUBENDIAS = document.getElementById('popup-rubendias')
if (POPUP_RUBENDIAS) {
    ABRIR_RUBENDIAS.addEventListener('click', () => {
        POPUP_RUBENDIAS.showModal()
    })

    CERRAR_RUBENDIAS.addEventListener('click', () => {
        POPUP_RUBENDIAS.close()
    })
}

const ABRIR_NICOREILLY = document.getElementById('abrir-nicoreilly')
const CERRAR_NICOREILLY = document.getElementById('cerrar-nicoreilly')
const POPUP_NICOREILLY = document.getElementById('popup-nicoreilly')
if (POPUP_NICOREILLY) {
    ABRIR_NICOREILLY.addEventListener('click', () => {
        POPUP_NICOREILLY.showModal()
    })

    CERRAR_NICOREILLY.addEventListener('click', () => {
        POPUP_NICOREILLY.close()
    })
}

const ABRIR_JOSKOGVARDIOL = document.getElementById('abrir-joskogvardiol')
const CERRAR_JOSKOGVARDIOL = document.getElementById('cerrar-joskogvardiol')
const POPUP_JOSKOGVARDIOL = document.getElementById('popup-joskogvardiol')
if (POPUP_JOSKOGVARDIOL) {
    ABRIR_JOSKOGVARDIOL.addEventListener('click', () => {
        POPUP_JOSKOGVARDIOL.showModal()
    })

    CERRAR_JOSKOGVARDIOL.addEventListener('click', () => {
        POPUP_JOSKOGVARDIOL.close()
    })
}