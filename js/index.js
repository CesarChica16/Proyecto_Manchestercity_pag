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

const KITS = {
    local: {
        imagenes: [
            'camisa_titular_frente', 
            'camisa_titular_trasera', 
            'equipo_titular_completo'
        ]},

    alterna: {
        imagenes: [
            'camisa_alterna_frente', 
            'camisa_alterna_trasera', 
            'equipo_alterno_completo'
        ]},
        
    tercera: {
        imagenes: [
            'camisa_tercera_frente', 
            'camisa_tercera_trasera', 
            'equipo_tercero_completo'
        ]}
}

let kitActual = 'local'
let currentIndex = 0

const IMAGEN_ROTATIVA = document.getElementById('imagen-rotativa')
const SOURCE_AVIF = document.getElementById('source-avif')
const SOURCE_WEBP = document.getElementById('source-webp')

const nextButton = document.getElementById('next')
const backButton = document.getElementById('back')

const BOTONES_KIT = document.querySelectorAll('.kit-selector button')
const PUNTOS = document.querySelectorAll('.puntos span')
const CONTADOR = document.querySelector('.kit-contador')

function mostrarImagen() {
    const kit = KITS[kitActual]

    PUNTOS.forEach((punto, i) => {
        punto.classList.toggle('activo', i === currentIndex)
    })
    CONTADOR.textContent = (currentIndex + 1) + ' / ' + kit.imagenes.length

    IMAGEN_ROTATIVA.style.opacity = '0'
    setTimeout(() => {
        const nombre = kit.imagenes[currentIndex]
        SOURCE_AVIF.srcset = 'media/' + nombre + '.avif'
        SOURCE_WEBP.srcset = 'media/' + nombre + '.webp'
        IMAGEN_ROTATIVA.src = 'media/' + nombre + '.jpg'
        IMAGEN_ROTATIVA.alt = 'Equipación ' + kit.nombre + ', imagen ' + (currentIndex + 1)
        IMAGEN_ROTATIVA.style.opacity = '1'
    }, 0)
}

function nextImage() {
    currentIndex++
    if (currentIndex >= KITS[kitActual].imagenes.length) {
        currentIndex = 0
    }
    mostrarImagen()
}

function backImage() {
    currentIndex--
    if (currentIndex < 0) {
        currentIndex = KITS[kitActual].imagenes.length - 1
    }
    mostrarImagen()
}

nextButton.addEventListener('click', nextImage)
backButton.addEventListener('click', backImage)

/* ========== botones ========== */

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
startInterval()

/* ========== botonlike ========== */

const BTN_LIKE = document.getElementById('btn-like')
const AVISO_LIKE = document.getElementById('aviso-like')

let likes