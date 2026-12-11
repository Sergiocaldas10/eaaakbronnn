const button = document.querySelector("#demo");
const message = document.querySelector("#message");

button.addEventListener("click", () => {
  message.textContent = "¡La interacción funciona! Ya tienes una base para tu proyecto.";
});

document.querySelector("#year").textContent = new Date().getFullYear();
