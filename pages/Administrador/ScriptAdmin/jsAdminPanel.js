document.addEventListener("DOMContentLoaded", async () => {
  const mensajeElemento = document.getElementById("mensaje-admin");

  try {
    const respuesta = await fetch("http://localhost:8080/api/administrador/panel");
    const texto = await respuesta.text();
    mensajeElemento.textContent = texto;
  } catch (error) {
    console.error("Error al conectar con el backend:", error);
    mensajeElemento.textContent = "No se pudo conectar con el servidor.";
  }
});
