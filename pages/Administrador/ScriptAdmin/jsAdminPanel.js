/*document.addEventListener("DOMContentLoaded", async () => {
  const mensajeElemento = document.getElementById("mensaje-admin");

  try {
    const respuesta = await fetch("http://localhost:8080/api/administrador/panel");
    const texto = await respuesta.text();
    mensajeElemento.textContent = texto;
  } catch (error) {
    console.error("Error al conectar con el backend:", error);
    mensajeElemento.textContent = "No se pudo conectar con el servidor.";
  }
});*/

/*

document.addEventListener("DOMContentLoaded", async () => {
  const contenedor = document.getElementById("listaProductos");

  try {
    const response = await fetch("http://localhost:8080/api/productos/listar");
    if (!response.ok) throw new Error("Error al obtener productos");
    const productos = await response.json();

    // Si no hay productos
    if (productos.length === 0) {
      contenedor.innerHTML = `
        <div class="col-12 text-center mt-5">
          <p class="text-muted">No hay productos disponibles aún.</p>
        </div>
      `;
      return;
    }

    // Renderizar productos dinámicamente
    contenedor.innerHTML = productos.map(p => `
      <div class="col-12 col-sm-6 col-md-4 col-lg-3 producto">
        <div class="card h-100 shadow-sm border-0">
          <img src="http://localhost:8080/uploads/${p.img}" 
               class="card-img-top" alt="${p.nombre}" />
          <div class="card-body text-center">
            <h6 class="card-title">${p.nombre}</h6>
            <p class="text-primary fw-bold">S/.${parseFloat(p.precio).toFixed(2)}</p>
            <a href="#" class="btn btn-outline-primary btn-sm" 
               data-descripcion="${p.descripcion}">
               Ver Detalles
            </a>
          </div>
        </div>
      </div>
    `).join("");

  } catch (error) {
    console.error("❌ Error:", error);
    contenedor.innerHTML = `
      <div class="col-12 text-center mt-5">
        <p class="text-danger">Error al cargar los productos.</p>
      </div>
    `;
  }
});
*/

//Añadir hovered de la clase para seleccionar item creo que dice eso xd

let list = document.querySelectorAll(".navigation li");

function activeLink() {
  list.forEach((item) => {
    item.classList.remove("hovered");
  });
  this.classList.add("hovered");
}

list.forEach(item => item.addEventListener("mouseover", activeLink));

//-----------------Menu togle--------------------//

let toggle = document.querySelector(".toggle");
let navigation = document.querySelector(".navigation");
let main = document.querySelector(".main")

toggle.onclick = function () {
  navigation.classList.toggle("active");
  main.classList.toggle("active");
}

