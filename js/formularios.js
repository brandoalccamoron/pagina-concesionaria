/* =========================================================
   Formularios: contacto y prueba de manejo
   Validación en el navegador + guardado local de solicitudes
   ========================================================= */

const CLAVE_SOLICITUDES = "aurora_solicitudes";

/* ---------- Helpers de validación ---------- */
const esEmail = (valor) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(valor.trim());
const esTelefono = (valor) => valor.replace(/[^\d]/g, "").length >= 7;

function mostrarError(form, campo, mensaje) {
  const slot = form.querySelector(`[data-error="${campo}"]`);
  if (slot) slot.textContent = mensaje || "";
  const input = form.elements[campo];
  if (input) input.setAttribute("aria-invalid", mensaje ? "true" : "false");
}

function limpiarErrores(form) {
  form.querySelectorAll(".error").forEach((e) => (e.textContent = ""));
  form.querySelectorAll("[aria-invalid]").forEach((e) => e.removeAttribute("aria-invalid"));
}

function guardarSolicitud(tipo, datos) {
  let lista = [];
  try {
    lista = JSON.parse(localStorage.getItem(CLAVE_SOLICITUDES) || "[]");
    lista.push({ tipo, fecha: new Date().toISOString(), ...datos });
    localStorage.setItem(CLAVE_SOLICITUDES, JSON.stringify(lista));
  } catch {
    // localStorage puede no estar disponible (modo privado o file://)
    console.warn("No se pudo guardar la solicitud en localStorage.");
  }
}

