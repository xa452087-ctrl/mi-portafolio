// Funcionalidad 1: cambiar entre modo claro y modo oscuro
function cambiarModo() {
  document.body.classList.toggle("modo-oscuro");
}


// Funcionalidad 2: mostrar un mensaje al hacer clic
function mostrarMensaje() {
  document.getElementById("mensaje").textContent =
    "¡Hola! Gracias por visitar mi portafolio 💗";
}


// Mensaje en la consola para comprobar que JavaScript está funcionando
console.log("Portafolio de Ximena cargado correctamente");