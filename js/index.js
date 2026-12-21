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

let imagesLocal = [
    /* ========== local ========== */
    'camisa_titular_frente.jpg',
    'camisa_titular_trasera.jpg',
    'equipo_titular_completo.jpg'
]

let imagesAlterna = [
    /* ========== alterna ========== */
    'camisa_alterna_frente.jpg',
    'camisa_alterna_trasera.jpg',
    'equipo_alterno_completo.jpg'
]

let imagesTercera = [
    /* ========== tercera ========== */
    'camisa_tercera_frente.jpg',
    'camisa_tercera_trasera.jpg',
    'equipo_tercero_completo.jpg'
]

let currentIndex = 0
let animInterval
let nextButton = document.getElementById('next')
let backButton = document.getElementById('back')

const TIMER = 2000
const IMAGEN_ROTATIVA = document.getElementById('imagen-rotativa')

function nextImage() {
    IMAGEN_ROTATIVA.style.opacity = '0'
    setTimeout(() => { 
        currentIndex++
        if (currentIndex >= images.length) {
            currentIndex = 0
        }
        IMAGEN_ROTATIVA.src = images[currentIndex]
        IMAGEN_ROTATIVA.style.opacity = '100%'
    }, 300)
}

function backImage() {
    IMAGEN_ROTATIVA.style.opacity = '0'
    setTimeout(() => { 
        currentIndex--
        if (currentIndex < 0) {
            currentIndex = images.length - 1
        }
        IMAGEN_ROTATIVA.src = images[currentIndex]
        IMAGEN_ROTATIVA.style.opacity = '100%'
    }, 300)
}

nextButton.addEventListener('click', nextImage)
backButton.addEventListener('click', backImage)

IMAGEN_ROTATIVA.addEventListener('mouseenter', stopInterval)
IMAGEN_ROTATIVA.addEventListener('mouseenter', startInterval)