function fechaLarga(iso) {
  if (!iso) return "Sin seleccionar";
  const [a, m, d] = iso.split("-").map(Number);
  const fecha = new Date(a, m - 1, d);
  return fecha.toLocaleDateString("es-MX", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

/* ---------- Validación genérica ---------- */
function validarContacto(form) {
  limpiarErrores(form);
  let ok = true;
  const d = Object.fromEntries(new FormData(form).entries());

  if (!d.nombre || d.nombre.trim().length < 3) {
    mostrarError(form, "nombre", "Escribe tu nombre completo.");
    ok = false;
  }
  if (!esTelefono(d.telefono || "")) {
    mostrarError(form, "telefono", "Ingresa un teléfono válido (mín. 7 dígitos).");
    ok = false;
  }
  if (!esEmail(d.email || "")) {
    mostrarError(form, "email", "Ingresa un correo electrónico válido.");
    ok = false;
  }
  if (!d.mensaje || d.mensaje.trim().length < 10) {
    mostrarError(form, "mensaje", "Cuéntanos un poco más (mínimo 10 caracteres).");
    ok = false;
  }
  if (!form.elements.privacidad.checked) {
    mostrarError(form, "privacidad", "Debes aceptar la política de privacidad.");
    ok = false;
  }
  return ok;
}

function validarPrueba(form) {
  limpiarErrores(form);
  let ok = true;
  const d = Object.fromEntries(new FormData(form).entries());

  if (!d.nombre || d.nombre.trim().length < 3) {
    mostrarError(form, "nombre", "Escribe tu nombre completo.");
    ok = false;
  }
  if (!esTelefono(d.telefono || "")) {
    mostrarError(form, "telefono", "Ingresa un teléfono válido (mín. 7 dígitos).");
    ok = false;
  }
  if (!esEmail(d.email || "")) {
    mostrarError(form, "email", "Ingresa un correo electrónico válido.");
    ok = false;
  }
  if (!d.vehiculo) {
    mostrarError(form, "vehiculo", "Selecciona el vehículo que quieres probar.");
    ok = false;
  }
  if (!d.fecha) {
    mostrarError(form, "fecha", "Selecciona una fecha.");
    ok = false;
  } else {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const [a, m, dia] = d.fecha.split("-").map(Number);
    const elegida = new Date(a, m - 1, dia);
    if (elegida < hoy) {
      mostrarError(form, "fecha", "La fecha debe ser hoy o posterior.");
      ok = false;
    } else if (elegida.getDay() === 0) {
      mostrarError(form, "fecha", "Los domingos no abrimos. Elige otro día.");
      ok = false;
    }
  }
  if (!d.hora) {
    mostrarError(form, "hora", "Selecciona una hora.");
    ok = false;
  }
  if (!form.elements.licencia.checked) {
    mostrarError(form, "licencia", "Necesitamos confirmar que tienes licencia vigente.");
    ok = false;
  }
  if (!form.elements.privacidad.checked) {
    mostrarError(form, "privacidad", "Debes aceptar la política de privacidad.");
    ok = false;
  }
  return ok;
}

function confirmarBoton(btn, textoOriginal) {
  btn.disabled = true;
  btn.textContent = "Enviando…";
  setTimeout(() => {
    btn.disabled = false;
    btn.textContent = textoOriginal;
  }, 1200);
}

/* ---------- Página: contacto ---------- */
function initContacto() {
  const form = document.getElementById("form-contacto");
  if (!form) return;

  const info = window.INFO_CONCESIONARIA;

  /* Si viene ?vehiculo=ID, precargar el mensaje */
  const idVehiculo = new URLSearchParams(location.search).get("vehiculo");
  const v = getVehiculo(idVehiculo);
  if (v) {
    form.elements.asunto.value = "Información de un vehículo";
    form.elements.mensaje.value = `Hola, me interesa el ${v.marca} ${v.modelo} ${v.anio} (${v.version}) publicado en ${fmtPrecio(v.precio)}. ¿Podrían darme más información?`;
  }

  form.addEventListener("input", (e) => {
    if (e.target.name) mostrarError(form, e.target.name, "");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validarContacto(form)) {
      form.querySelector("[aria-invalid='true']")?.focus();
      mostrarToast("Revisa los campos marcados.", "error");
      return;
    }

    const btn = form.querySelector("button[type='submit']");
    const original = btn.textContent;
    confirmarBoton(btn, original);

    const datos = Object.fromEntries(new FormData(form).entries());
    guardarSolicitud("contacto", datos);

    form.reset();
    mostrarError(form, "privacidad", "");
    mostrarToast(`¡Gracias ${datos.nombre.split(" ")[0]}! Te contactaremos pronto.`);

    console.log("Nueva solicitud de contacto:", { ...datos, agencia: info?.nombre });
  });
}

/* ---------- Página: prueba de manejo ---------- */
function initPrueba() {
  const form = document.getElementById("form-prueba");
  if (!form) return;

  const vehiculos = window.VEHICULOS || [];
  const select = form.elements.vehiculo;

  /* Llenar el select con todos los vehículos */
  vehiculos.forEach((v) => {
    const opt = document.createElement("option");
    opt.value = v.id;
    opt.textContent = `${v.marca} ${v.modelo} ${v.anio} · ${v.version} · ${fmtPrecio(v.precio)}`;
    select.appendChild(opt);
  });

  /* Preseleccionar si viene ?vehiculo=ID */
  const idVehiculo = new URLSearchParams(location.search).get("vehiculo");
  if (idVehiculo && getVehiculo(idVehiculo)) select.value = idVehiculo;

  /* Fecha mínima = hoy */
  const hoy = new Date();
  const iso = hoy.toISOString().split("T")[0];
  form.elements.fecha.min = iso;

  /* Resumen en vivo */
  const rVeh = document.getElementById("r-vehiculo");
  const rFecha = document.getElementById("r-fecha");
  const rHora = document.getElementById("r-hora");

  function actualizarResumen() {
    const v = getVehiculo(select.value);
    rVeh.textContent = v ? `${v.marca} ${v.modelo} ${v.anio}` : "Sin seleccionar";
    rFecha.textContent = fechaLarga(form.elements.fecha.value);
    rHora.textContent = form.elements.hora.value || "Sin seleccionar";
  }

  ["change", "input"].forEach((ev) => {
    form.addEventListener(ev, (e) => {
      if (["vehiculo", "fecha", "hora"].includes(e.target.name)) actualizarResumen();
      if (e.target.name) mostrarError(form, e.target.name, "");
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validarPrueba(form)) {
      form.querySelector("[aria-invalid='true']")?.focus();
      mostrarToast("Revisa los campos marcados.", "error");
      return;
    }

    const btn = form.querySelector("button[type='submit']");
    const original = btn.textContent;
    confirmarBoton(btn, original);

    const datos = Object.fromEntries(new FormData(form).entries());
    const v = getVehiculo(datos.vehiculo);
    const registro = {
      ...datos,
      vehiculo: v ? `${v.marca} ${v.modelo} ${v.anio} (${v.version})` : datos.vehiculo
    };
    guardarSolicitud("prueba-manejo", registro);

    mostrarToast(`¡Cita solicitada para el ${fechaLarga(datos.fecha)} a las ${datos.hora}!`);

    form.reset();
    limpiarErrores(form);
    actualizarResumen();

    setTimeout(() => {
      location.href = "catalogo.html";
    }, 2200);
  });

  actualizarResumen();
}

/* ---------- Arranque ---------- */
function initPagina() {
  initContacto();
  initPrueba();
}
