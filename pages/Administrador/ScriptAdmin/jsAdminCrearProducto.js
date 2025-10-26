document.getElementById("btnGuardar").addEventListener("click", async () => {
    const nombre = document.getElementById("nombre").value.trim();
    const descripcion = document.getElementById("descripcion").value.trim();
    const cantidad = document.getElementById("cantidad").value.trim();
    const precio = document.getElementById("precio").value.trim();
    const fileInput = document.getElementById("img");

    // Validación de campos vacíos
    if (!nombre || !descripcion || !cantidad || !precio) {
        mostrarAlerta("warning", "Por favor, completa todos los campos antes de guardar.");
        return;
    }

    // Validación adicional (ejemplo: campos numéricos)
    if (isNaN(cantidad) || cantidad <= 0) {
        mostrarAlerta("warning", "La cantidad debe ser un número mayor a 0.");
        return;
    }
    if (isNaN(precio) || precio <= 0) {
        mostrarAlerta("warning", "El precio debe ser un número mayor a 0.");
        return;
    }

    const formData = new FormData();
    formData.append("nombre", nombre);
    formData.append("descripcion", descripcion);
    formData.append("cantidad", cantidad);
    formData.append("precio", precio);

    if (fileInput.files.length > 0) {
        formData.append("img", fileInput.files[0]);
    }

    try {
        const response = await fetch("http://localhost:8080/api/productos/crear", {
            method: "POST",
            body: formData,
        });

        const texto = await response.text();

        if (response.ok) {
            mostrarAlerta("success", `${texto}`);
            document.getElementById("formProducto").reset();
        } else {
            mostrarAlerta("danger", `Error: ${texto}`);
        }
    } catch (error) {
        console.error("Error al guardar el producto:", error);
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

    // Eliminar la alerta automáticamente después de 4 segundos
    setTimeout(() => alerta.remove(), 4000);
}
