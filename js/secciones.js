document.addEventListener("DOMContentLoaded", () => {
    fetch("data/secciones.json")
        .then(response => response.json())
        .then(data => {
            cargarSeccion("novedades", data.novedades);
            cargarSeccion("masVendidos", data.masVendidos);
            cargarSeccion("noticias", data.noticias);
            cargarSeccion("eventos", data.eventos);
        })
        .catch(err => console.error("Error cargando secciones:", err));
});

function cargarSeccion(id, elementos) {
    const contenedor = document.querySelector(`#${id} .contenido`);
    if (!contenedor) return;

    elementos.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("item");
        div.innerHTML = `
            <img src="${item.imagen}" alt="${item.titulo}">
            <h3>${item.titulo}</h3>
            <p>${item.texto}</p>
        `;
        contenedor.appendChild(div);
    });
}
