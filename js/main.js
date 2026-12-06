// ===== Configuración =====
// Escribe aquí tu número de WhatsApp: 52 + 10 dígitos, sin espacios ni signos.
// Ejemplo: "52" seguido de tus 10 dígitos, sin espacios
const NUMERO_WHATSAPP = "52XXXXXXXXXX";

function enlaceWhatsApp(mensaje) {
  return "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(mensaje);
}

// Todos los botones de WhatsApp llevan un mensaje listo para enviar
document.querySelectorAll("[data-whatsapp]").forEach(function (enlace) {
  enlace.href = enlaceWhatsApp(enlace.dataset.whatsapp);
  enlace.target = "_blank";
  enlace.rel = "noopener";
});

// Menú en celular
const botonMenu = document.querySelector(".menu-boton");
const menu = document.getElementById("menu");

botonMenu.addEventListener("click", function () {
  const abierto = menu.classList.toggle("abierto");
  botonMenu.setAttribute("aria-expanded", abierto);
  botonMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
});

menu.querySelectorAll("a").forEach(function (enlace) {
  enlace.addEventListener("click", function () {
    menu.classList.remove("abierto");
    botonMenu.setAttribute("aria-expanded", "false");
    botonMenu.setAttribute("aria-label", "Abrir menú");
  });
});

// Formulario de contacto: arma el mensaje y abre WhatsApp
document.getElementById("formulario").addEventListener("submit", function (evento) {
  evento.preventDefault();
  const nombre = this.nombre.value.trim();
  const necesidad = this.necesidad.value;
  const mensaje = this.mensaje.value.trim();

  let texto = "Hola, soy " + nombre + ". Quiero mi consulta gratis sobre: " + necesidad + ".";
  if (mensaje) texto += " " + mensaje;

  window.open(enlaceWhatsApp(texto), "_blank", "noopener");
});

// Año actual en el pie de página
document.getElementById("anio").textContent = new Date().getFullYear();
