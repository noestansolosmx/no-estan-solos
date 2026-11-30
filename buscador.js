// ===================================
// BUSCADOR GENERAL
// NO ESTÁN SOLOS
// ===================================

function buscar() {
    const campo = document.getElementById("buscador");
    const lista = document.getElementById("listaResultados");
    const cantidad = document.getElementById("cantidadResultados");
    if (!campo || !lista || !cantidad) return;

    const consulta = campo.value.trim().toLowerCase();
    if (consulta === "") {
        alert("Escribe algo para buscar.");
        campo.focus();
        return;
    }

    lista.innerHTML = "";
    let encontrados = 0;

    document.querySelectorAll(".seccion").forEach(seccion => {
        if (seccion.id === "resultados") return;
        if (seccion.innerText.toLowerCase().includes(consulta)) {
            encontrados++;

            const tarjeta = document.createElement("div");
            tarjeta.className = "resultado";

            const titulo = document.createElement("h3");
            titulo.textContent = seccion.querySelector("h2")?.textContent || "Información";

            const descripcion = document.createElement("p");
            const textoOriginal = seccion.innerText.replace(/\s+/g, " ").trim();
            descripcion.textContent = textoOriginal.length > 250
                ? textoOriginal.substring(0, 250) + "..."
                : textoOriginal;

            const boton = document.createElement("button");
            boton.className = "boton";
            boton.textContent = "VER INFORMACIÓN";
            boton.onclick = function() { mostrarSeccion(seccion.id); };

            tarjeta.appendChild(titulo);
            tarjeta.appendChild(descripcion);
            tarjeta.appendChild(boton);
            lista.appendChild(tarjeta);
        }
    });

    cantidad.textContent = "Resultados encontrados: " + encontrados;
    if (encontrados === 0) {
        const mensaje = document.createElement("p");
        mensaje.textContent = "No se encontró información relacionada con tu búsqueda.";
        lista.appendChild(mensaje);
    }
    mostrarSeccion("resultados");
}

function iniciarBuscador() {
    const campo = document.getElementById("buscador");
    if (!campo || campo.dataset.iniciado === "true") return;
    campo.dataset.iniciado = "true";

    campo.addEventListener("keydown", function(event) {
        if (event.key === "Enter") buscar();
    });
}
