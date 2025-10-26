// --- Cargar datos del producto cuando se abre la página ---
document.addEventListener("DOMContentLoaded", async () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (!id) {
        mostrarAlerta("danger", "No se proporcionó un ID de producto.");
        return;
    }

    try {
        const response = await fetch(`http://localhost:8080/api/productos/editar/${id}`);
        if (!response.ok) throw new Error("No se pudo cargar el producto");

        const producto = await response.json();

        // Llenar el formulario con los datos actuales
        document.getElementById("id").value = producto.id;
        document.getElementById("nombre").value = producto.nombre;
        document.getElementById("descripcion").value = producto.descripcion;
        document.getElementById("precio").value = producto.precio;
        document.getElementById("cantidad").value = producto.cantidad;

    } catch (error) {
        console.error("Error al cargar producto:", error);
        mostrarAlerta("danger", "Error al cargar los datos del producto.");
    }
});

// --- Enviar la actualización ---
document.getElementById("btnActualizar").addEventListener("click", async () => {
    const id = document.getElementById("id").value;
    const formData = new FormData();
    formData.append("nombre", document.getElementById("nombre").value);
    formData.append("descripcion", document.getElementById("descripcion").value);
    formData.append("precio", document.getElementById("precio").value);
    formData.append("cantidad", document.getElementById("cantidad").value);

    const fileInput = document.getElementById("img");
    if (fileInput.files.length > 0) {
        formData.append("img", fileInput.files[0]);
    }

    try {
        const response = await fetch(`http://localhost:8080/api/productos/actualizar/${id}`, {
            method: "PUT",
            body: formData,
        });

        if (!response.ok) throw new Error("Error al actualizar producto");
        const texto = await response.text();

        mostrarAlerta("success", texto);

    } catch (error) {
        console.error("Error al actualizar producto:", error);
        mostrarAlerta("danger", "Error al conectar con el servidor.");
    }
});

// --- Función para mostrar alertas Bootstrap ---
function mostrarAlerta(tipo, mensaje) {
    const contenedor = document.querySelector(".card-body");
    const alerta = document.createElement("div");
    alerta.className = `alert alert-${tipo} alert-dismissible fade show mt-3`;
    alerta.innerHTML = `
    ${mensaje}
    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
  `;
    contenedor.appendChild(alerta);
}
