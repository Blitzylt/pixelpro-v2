document.addEventListener("DOMContentLoaded", async () => {
    const tablaBody = document.querySelector("tbody");

    try {
        const respuesta = await fetch("http://localhost:8080/api/productos/listar");
        if (!respuesta.ok) throw new Error("Error al obtener productos");

        const productos = await respuesta.json();

        tablaBody.innerHTML = ""; // Limpia antes de agregar
        productos.forEach(prod => {
            const fila = `
        <tr>
          <td>${prod.nombre}</td>
          <td>${prod.descripcion}</td>
          <td>${prod.cantidad}</td>
          <td>S/. ${prod.precio}</td>
          <td><button class="btn btn-warning btn-sm">Editar</button></td>
          <td><button class="btn btn-danger btn-sm">Eliminar</button></td>
        </tr>
      `;
            tablaBody.innerHTML += fila;
        });
    } catch (error) {
        console.error("Error:", error);
        tablaBody.innerHTML = `<tr><td colspan="6">No se pudieron cargar los productos</td></tr>`;
    }
});
