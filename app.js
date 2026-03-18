console.log("JS conectado correctamente");

// Seleccionamos el formulario
const formulario = document.querySelector("#contacto form");

formulario.addEventListener("submit", (event) => {
  event.preventDefault();

  const errorFormulario = formulario.querySelector("#error-formulario");
  const botonEnviar = formulario.querySelector("button");

  const textoOriginal = botonEnviar.textContent;

  const nombre = formulario.querySelector("#nombre").value.trim();
  const email = formulario.querySelector("#email").value.trim();
  const mensaje = formulario.querySelector("#mensaje").value.trim();

  // Validación
  if (nombre === "" || email === "" || mensaje === "") {
    errorFormulario.textContent = "Faltan campos obligatorios";
    return;
  }

  // Si todo está correcto, limpiamos error
  errorFormulario.textContent = "";

  botonEnviar.textContent = "Enviando...";
  botonEnviar.disabled = true;

  setTimeout(() => {
    botonEnviar.textContent = "Enviado";

    setTimeout(() => {
      botonEnviar.textContent = textoOriginal;
      botonEnviar.disabled = false;
      formulario.reset(); // Limpia los campos
    }, 1000);

  }, 1000);
});


const body = document.querySelector("#body");
const btnCambiarFondo = document.querySelector("#btn-cambiar-fondo");
const contadorCambiosEl = document.querySelector("#contador-cambios");
const mensajeCambios = document.querySelector("#mensaje-cambios");

function revisarCambiosContador() {
  if (contadorCambios >= 20) {
    btnCambiarFondo.disabled = true;
    mensajeCambios.textContent = "¡Has alcanzado el límite de cambios!";
  } else if (contadorCambios >= 10) {
    btnCambiarFondo.disabled = false;
    mensajeCambios.textContent = "¡Cuidado! Estás cerca del límite de cambios.";
  } else {
    btnCambiarFondo.disabled = false;
    mensajeCambios.textContent = "";
  }
}

// Estado del contador (persistente)
const guardado = localStorage.getItem("contadorCambios");
let contadorCambios = guardado !== null ? Number(guardado) : 0;

// Estado del modo oscuro (persistente)
const modoOscuro = localStorage.getItem("modoOscuro");
if (modoOscuro === "true") {
  body.classList.add("modo-oscuro");
  btnCambiarFondo.textContent = "Modo claro";
} else {
  body.classList.remove("modo-oscuro");
  btnCambiarFondo.textContent = "Modo oscuro";
}


// Pintamos el estado inicial en el DOM
contadorCambiosEl.textContent = `Has cambiado el fondo ${contadorCambios} veces`;

// Restauramos también el mensaje y el estado del botón al cargar
revisarCambiosContador();

// Evento para cambiar el fondo

btnCambiarFondo.addEventListener("click", () => {
  contadorCambios++;
  console.log("Cambios realizados:", contadorCambios);

  revisarCambiosContador();

  // Persistimos el nuevo valor
  localStorage.setItem("contadorCambios", String(contadorCambios));

  // Actualizamos el DOM
  contadorCambiosEl.textContent = `Has cambiado el fondo ${contadorCambios} veces`;

  // Cambiamos el fondo
  body.classList.toggle("modo-oscuro");

  // Guardamos el estado del modo oscuro
  if (body.classList.contains("modo-oscuro")) {
    localStorage.setItem("modoOscuro", "true");
  } else {
    localStorage.removeItem("modoOscuro");
  }

  // Cambiamos el texto del botón
  if (body.classList.contains("modo-oscuro")) {
    btnCambiarFondo.textContent = "Modo claro";
  } else {
    btnCambiarFondo.textContent = "Modo oscuro";
  }
});


// Botón para resetear el contador
const btnResetContador = document.querySelector("#btn-reset-contador");
const contadorResetEl = document.querySelector("#contador-reset");
let contadorReset = Number(localStorage.getItem("contadorReset")) || 0;
contadorResetEl.textContent = `Contador reseteado ${contadorReset} veces`;

btnResetContador.addEventListener("click", () => {
  contadorReset++;
  contadorResetEl.textContent = `Contador reseteado ${contadorReset} veces`;
  localStorage.setItem("contadorReset", String(contadorReset));

  contadorCambios = 0;
  localStorage.removeItem("contadorCambios");
  contadorCambiosEl.textContent = `Has cambiado el fondo ${contadorCambios} veces`;
  body.classList.remove("modo-oscuro");
  btnCambiarFondo.textContent = "Modo oscuro";
  localStorage.removeItem("modoOscuro");
  mensajeCambios.textContent = "";
  btnCambiarFondo.disabled = false;
});