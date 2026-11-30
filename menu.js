
// ===================================
// MENU Y FUNCIONES GENERALES
// NO ESTÁN SOLOS
// ===================================

function mostrarSeccion(id, boton) {
    const seccion = document.getElementById(id);
    if (!seccion) return;

    document.querySelectorAll(".seccion").forEach(item => item.classList.remove("activa"));
    seccion.classList.add("activa");

    document.querySelectorAll(".menu button").forEach(item => item.classList.remove("activo"));
    if (boton) boton.classList.add("activo");

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function buscarOficial() {
    const nombre = document.getElementById("nombreCaso")?.value.trim() || "";
    const lugar = document.getElementById("lugarCaso")?.value.trim() || "";

    if (!nombre && !lugar) {
        alert("Escribe el nombre o el lugar de desaparición.");
        return;
    }

    alert("Se abrirá el Registro Nacional. Utiliza los datos que escribiste para realizar tu consulta.");
    window.open("https://versionpublicarnpdno.segob.gob.mx/", "_blank", "noopener,noreferrer");
}

function iniciarFormularioContacto() {
    const formulario = document.getElementById("formularioContacto");
    if (!formulario || formulario.dataset.iniciado === "true") return;
    formulario.dataset.iniciado = "true";

    formulario.addEventListener("submit", function(event) {
        event.preventDefault();

        const nombre = document.getElementById("contactoNombre").value.trim();
        const correo = document.getElementById("contactoCorreo").value.trim();
        const mensaje = document.getElementById("contactoMensaje").value.trim();
        const estado = document.getElementById("estadoFormulario");

        if (!nombre || !correo || !mensaje) {
            alert("Completa todos los campos.");
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
            alert("Escribe un correo electrónico válido.");
            return;
        }

        estado.textContent = "Tus datos fueron validados. El formulario todavía necesita conectarse a un servicio de envío para recibir mensajes.";
        formulario.reset();
    });
}
