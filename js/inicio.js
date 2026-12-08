/* =========================================================
   Página de inicio
   ========================================================= */

function initPagina() {
  const vehiculos = window.VEHICULOS || [];

  /* Destacados: máximo 6 */
  const destacados = vehiculos.filter((v) => v.destacado).slice(0, 6);
  renderVehiculos(document.getElementById("destacados"), destacados);

  /* Selects del buscador rápido */
  const marcas = [...new Set(vehiculos.map((v) => v.marca))].sort();
  const tipos = [...new Set(vehiculos.map((v) => v.tipo))].sort();

  const selMarca = document.getElementById("qs-marca");
  marcas.forEach((m) => selMarca.insertAdjacentHTML("beforeend", `<option value="${m}">${m}</option>`));

  const selTipo = document.getElementById("qs-tipo");
  tipos.forEach((t) => selTipo.insertAdjacentHTML("beforeend", `<option value="${t}">${t}</option>`));

  /* Chips de marcas */
  const contMarcas = document.getElementById("marcas");
  if (contMarcas) {
    contMarcas.innerHTML = marcas
      .map((m) => `<a class="chip" href="catalogo.html?marca=${encodeURIComponent(m)}">${m}</a>`)
      .join("");
  }

  /* Enviar búsqueda al catálogo */
  const form = document.getElementById("busqueda-rapida");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const datos = new FormData(form);
    const params = new URLSearchParams();
    for (const [clave, valor] of datos.entries()) {
      if (valor) params.set(clave, valor);
    }
    location.href = "catalogo.html" + (params.toString() ? "?" + params.toString() : "");
  });
}
