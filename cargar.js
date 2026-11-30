// ===================================
// CARGA DE LAS PARTES HTML
// NO ESTÁN SOLOS
// ===================================

async function cargarParte(id, archivo) {
    const contenedor = document.getElementById(id);
    if (!contenedor) throw new Error("No se encontró el espacio: " + id);

    const respuesta = await fetch(archivo);
    if (!respuesta.ok) throw new Error("No se pudo cargar " + archivo);

    // Reemplaza el espacio por el elemento HTML original.
    // Así se conserva la estructura y los selectores CSS existentes.
    contenedor.outerHTML = await respuesta.text();
}

async function cargarPagina() {
    try {
        await Promise.all([
            cargarParte("encabezado", "encabezado.html"),
            cargarParte("buscador", "buscador.html"),
            cargarParte("menu", "menu.html"),
            cargarParte("contenido", "contenido.html"),
            cargarParte("panel", "panel.html"),
            cargarParte("pie", "pie.html")
        ]);

        // Iniciar las funciones DESPUÉS de insertar el HTML.
        if (typeof iniciarFormularioContacto === "function") iniciarFormularioContacto();
        if (typeof iniciarBuscador === "function") iniciarBuscador();
        if (typeof iniciarReloj === "function") iniciarReloj();
        if (typeof cargarVideos === "function") cargarVideos();
        if (typeof iniciarFrases === "function") iniciarFrases();

    } catch (error) {
        console.error("Error al cargar la página:", error);
        alert("No se pudieron cargar algunas partes. Abre el proyecto con Live Server y verifica que todos los archivos estén en la misma carpeta.");
    }
}

cargarPagina();
