/* =========================================================
   Detalle del vehículo
   ========================================================= */

function initPagina() {
  const vehiculos = window.VEHICULOS || [];
  const info = window.INFO_CONCESIONARIA;
  const id = new URLSearchParams(location.search).get("id");
  const v = getVehiculo(id);
  const contenedor = document.getElementById("detalle");

  /* ---------- Vehículo no encontrado ---------- */
  if (!v) {
    contenedor.innerHTML = `
      <div class="empty" style="padding:4rem 1.5rem">
        <strong>No encontramos ese vehículo</strong>
        Puede que ya se haya vendido o que el enlace sea incorrecto.
        <div style="margin-top:1.25rem">
          <a class="btn" href="catalogo.html">Ver catálogo completo</a>
        </div>
      </div>`;
    document.getElementById("seccion-similares").classList.add("oculto");
    return;
  }

  /* ---------- SEO / título ---------- */
  const nombre = `${v.marca} ${v.modelo} ${v.anio}`;
  document.title = `${nombre} · ${fmtPrecio(v.precio)} · Automotriz Aurora`;
  document.getElementById("bc-vehiculo").textContent = nombre;

  const mensajeWhats = encodeURIComponent(
    `Hola, me interesa el ${nombre} (${v.version}) publicado en ${fmtPrecio(v.precio)}. ¿Sigue disponible?`
  );

  /* ---------- Contenido principal ---------- */
  contenedor.innerHTML = `
    <div>
      <div class="galeria__main">
        <img src="${v.imagen}" alt="${nombre} ${v.version}" width="800" height="500">
      </div>

      <div class="panel" style="margin-top:1.5rem">
        <h2>Descripción</h2>
        <p>${v.descripcion}</p>
      </div>

      <div class="panel">
        <h2>Equipamiento y características</h2>
        <ul class="lista-check">
          ${v.caracteristicas.map((c) => `<li>${c}</li>`).join("")}
        </ul>
      </div>
    </div>

    <div class="detalle-info">
      <span class="card__brand">${v.marca} · ${v.condicion}</span>
      <h1>${v.modelo} <span style="color:var(--muted);font-weight:600">${v.anio}</span></h1>
      <p class="version">${v.version}</p>

      <div class="precio-box">
        <div class="precio">${fmtPrecio(v.precio)}</div>
        <p class="nota">Precio de contado. Financiamiento disponible desde 12 meses.</p>
        <div class="acciones">
          <a class="btn btn--block" href="prueba-de-manejo.html?vehiculo=${v.id}">Agendar prueba de manejo</a>
          <a class="btn btn--ghost btn--block" href="contacto.html?vehiculo=${v.id}">Solicitar información</a>
          <a class="btn btn--ghost btn--block"
             href="https://wa.me/${info.whatsapp}?text=${mensajeWhats}"
             target="_blank" rel="noopener">Escribir por WhatsApp</a>
        </div>
      </div>

      <ul class="specs">
        <li><small>Año</small><strong>${v.anio}</strong></li>
        <li><small>Kilometraje</small><strong>${fmtKm(v.km)}</strong></li>
        <li><small>Transmisión</small><strong>${v.transmision}</strong></li>
        <li><small>Combustible</small><strong>${v.combustible}</strong></li>
        <li><small>Carrocería</small><strong>${v.tipo}</strong></li>
        <li><small>Tracción</small><strong>${v.traccion}</strong></li>
        <li><small>Potencia</small><strong>${v.potencia}</strong></li>
        <li><small>Color</small><strong>${v.color}</strong></li>
        <li><small>Puertas</small><strong>${v.puertas}</strong></li>
        <li><small>Pasajeros</small><strong>${v.pasajeros}</strong></li>
      </ul>

      <div class="panel" style="background:var(--surface-alt)">
        <h2 style="font-size:1rem">Garantía y beneficios</h2>
        <ul class="lista-check">
          <li>Inspección de 150 puntos</li>
          <li>12 meses de garantía en motor y transmisión</li>
          <li>Historial legal y de servicio verificado</li>
          <li>Aceptamos tu auto como parte de pago</li>
        </ul>
      </div>
    </div>`;

  /* ---------- Similares ---------- */
  const similares = vehiculos
    .filter((s) => s.id !== v.id)
    .map((s) => ({
      ...s,
      afinidad:
        (s.tipo === v.tipo ? 2 : 0) +
        (s.marca === v.marca ? 1 : 0) +
        (Math.abs(s.precio - v.precio) < 12000 ? 1 : 0)
    }))
    .sort((a, b) => b.afinidad - a.afinidad || a.precio - b.precio)
    .slice(0, 3);

  renderVehiculos(document.getElementById("similares"), similares);
}
