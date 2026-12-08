# Automotriz Aurora — Sitio web de concesionaria

Sitio estático (HTML + CSS + JavaScript, sin dependencias ni build) para una concesionaria
de autos nuevos y seminuevos.

## Cómo verlo

Abre `index.html` con doble clic o arrástralo al navegador. No necesita servidor.

> Opcional: para que el enlace `?id=` funcione igual en todos los navegadores, puedes usar
> un servidor local desde esta carpeta:
>
> ```powershell
> npx serve .
> # o
> python -m http.server 8080
> ```

## Estructura

```
pagina concesionaria/
├── index.html              Inicio: hero, buscador rápido, destacados, testimonios
├── catalogo.html           Catálogo con filtros y ordenamiento
├── vehiculo.html           Detalle dinámico (?id=1..12)
├── contacto.html           Formulario de contacto + datos y mapa
├── prueba-de-manejo.html   Agenda de prueba de manejo con resumen en vivo
├── nosotros.html           Historia, valores, línea de tiempo y equipo
├── css/
│   └── styles.css          Sistema de diseño completo y responsive
├── js/
│   ├── data.js             Datos de la concesionaria y del inventario
│   ├── main.js             Utilidades, navegación, tarjetas, toast
│   ├── inicio.js           Destacados y buscador rápido
│   ├── catalogo.js         Filtros, orden y sincronización con la URL
│   ├── vehiculo.js         Render del detalle y vehículos similares
│   └── formularios.js      Validación y guardado de solicitudes
└── assets/img/             Ilustraciones SVG generadas (sin dependencias externas)
```

## Cómo editar el inventario

Todo el contenido de vehículos está en `js/data.js`:

- `INFO_CONCESIONARIA`: nombre, teléfono, correo, dirección, horario y WhatsApp.
- `VEHICULOS`: arreglo de objetos. Cada vehículo usa estas claves:

| Campo | Descripción |
|---|---|
| `id` | Identificador único (se usa en `vehiculo.html?id=`) |
| `marca`, `modelo`, `version` | Nombre comercial |
| `anio`, `precio`, `km` | Datos numéricos |
| `condicion` | `Nuevo` o `Seminuevo` (define el badge) |
| `combustible`, `transmision`, `tipo`, `traccion` | Filtros y especificaciones |
| `color`, `puertas`, `pasajeros`, `potencia` | Ficha técnica |
| `imagen` | Ruta de la imagen (por defecto `assets/img/vehiculo-N.svg`) |
| `destacado` | `true` lo muestra en Inicio y lo prioriza en el catálogo |
| `descripcion` | Texto largo del detalle |
| `caracteristicas` | Arreglo de strings con el equipamiento |

Para poner fotos reales, reemplaza los SVG por JPG/WebP en `assets/img/`
y actualiza la clave `imagen` de cada vehículo.

## Características

- Diseño responsive (móvil, tablet y escritorio) con menú hamburguesa.
- Catálogo con búsqueda, filtros por marca, carrocería, condición y precio máximo,
  además de 5 criterios de ordenamiento.
- Ficha de vehículo dinámica con especificaciones, equipamiento y similares.
- Formularios con validación en el navegador (email, teléfono, fecha, hora).
- Las solicitudes se guardan en `localStorage` con la clave `aurora_solicitudes`
  (útil para probar; en producción conectarías un backend o servicio de formularios).
- Accesibilidad: foco visible, etiquetas asociadas, `aria-*` en navegación y menú.

## Pendientes / ideas

- Conectar formularios a un backend real (Formspree, Netlify Forms, API propia).
- Sustituir las ilustraciones SVG por fotografías del inventario.
- Integrar Google Maps en la sección de contacto.
- Añadir paginación si el inventario supera ~30 vehículos.
