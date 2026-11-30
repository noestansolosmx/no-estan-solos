// ===================================
// VIDEOS INFORMATIVOS
// NO ESTÁN SOLOS
// PANEL DERECHO
// ===================================

const videos = [
    { titulo: "La búsqueda de familiares en México", id: "bQwN0M9tIyk" },
    { titulo: "Historias de madres buscadoras", id: "DDcRASl04DU" }
];

function cargarVideos() {
    const contenedor = document.getElementById("listaVideos");
    if (!contenedor) return;

    contenedor.innerHTML = "";
    videos.forEach(video => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta";

        const titulo = document.createElement("h3");
        titulo.className = "nombre-video";
        titulo.textContent = video.titulo;

        const reproductor = document.createElement("iframe");
        reproductor.className = "video";
        reproductor.src = "https://www.youtube.com/embed/" + video.id;
        reproductor.title = video.titulo;
        reproductor.loading = "lazy";
        reproductor.referrerPolicy = "strict-origin-when-cross-origin";
        reproductor.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        reproductor.allowFullscreen = true;

        tarjeta.appendChild(titulo);
        tarjeta.appendChild(reproductor);
        contenedor.appendChild(tarjeta);
    });
}
