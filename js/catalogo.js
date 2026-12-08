/* =========================================================
   Catálogo con filtros
   ========================================================= */

function initPagina() {
  const vehiculos = window.VEHICULOS || [];

  const contenedor = document.getElementById("resultados");
  const sinResultados = document.getElementById("sin-resultados");
  const contador = document.getElementById("contador");
  const ordenar = document.getElementById("f-ordenar");
  const buscar = document.getElementById("f-buscar");
  const rango = document.getElementById("f-precio");
  const rangoOut = document.getElementById("f-precio-out");

  const marcas = [...new Set(vehiculos.map((v) => v.marca))].sort();
  const tipos = [...new Set(vehiculos.map((v) => v.tipo))].sort();
  const condiciones = [...new Set(vehiculos.map((v) => v.condicion))].sort();

  const PRECIO_MAX = 130000;

  const filtros = {
    q: "",
    marca: "",
    tipo: "",
    condicion: "",
    max: PRECIO_MAX,
    orden: "destacados"
  };

  /* ---------- Chips dinámicos ---------- */
  function crearChips(contenedorId, valores, clave) {
    const wrap = document.getElementById(contenedorId);
    wrap.innerHTML =
      `<button class="chip is-on" type="button" data-valor="">Todos</button>` +
      valores
        .map((v) => `<button class="chip" type="button" data-valor="${v}">${v}</button>`)
        .join("");

    wrap.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      filtros[clave] = chip.dataset.valor;
      wrap.querySelectorAll(".chip").forEach((c) => c.classList.toggle("is-on", c === chip));
      render();
    });
  }

  crearChips("f-marcas", marcas, "marca");
  crearChips("f-tipos", tipos, "tipo");
  crearChips("f-condiciones", condiciones, "condicion");

  /* ---------- Eventos ---------- */
  buscar.addEventListener("input", () => {
    filtros.q = buscar.value.trim().toLowerCase();
    render();
  });

  rango.addEventListener("input", () => {
    const valor = Number(rango.value);
    filtros.max = valor;
    rangoOut.textContent = valor >= PRECIO_MAX ? "Sin límite" : fmtPrecio(valor);
    render();
  });

  ordenar.addEventListener("change", () => {
    filtros.orden = ordenar.value;
    render();
  });

  /* ---------- Leer parámetros de la URL ---------- */
  const params = new URLSearchParams(location.search);
  if (params.get("q")) { buscar.value = params.get("q"); filtros.q = params.get("q").toLowerCase(); }
  if (params.get("marca")) {
    filtros.marca = params.get("marca");
    marcarChip("f-marcas", filtros.marca);
  }
  if (params.get("tipo")) {
    filtros.tipo = params.get("tipo");
    marcarChip("f-tipos", filtros.tipo);
  }
  if (params.get("condicion")) {
    filtros.condicion = params.get("condicion");
    marcarChip("f-condiciones", filtros.condicion);
  }
  if (params.get("max")) {
    const max = Math.min(Number(params.get("max")), PRECIO_MAX);
    if (max > 0) {
      filtros.max = max;
      rango.value = max;
      rangoOut.textContent = fmtPrecio(max);
    }
  }
  if (params.get("orden")) { filtros.orden = params.get("orden"); ordenar.value = filtros.orden; }

  function marcarChip(contenedorId, valor) {
    const wrap = document.getElementById(contenedorId);
    wrap.querySelectorAll(".chip").forEach((c) => {
      c.classList.toggle("is-on", c.dataset.valor === valor);
    });
  }

  /* ---------- Lógica de filtrado ---------- */
  function filtrar() {
    let lista = vehiculos.filter((v) => {
      const texto = `${v.marca} ${v.modelo} ${v.version} ${v.tipo} ${v.anio}`.toLowerCase();
      if (filtros.q && !texto.includes(filtros.q)) return false;
      if (filtros.marca && v.marca !== filtros.marca) return false;
      if (filtros.tipo && v.tipo !== filtros.tipo) return false;
      if (filtros.condicion && v.condicion !== filtros.condicion) return false;
      if (filtros.max < PRECIO_MAX && v.precio > filtros.max) return false;
      return true;
    });

    switch (filtros.orden) {
      case "precio-asc":
        lista.sort((a, b) => a.precio - b.precio);
        break;
      case "precio-desc":
        lista.sort((a, b) => b.precio - a.precio);
        break;
      case "anio-desc":
        lista.sort((a, b) => b.anio - a.anio || b.precio - a.precio);
        break;
      case "km-asc":
        lista.sort((a, b) => a.km - b.km);
        break;
      default:
        lista.sort((a, b) => Number(b.destacado) - Number(a.destacado));
    }
    return lista;
  }

  /* ---------- Render ---------- */
  function render() {
    const lista = filtrar();

    contador.textContent =
      lista.length === 1
        ? "1 vehículo disponible"
        : `${lista.length} vehículos disponibles`;

    contenedor.innerHTML = lista.map(crearTarjeta).join("");
    sinResultados.classList.toggle("oculto", lista.length > 0);

    // Mantener la URL sincronizada (sin recargar)
    const p = new URLSearchParams();
    if (filtros.q) p.set("q", filtros.q);
    if (filtros.marca) p.set("marca", filtros.marca);
    if (filtros.tipo) p.set("tipo", filtros.tipo);
    if (filtros.condicion) p.set("condicion", filtros.condicion);
    if (filtros.max < PRECIO_MAX) p.set("max", filtros.max);
    if (filtros.orden !== "destacados") p.set("orden", filtros.orden);
    const nueva = location.pathname + (p.toString() ? "?" + p.toString() : "");
    history.replaceState(null, "", nueva);
  }

  /* ---------- Reset ---------- */
  function reset() {
    filtros.q = "";
    filtros.marca = "";
    filtros.tipo = "";
    filtros.condicion = "";
    filtros.max = PRECIO_MAX;
    filtros.orden = "destacados";

    buscar.value = "";
    rango.value = PRECIO_MAX;
    rangoOut.textContent = "Sin límite";
    ordenar.value = "destacados";

    ["f-marcas", "f-tipos", "f-condiciones"].forEach((id) => {
      document.getElementById(id).querySelectorAll(".chip").forEach((c, i) => {
        c.classList.toggle("is-on", i === 0);
      });
    });
    render();
  }

  document.getElementById("reset-filtros").addEventListener("click", reset);
  document.getElementById("reset-vacio").addEventListener("click", reset);

  render();
}
