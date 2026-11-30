// ===================================
// RELOJ Y FECHA ACTUAL
// NO ESTÁN SOLOS
// ===================================

let intervaloReloj = null;

function actualizarReloj() {
    const ahora = new Date();
    const hora = document.getElementById("hora");
    const fecha = document.getElementById("fecha");
    const anio = document.getElementById("anio");

    if (hora) {
        hora.textContent = ahora.toLocaleTimeString("es-MX", {
            hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
        });
    }
    if (fecha) {
        fecha.textContent = ahora.toLocaleDateString("es-MX", {
            weekday: "long", year: "numeric", month: "long", day: "numeric"
        });
    }
    if (anio) anio.textContent = ahora.getFullYear();
}

function iniciarReloj() {
    actualizarReloj();
    if (intervaloReloj) clearInterval(intervaloReloj);
    intervaloReloj = setInterval(actualizarReloj, 1000);
}
