document.addEventListener("DOMContentLoaded", async () => {
    const tablaBody = document.querySelector("tbody");

    // 🔹 Cargar los productos desde el backend
    async function cargarProductos() {
        try {
            const response = await fetch("http://localhost:8080/api/productos/listar");
            const productos = await response.json();

            tablaBody.innerHTML = ""; // Limpia antes de agregar
            productos.forEach(prod => {
                const fila = `
                    <tr>
                        <td>${prod.nombre}</td>
                        <td>${prod.descripcion}</td>
                        <td>${prod.cantidad}</td>
                        <td>S/. ${prod.precio}</td>
                        <td>
                            <a class="btn btn-warning btn-sm" href="editarProductoAdmin.html?id=${prod.id}">
                                Editar
                            </a>
                        </td>
                        <td>
                            <button class="btn btn-danger btn-sm" data-id="${prod.id}">
                                Eliminar
                            </button>
                        </td>
                    </tr>
                `;
                tablaBody.innerHTML += fila;
            });

            // Asigna los eventos de eliminación después de renderizar
            document.querySelectorAll(".btn-danger").forEach(btn => {
                btn.addEventListener("click", async (e) => {
                    const id = e.target.getAttribute("data-id");
                    eliminarProducto(id);
                });
            });

        } catch (error) {
            console.error("❌ Error al cargar los productos:", error);
        }
    }

    // 🔹 Función para eliminar producto
    async function eliminarProducto(id) {
        const confirmar = confirm("¿Seguro que deseas eliminar este producto?");
        if (!confirmar) return;

        try {
            const response = await fetch(`http://localhost:8080/api/productos/eliminar/${id}`, {
                method: "DELETE",
            });

            if (response.ok) {
                alert("✅ Producto eliminado correctamente.");
                cargarProductos(); // Recargar tabla
            } else {
                alert("Error al eliminar el producto.");
            }
        } catch (error) {
            console.error("Error al eliminar el producto:", error);
        }
    }

    // Cargar productos al iniciar
    cargarProductos();
});