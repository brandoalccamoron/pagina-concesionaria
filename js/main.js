/* =========================================================
   Automotriz Aurora — JavaScript compartido
   ========================================================= */

/* ---------- Utilidades ---------- */
const fmtPrecio = (n) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(n);

const fmtNumero = (n) => new Intl.NumberFormat("es-MX").format(n);

const fmtKm = (km) => (km === 0 ? "0 km · A estrenar" : `${fmtNumero(km)} km`);

const getVehiculo = (id) =>
  (window.VEHICULOS || []).find((v) => Number(v.id) === Number(id));

/* ---------- Navegación móvil ---------- */
function initNav() {
  const toggle = document.querySelector(".nav__toggle");
  const links = document.querySelector(".nav__links");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const abierto = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(abierto));
  });

  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* ---------- Marcar enlace activo ---------- */
function initActiveLink() {
  const pagina = document.body.dataset.pagina;
  if (!pagina) return;
  document.querySelectorAll(".nav__links a[data-nav]").forEach((a) => {
    if (a.dataset.nav === pagina) a.classList.add("is-active");
  });
}

/* ---------- Tarjeta de vehículo ---------- */
function crearTarjeta(v) {
  const badges = [
    `<span class="badge badge--${v.condicion.toLowerCase()}">${v.condicion}</span>`,
    v.destacado ? `<span class="badge badge--destacado">Destacado</span>` : ""
  ].join("");

  return `
    <article class="card">
      <a class="card__media" href="vehiculo.html?id=${v.id}" aria-label="Ver ${v.marca} ${v.modelo}">
        <img src="${v.imagen}" alt="${v.marca} ${v.modelo} ${v.anio}" loading="lazy" width="800" height="500">
        <div class="card__badges">${badges}</div>
      </a>
      <div class="card__body">
        <span class="card__brand">${v.marca}</span>
        <h3 class="card__title">${v.modelo} <span class="card__version">${v.anio}</span></h3>
        <p class="card__version">${v.version}</p>
        <ul class="card__specs">
          <li>${fmtKm(v.km)}</li>
          <li>${v.transmision}</li>
          <li>${v.combustible}</li>
          <li>${v.traccion}</li>
        </ul>
        <div class="card__foot">
          <div class="card__price">
            <small>Precio</small>
            ${fmtPrecio(v.precio)}
          </div>
          <a class="card__link" href="vehiculo.html?id=${v.id}">Ver más</a>
        </div>
      </div>
    </article>`;
}

function renderVehiculos(contenedor, lista) {
  if (!contenedor) return;
  contenedor.innerHTML = lista.map(crearTarjeta).join("");
}

/* ---------- Toast ---------- */
let toastTimer = null;
function mostrarToast(mensaje, tipo = "ok") {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.classList.toggle("toast--error", tipo === "error");
  toast.textContent = mensaje;
  requestAnimationFrame(() => toast.classList.add("is-visible"));

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 4200);
}

/* ---------- Año del footer ---------- */
function initAnio() {
  document.querySelectorAll("[data-anio]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

/* ---------- Datos de contacto en el footer ---------- */
function initInfoContacto() {
  const info = window.INFO_CONCESIONARIA;
  if (!info) return;
  document.querySelectorAll("[data-info='telefono']").forEach((el) => {
    el.textContent = info.telefono;
    if (el.tagName === "A") el.href = "tel:" + info.telefono.replace(/[^\d+]/g, "");
  });
  document.querySelectorAll("[data-info='email']").forEach((el) => {
    el.textContent = info.email;
    if (el.tagName === "A") el.href = "mailto:" + info.email;
  });
  document.querySelectorAll("[data-info='direccion']").forEach((el) => {
    el.textContent = info.direccion;
  });
  document.querySelectorAll("[data-info='horario']").forEach((el) => {
    el.textContent = info.horario;
  });
}

/* ---------- Arranque global ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initActiveLink();
  initAnio();
  initInfoContacto();

  if (typeof initPagina === "function") initPagina();
});
