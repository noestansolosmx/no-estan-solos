// ===================================
// CARRUSEL DE FRASES MOTIVADORAS
// NO ESTÁN SOLOS
// ===================================

const frases = [
    "Mientras exista memoria, nadie será olvidado.",
    "Cada persona tiene una historia y merece ser encontrada.",
    "La búsqueda continúa mientras exista esperanza.",
    "Detrás de cada nombre hay una familia que espera respuestas.",
    "Recordar también es una forma de luchar.",
    "Ninguna familia debería buscar sola.",
    "Cada persona desaparecida importa."
];

let indiceFrase = 0;
let intervaloFrases = null;

function mostrarFrase() {
    const elemento = document.getElementById("fraseActual");
    if (!elemento) return;

    elemento.classList.remove("frase-activa");
    elemento.textContent = frases[indiceFrase];
    void elemento.offsetWidth;
    elemento.classList.add("frase-activa");
}

function cambiarFrase(direccion) {
    indiceFrase += direccion;
    if (indiceFrase >= frases.length) indiceFrase = 0;
    if (indiceFrase < 0) indiceFrase = frases.length - 1;
    mostrarFrase();
}

function iniciarFrases() {
    mostrarFrase();
    if (intervaloFrases) clearInterval(intervaloFrases);
    intervaloFrases = setInterval(function() { cambiarFrase(1); }, 5000);
}
