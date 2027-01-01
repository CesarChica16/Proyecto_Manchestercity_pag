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

const ABRIR_KHUSANOV = document.getElementById('abrir-khusanov')
const CERRAR_KHUSANOV = document.getElementById('cerrar-khusanov')
const POPUP_KHUSANOV = document.getElementById('popup-khusanov')
if (POPUP_KHUSANOV) {
    ABRIR_KHUSANOV.addEventListener('click', () => {
        POPUP_KHUSANOV.showModal()
    })

    CERRAR_KHUSANOV.addEventListener('click', () => {
        POPUP_KHUSANOV.close()
    })
}

const ABRIR_ANDERSON = document.getElementById('abrir-anderson')
const CERRAR_ANDERSON = document.getElementById('cerrar-anderson')
const POPUP_ANDERSON = document.getElementById('popup-anderson')
if (POPUP_ANDERSON) {
    ABRIR_ANDERSON.addEventListener('click', () => {
        POPUP_ANDERSON.showModal()
    })

    CERRAR_ANDERSON.addEventListener('click', () => {
        POPUP_ANDERSON.close()
    })
}

const ABRIR_FODEN = document.getElementById('abrir-foden')
const CERRAR_FODEN = document.getElementById('cerrar-foden')
const POPUP_FODEN = document.getElementById('popup-foden')
if (POPUP_FODEN) {
    ABRIR_FODEN.addEventListener('click', () => {
        POPUP_FODEN.showModal()
    })

    CERRAR_FODEN.addEventListener('click', () => {
        POPUP_FODEN.close()
    })
}

const ABRIR_CHERKI = document.getElementById('abrir-cherki')
const CERRAR_CHERKI = document.getElementById('cerrar-cherki')
const POPUP_CHERKI = document.getElementById('popup-cherki')
if (POPUP_CHERKI) {
    ABRIR_CHERKI.addEventListener('click', () => {
        POPUP_CHERKI.showModal()
    })

    CERRAR_CHERKI.addEventListener('click', () => {
        POPUP_CHERKI.close()
    })
}

const ABRIR_HAALAND = document.getElementById('abrir-haaland')
const CERRAR_HAALAND = document.getElementById('cerrar-haaland')
const POPUP_HAALAND = document.getElementById('popup-haaland')
if (POPUP_HAALAND) {
    ABRIR_HAALAND.addEventListener('click', () => {
        POPUP_HAALAND.showModal()
    })

    CERRAR_HAALAND.addEventListener('click', () => {
        POPUP_HAALAND.close()
    })
}

const ABRIR_DOKU = document.getElementById('abrir-doku')
const CERRAR_DOKU = document.getElementById('cerrar-doku')
const POPUP_DOKU = document.getElementById('popup-doku')
if (POPUP_DOKU) {
    ABRIR_DOKU.addEventListener('click', () => {
        POPUP_DOKU.showModal()
    })

    CERRAR_DOKU.addEventListener('click', () => {
        POPUP_DOKU.close()
    })
}

const ABRIR_SEMENYO = document.getElementById('abrir-semenyo')
const CERRAR_SEMENYO = document.getElementById('cerrar-semenyo')
const POPUP_SEMENYO = document.getElementById('popup-semenyo')
if (POPUP_SEMENYO) {
    ABRIR_SEMENYO.addEventListener('click', () => {
        POPUP_SEMENYO.showModal()
    })

    CERRAR_SEMENYO.addEventListener('click', () => {
        POPUP_SEMENYO.close()
    })
}

const ABRIR_MARESCA = document.getElementById('abrir-maresca')
const CERRAR_MARESCA = document.getElementById('cerrar-maresca')
const POPUP_MARESCA = document.getElementById('popup-maresca')
if (POPUP_MARESCA) {
    ABRIR_MARESCA.addEventListener('click', () => {
        POPUP_MARESCA.showModal()
    })

    CERRAR_MARESCA.addEventListener('click', () => {
        POPUP_MARESCA.close()
    })
}
