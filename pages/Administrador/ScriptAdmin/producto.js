document.getElementById("btnGuardar").addEventListener("click", async () => {
    const formData = new FormData();
    formData.append("nombre", document.getElementById("nombre").value);
    formData.append("descripcion", document.getElementById("descripcion").value);
    formData.append("cantidad", document.getElementById("cantidad").value);
    formData.append("precio", document.getElementById("precio").value);

    const fileInput = document.getElementById("img");
    if (fileInput.files.length > 0) {
        formData.append("img", fileInput.files[0]);
    }

    try {
        const response = await fetch("http://localhost:8080/api/productos/crear", {
            method: "POST",
            body: formData,
        });

        const texto = await response.text();

        // Mostrar alerta Bootstrap
        mostrarAlerta("success", texto);
        document.getElementById("formProducto").reset();

    } catch (error) {
        console.error("❌ Error al guardar el producto:", error);
        mostrarAlerta("danger", "Error al conectar con el servidor.");
    }
});

// Función para mostrar alertas de Bootstrap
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