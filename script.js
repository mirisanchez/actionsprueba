const saludoBtn = document.getElementById("saludoBtn");
const mensaje = document.getElementById("mensaje");

saludoBtn.addEventListener("click", () => {
  const hora = new Date().toLocaleTimeString("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
  });

  mensaje.textContent = `Gracias por hacer clic. Hora actual: ${hora}`;
});
