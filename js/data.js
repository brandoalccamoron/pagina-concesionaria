/* =========================================================
   Datos de la concesionaria
   Edita este archivo para agregar, quitar o modificar vehículos.
   ========================================================= */

const INFO_CONCESIONARIA = {
  nombre: "Automotriz Aurora",
  eslogan: "Encuentra el auto que va contigo",
  telefono: "+1 (555) 018-2244",
  email: "ventas@automotrizaurora.com",
  direccion: "Av. Principal 1420, Zona Centro",
  horario: "Lun - Sáb · 9:00 a 19:00",
  whatsapp: "15550182244"
};

const VEHICULOS = [
  {
    id: 1,
    marca: "Toyota",
    modelo: "Corolla",
    version: "2.0 XSE CVT",
    anio: 2024,
    precio: 24900,
    km: 0,
    condicion: "Nuevo",
    combustible: "Gasolina",
    transmision: "Automática",
    tipo: "Sedán",
    color: "Blanco Perlado",
    puertas: 4,
    pasajeros: 5,
    potencia: "169 hp",
    traccion: "Delantera",
    imagen: "assets/img/vehiculo-1.svg",
    destacado: true,
    descripcion:
      "El sedán más vendido del mundo en su versión más equipada. Combina eficiencia, tecnología y una conducción suave. Incluye pantalla táctil de 8\", Apple CarPlay y Android Auto inalámbrico, además del paquete de asistencias Toyota Safety Sense.",
    caracteristicas: [
      "Pantalla táctil 8\" con Apple CarPlay y Android Auto",
      "Toyota Safety Sense 3.0",
      "Cámara de reversa y sensores",
      "Climatizador automático",
      "Rines de aleación 18\"",
      "Control de crucero adaptativo"
    ]
  },
  {
    id: 2,
    marca: "Honda",
    modelo: "CR-V",
    version: "1.5 Turbo Touring AWD",
    anio: 2023,
    precio: 33500,
    km: 18400,
    condicion: "Seminuevo",
    combustible: "Gasolina",
    transmision: "Automática",
    tipo: "SUV",
    color: "Gris Grafito",
    puertas: 5,
    pasajeros: 5,
    potencia: "190 hp",
    traccion: "Integral",
    imagen: "assets/img/vehiculo-2.svg",
    destacado: true,
    descripcion:
      "SUV familiar con tracción integral y un interior amplio y refinado. Un solo dueño, mantenimientos registrados en agencia y llantas al 80%. Perfecta para ciudad y carretera.",
    caracteristicas: [
      "Techo panorámico",
      "Asientos de piel ventilados",
      "Honda Sensing completo",
      "Portón trasero eléctrico",
      "Sistema de audio premium",
      "Rines 19\""
    ]
  },
  {
    id: 3,
    marca: "Ford",
    modelo: "Ranger",
    version: "2.0 Bi-Turbo Raptor 4x4",
    anio: 2024,
    precio: 48900,
    km: 5200,
    condicion: "Seminuevo",
    combustible: "Diésel",
    transmision: "Automática",
    tipo: "Pickup",
    color: "Negro Absolute",
    puertas: 4,
    pasajeros: 5,
    potencia: "210 hp",
    traccion: "4x4",
    imagen: "assets/img/vehiculo-3.svg",
    destacado: true,
    descripcion:
      "Pickup de alto desempeño con suspensión Fox, modos de manejo off-road y una presencia imponente. Ideal para trabajo exigente sin renunciar al confort.",
    caracteristicas: [
      "Suspensión Fox Racing",
      "Modos de manejo Terrain Management",
      "Pantalla vertical 12\"",
      "Cámara 360°",
      "Barra deportiva y estribos",
      "Capacidad de carga 1 tonelada"
    ]
  },
  {
    id: 4,
    marca: "Mazda",
    modelo: "Mazda 3",
    version: "2.5 Signature Sedán",
    anio: 2023,
    precio: 27500,
    km: 12600,
    condicion: "Seminuevo",
    combustible: "Gasolina",
    transmision: "Automática",
    tipo: "Sedán",
    color: "Rojo Soul",
    puertas: 4,
    pasajeros: 5,
    potencia: "186 hp",
    traccion: "Delantera",
    imagen: "assets/img/vehiculo-4.svg",
    destacado: false,
    descripcion:
      "Diseño Kodo con acabados de gama alta, audio Bose y una experiencia de manejo deportiva. Uno de los sedanes compactos más equilibrados del mercado.",
    caracteristicas: [
      "Audio Bose de 12 bocinas",
      "Head-up display",
      "Asientos de piel con memoria",
      "i-Activsense",
      "Rines 18\"",
      "Apple CarPlay y Android Auto"
    ]
  },
  {
    id: 5,
    marca: "Tesla",
    modelo: "Model 3",
    version: "Long Range AWD",
    anio: 2024,
    precio: 42900,
    km: 3100,
    condicion: "Seminuevo",
    combustible: "Eléctrico",
    transmision: "Automática",
    tipo: "Sedán",
    color: "Azul Profundo",
    puertas: 4,
    pasajeros: 5,
    potencia: "394 hp",
    traccion: "Integral",
    imagen: "assets/img/vehiculo-5.svg",
    destacado: true,
    descripcion:
      "100% eléctrico con 580 km de autonomía y aceleración de 0 a 100 km/h en 4,4 s. Carga rápida en Supercharger y actualizaciones de software inalámbricas.",
    caracteristicas: [
      "Autonomía 580 km (WLTP)",
      "Autopilot avanzado",
      "Techo de vidrio panorámico",
      "Pantalla central 15\"",
      "Carga rápida 250 kW",
      "Modo centinela"
    ]
  },
  {
    id: 6,
    marca: "Volkswagen",
    modelo: "Golf GTI",
    version: "2.0 TSI DSG",
    anio: 2022,
    precio: 29900,
    km: 24500,
    condicion: "Seminuevo",
    combustible: "Gasolina",
    transmision: "Automática",
    tipo: "Hatchback",
    color: "Plata Reflex",
    puertas: 5,
    pasajeros: 5,
    potencia: "241 hp",
    traccion: "Delantera",
    imagen: "assets/img/vehiculo-6.svg",
    destacado: false,
    descripcion:
      "El hot hatch de referencia. Chasis deportivo, diferencial autoblocante y una transmisión DSG rapidísima. Diversión garantizada en cada curva.",
    caracteristicas: [
      "Modos de conducción",
      "Asientos deportivos con costuras rojas",
      "Tablero digital 10.25\"",
      "Faros LED matriciales",
      "Escape deportivo",
      "Rines 18\""
    ]
  },
  {
    id: 7,
    marca: "Chevrolet",
    modelo: "Tahoe",
    version: "5.3 V8 High Country 4x4",
    anio: 2023,
    precio: 68500,
    km: 15800,
    condicion: "Seminuevo",
    combustible: "Gasolina",
    transmision: "Automática",
    tipo: "SUV",
    color: "Blanco Iridescente",
    puertas: 5,
    pasajeros: 7,
    potencia: "355 hp",
    traccion: "4x4",
    imagen: "assets/img/vehiculo-7.svg",
    destacado: false,
    descripcion:
      "SUV de tamaño completo para 7 pasajeros con acabado High Country. Lujo, espacio y capacidad de remolque de hasta 3.8 toneladas.",
    caracteristicas: [
      "7 asientos de piel",
      "Suspensión adaptativa",
      "Audio Bose 10 bocinas",
      "Pantalla 10.2\" + cluster 12\"",
      "Portón eléctrico",
      "Gancho de remolque"
    ]
  },
  {
    id: 8,
    marca: "Kia",
    modelo: "Sportage",
    version: "1.6 Turbo GT-Line",
    anio: 2024,
    precio: 31200,
    km: 0,
    condicion: "Nuevo",
    combustible: "Gasolina",
    transmision: "Automática",
    tipo: "SUV",
    color: "Verde Olive",
    puertas: 5,
    pasajeros: 5,
    potencia: "180 hp",
    traccion: "Delantera",
    imagen: "assets/img/vehiculo-8.svg",
    destacado: true,
    descripcion:
      "Diseño audaz, doble pantalla curva de 12.3\" y garantía de fábrica de 7 años. Una de las SUV compactas con mejor relación precio-equipamiento.",
    caracteristicas: [
      "Doble pantalla 12.3\"",
      "Techo panorámico",
      "Asientos ventilados",
      "ADAS nivel 2",
      "Rines 19\"",
      "Garantía 7 años"
    ]
  },
  {
    id: 9,
    marca: "BMW",
    modelo: "Serie 3",
    version: "330i M Sport",
    anio: 2022,
    precio: 39900,
    km: 29800,
    condicion: "Seminuevo",
    combustible: "Gasolina",
    transmision: "Automática",
    tipo: "Sedán",
    color: "Gris Brooklyn",
    puertas: 4,
    pasajeros: 5,
    potencia: "255 hp",
    traccion: "Trasera",
    imagen: "assets/img/vehiculo-9.svg",
    destacado: false,
    descripcion:
      "El sedán deportivo por excelencia con paquete M Sport. Tracción trasera, chasis equilibrado y la tecnología de la marca bávara en su mejor expresión.",
    caracteristicas: [
      "Paquete M Sport",
      "Live Cockpit Professional",
      "Asientos deportivos M",
      "Suspensión deportiva",
      "Head-up display",
      "Rines 19\" M"
    ]
  },
  {
    id: 10,
    marca: "Nissan",
    modelo: "Frontier",
    version: "2.5 PRO-4X 4x4",
    anio: 2023,
    precio: 36800,
    km: 21000,
    condicion: "Seminuevo",
    combustible: "Gasolina",
    transmision: "Automática",
    tipo: "Pickup",
    color: "Naranja Solar",
    puertas: 4,
    pasajeros: 5,
    potencia: "310 hp",
    traccion: "4x4",
    imagen: "assets/img/vehiculo-10.svg",
    destacado: false,
    descripcion:
      "Pickup mediana con capacidad todoterreno real. Bloqueo de diferencial trasero, amortiguadores Bilstein y un interior moderno y funcional.",
    caracteristicas: [
      "Bloqueo de diferencial trasero",
      "Amortiguadores Bilstein",
      "Cámara 360° off-road",
      "Pantalla 9\"",
      "Skid plates",
      "Capacidad de carga 1.1 toneladas"
    ]
  },
  {
    id: 11,
    marca: "Hyundai",
    modelo: "Tucson",
    version: "1.6 Turbo Hybrid Limited",
    anio: 2024,
    precio: 34900,
    km: 4300,
    condicion: "Seminuevo",
    combustible: "Híbrido",
    transmision: "Automática",
    tipo: "SUV",
    color: "Azul Amazon",
    puertas: 5,
    pasajeros: 5,
    potencia: "230 hp",
    traccion: "Integral",
    imagen: "assets/img/vehiculo-11.svg",
    destacado: true,
    descripcion:
      "SUV híbrida con consumo de 5.6 L/100 km y tracción integral. Tecnología de punta, diseño futurista y un interior muy bien insonorizado.",
    caracteristicas: [
      "Consumo 5.6 L/100 km",
      "Techo panorámico",
      "Asientos ventilados y calefactables",
      "SmartSense completo",
      "Carga inalámbrica",
      "Rines 19\""
    ]
  },
  {
    id: 12,
    marca: "Porsche",
    modelo: "911",
    version: "Carrera S PDK",
    anio: 2021,
    precio: 129000,
    km: 34200,
    condicion: "Seminuevo",
    combustible: "Gasolina",
    transmision: "Automática",
    tipo: "Deportivo",
    color: "Amarillo Racing",
    puertas: 2,
    pasajeros: 4,
    potencia: "450 hp",
    traccion: "Trasera",
    imagen: "assets/img/vehiculo-12.svg",
    destacado: false,
    descripcion:
      "Icono atemporal con motor bóxer biturbo de 450 hp. 0 a 100 km/h en 3,5 s, sonido inconfundible y un estado de conservación impecable.",
    caracteristicas: [
      "Paquete Sport Chrono",
      "Escape deportivo",
      "Suspensión PASM",
      "Interior de piel bicolor",
      "Rines 20\"/21\"",
      "Historial de servicio completo"
    ]
  }
];

/* Utilidades compartidas */
window.INFO_CONCESIONARIA = INFO_CONCESIONARIA;
window.VEHICULOS = VEHICULOS;
