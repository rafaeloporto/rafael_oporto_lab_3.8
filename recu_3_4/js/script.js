/* =====================================================
   NATURAATLAS — LÓGICA DE LA APLICACIÓN
   ===================================================== */

/* -----------------------------------------------------
   1. DATOS DE LA APLICACIÓN
   Coloca aquí tus propias imágenes locales reemplazando
   las URLs por rutas como "img/continentes/america.jpg"
   ----------------------------------------------------- */

const continentes = [
  {
    id: "america",
    nombre: "América",
    imagen: "img/continentes/amazonas.jpg",
    descripcion: "Se extiende desde el Ártico hasta la Antártida, uniendo América del Norte, Central y del Sur.",
    info: "Cuenta con la selva amazónica, la cordillera de los Andes y una enorme diversidad de climas y ecosistemas.",
    datos: ["Mayor selva tropical del mundo: la Amazonía", "Incluye 35 países", "Cordillera más larga del mundo: los Andes"]
  },
  {
    id: "europa",
    nombre: "Europa",
    imagen: "img/continentes/coliseo.jpg",
    descripcion: "Un continente pequeño en superficie pero con gran diversidad cultural y natural.",
    info: "Combina costas mediterráneas, bosques templados y cadenas montañosas como los Alpes.",
    datos: ["Más de 40 países", "Cadena montañosa destacada: los Alpes", "Gran variedad de climas templados"]
  },
  {
    id: "asia",
    nombre: "Asia",
    imagen: "img/continentes/everest.jpg",
    descripcion: "El continente más grande y poblado del planeta, con paisajes que van del desierto a la selva.",
    info: "Alberga la cordillera del Himalaya y el monte Everest, el punto más alto de la Tierra.",
    datos: ["Continente más extenso", "Incluye el monte Everest", "Gran diversidad climática y cultural"]
  },
  {
    id: "africa",
    nombre: "África",
    imagen: "img/continentes/sabanaaficana.jpg",
    descripcion: "Cuna de una fauna extraordinaria, con sabanas, desiertos y selvas tropicales.",
    info: "El desierto del Sahara y las grandes sabanas albergan algunas de las migraciones animales más famosas.",
    datos: ["Hogar del desierto del Sahara", "Gran diversidad de fauna salvaje", "54 países"]
  },
  {
    id: "oceania",
    nombre: "Oceanía",
    imagen: "img/continentes/oceania.jpg",
    descripcion: "Formada por Australia y miles de islas dispersas en el océano Pacífico.",
    info: "Posee especies únicas en el mundo debido a su aislamiento geográfico, como los marsupiales.",
    datos: ["Incluye la Gran Barrera de Coral", "Muchas especies endémicas", "Miles de islas en el Pacífico"]
  },
  {
    id: "antartida",
    nombre: "Antártida",
    imagen: "img/continentes/antartida.jpg",
    descripcion: "El continente más frío y remoto, cubierto casi en su totalidad por hielo.",
    info: "No tiene población permanente y es clave para el estudio del clima del planeta.",
    datos: ["Continente más frío de la Tierra", "Sin población permanente", "Contiene la mayor reserva de agua dulce"]
  }
];

const fauna = [
  {
    id: "aguila",
    nombre: "Águila calva",
    cientifico: "Haliaeetus leucocephalus",
    continente: "america",
    continenteNombre: "América",
    imagen: "img/fauna/aguilacalva.jpg",
    descripcion: "Ave rapaz símbolo de Estados Unidos, reconocida por su cabeza blanca y su gran envergadura.",
    caracteristicas: ["Envergadura de hasta 2.3 metros", "Excelente vista para cazar", "Vive cerca de ríos y costas"]
  },
  {
    id: "leon",
    nombre: "León",
    cientifico: "Panthera leo",
    continente: "africa",
    continenteNombre: "África / Europa",
    imagen: "img/fauna/leon.jpg",
    descripcion: "Conocido como el «rey de la selva», vive en manadas dentro de las sabanas africanas.",
    caracteristicas: ["Vive en grupos llamados manadas", "El macho tiene una melena distintiva", "Cazador tope de la sabana"]
  },
  {
    id: "panda",
    nombre: "Panda gigante",
    cientifico: "Ailuropoda melanoleuca",
    continente: "asia",
    continenteNombre: "Asia",
    imagen: "img/fauna/panda.jpg",
    descripcion: "Oso originario de China, famoso por su pelaje blanco y negro y su dieta de bambú.",
    caracteristicas: ["Se alimenta casi solo de bambú", "Especie en estado vulnerable", "Vive en bosques montañosos de China"]
  },
  {
    id: "canguro",
    nombre: "Canguro rojo",
    cientifico: "Osphranter rufus",
    continente: "oceania",
    continenteNombre: "Oceanía",
    imagen: "img/fauna/cangurorojo.jpg",
    descripcion: "Marsupial más grande del mundo, característico de las llanuras australianas.",
    caracteristicas: ["Se desplaza a grandes saltos", "Lleva a sus crías en una bolsa marsupial", "Puede alcanzar los 55 km/h"]
  },
  {
    id: "pinguino",
    nombre: "Pingüino emperador",
    cientifico: "Aptenodytes forsteri",
    continente: "antartida",
    continenteNombre: "Antártida",
    imagen: "img/fauna/pinguinoemperador.jpg",
    descripcion: "El pingüino más grande, adaptado para sobrevivir a los inviernos antárticos extremos.",
    caracteristicas: ["Resiste temperaturas bajo -40°C", "Excelente nadador", "Los machos incuban el huevo"]
  },
  {
    id: "zorro-artico",
    nombre: "Zorro ártico",
    cientifico: "Vulpes lagopus",
    continente: "europa",
    continenteNombre: "Europa",
    imagen: "img/fauna/zorroartico.jpg",
    descripcion: "Pequeño mamífero de climas fríos, con un pelaje que cambia de color según la estación.",
    caracteristicas: ["Cambia su pelaje de blanco a marrón", "Vive en tundras y zonas heladas", "Excelente oído para cazar bajo la nieve"]
  },
  {
    id: "jaguar",
    nombre: "Jaguar",
    cientifico: "Panthera onca",
    continente: "america",
    continenteNombre: "América",
    imagen: "img/fauna/jaguar.jpg",
    descripcion: "El felino más grande de América, habitante de selvas tropicales y humedales.",
    caracteristicas: ["Excelente nadador", "Mordida más fuerte entre los felinos", "Vive principalmente en la Amazonía"]
  },
  {
    id: "elefante",
    nombre: "Elefante africano",
    cientifico: "Loxodonta africana",
    continente: "africa",
    continenteNombre: "África",
    imagen: "img/fauna/elefanteafricano.jpg",
    descripcion: "El mamífero terrestre más grande del planeta, conocido por su inteligencia y memoria.",
    caracteristicas: ["Puede pesar hasta 6 toneladas", "Vive en manadas familiares", "Sus colmillos son de marfil"]
  },
  {
    id: "tigre",
    nombre: "Tigre de Bengala",
    cientifico: "Panthera tigris tigris",
    continente: "asia",
    continenteNombre: "Asia",
    imagen: "img/fauna/tigrevengala.jpg",
    descripcion: "El felino de mayor tamaño, reconocido por su pelaje rayado y su fuerza.",
    caracteristicas: ["Cazador principalmente nocturno", "Cada tigre tiene rayas únicas", "Especie en peligro de extinción"]
  },
  {
    id: "koala",
    nombre: "Koala",
    cientifico: "Phascolarctos cinereus",
    continente: "oceania",
    continenteNombre: "Oceanía",
    imagen: "img/fauna/koala.jpg",
    descripcion: "Marsupial arborícola australiano que se alimenta casi exclusivamente de hojas de eucalipto.",
    caracteristicas: ["Duerme cerca de 20 horas al día", "Se alimenta de hojas de eucalipto", "No bebe agua con frecuencia"]
  }
];

const maravillas = [
  {
    id: "iguazu",
    nombre: "Cataratas del Iguazú",
    ubicacion: "Argentina / Brasil",
    imagen: "img/pais/Cataratas del Iguazú.jpg",
    descripcion: "Uno de los sistemas de cataratas más grandes del mundo, rodeado de selva subtropical.",
    datos: ["Formada por 275 saltos de agua", "Declarada Patrimonio de la Humanidad", "Ubicada en la frontera argentino-brasileña"]
  },
  {
    id: "gran-canon",
    nombre: "Gran Cañón",
    ubicacion: "Estados Unidos",
    imagen: "img/pais/grancañon.jpg",
    descripcion: "Un impresionante cañón tallado por el río Colorado a lo largo de millones de años.",
    datos: ["Mide cerca de 446 km de longitud", "Alcanza hasta 1.800 metros de profundidad", "Muestra capas de roca de millones de años"]
  },
  {
    id: "aurora",
    nombre: "Aurora boreal",
    ubicacion: "Círculo polar ártico",
    imagen: "img/pais/Aurora boreal.jpg",
    descripcion: "Fenómeno luminoso natural producido por partículas solares que chocan con la atmósfera terrestre.",
    datos: ["Se observa mejor en noches despejadas de invierno", "Visible en países como Noruega e Islandia", "Producida por actividad solar"]
  },
  {
    id: "everest",
    nombre: "Monte Everest",
    ubicacion: "Nepal / China",
    imagen: "img/pais/everest.jpg",
    descripcion: "La montaña más alta del planeta, ubicada en la cordillera del Himalaya.",
    datos: ["Alcanza 8.849 metros de altura", "Ubicado en la cordillera del Himalaya", "Uno de los mayores retos del montañismo"]
  },
  {
    id: "barrera-coral",
    nombre: "Gran Barrera de Coral",
    ubicacion: "Australia",
    imagen: "img/pais/coral.jpg",
    descripcion: "El arrecife de coral más grande del mundo, visible incluso desde el espacio.",
    datos: ["Se extiende más de 2.300 km", "Hogar de miles de especies marinas", "El ecosistema vivo más grande del planeta"]
  },
  {
    id: "antartida-paisaje",
    nombre: "Paisajes de la Antártida",
    ubicacion: "Antártida",
    imagen: "img/pais/Paisajes de la Antártida.jpg",
    descripcion: "Extensos glaciares e icebergs que forman uno de los paisajes más puros del planeta.",
    datos: ["Contiene cerca del 70% del agua dulce mundial", "Territorio dedicado a la investigación científica", "Clima extremadamente frío durante todo el año"]
  }
];

/* Nombres legibles de continentes para mostrar etiquetas */
const nombresContinente = {
  america: "América",
  europa: "Europa",
  asia: "Asia",
  africa: "África",
  oceania: "Oceanía",
  antartida: "Antártida"
};

/* -----------------------------------------------------
   2. REFERENCIAS AL DOM
   ----------------------------------------------------- */
const btnMenu = document.getElementById("btnMenu");
const btnCerrarMenu = document.getElementById("btnCerrarMenu");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const menuItems = document.querySelectorAll(".menu-item");
const secciones = document.querySelectorAll(".seccion");

const contenedorContinentes = document.getElementById("contenedorContinentes");
const contenedorFauna = document.getElementById("contenedorFauna");
const contenedorMaravillas = document.getElementById("contenedorMaravillas");
const contenedorResultados = document.getElementById("contenedorResultados");

const filtrosContinentes = document.getElementById("filtrosContinentes");
const filtrosFauna = document.getElementById("filtrosFauna");

const inputBusqueda = document.getElementById("inputBusqueda");
const mensajeSinResultados = document.getElementById("mensajeSinResultados");

const modal = document.getElementById("modal");
const modalImagen = document.getElementById("modalImagen");
const modalTitulo = document.getElementById("modalTitulo");
const modalTexto = document.getElementById("modalTexto");
const modalEtiqueta = document.getElementById("modalEtiqueta");
const modalLista = document.getElementById("modalLista");
const btnCerrarModal = document.getElementById("btnCerrarModal");

/* -----------------------------------------------------
   3. MENÚ LATERAL (abrir / cerrar)
   ----------------------------------------------------- */
function abrirMenu() {
  sidebar.classList.add("abierto");
  overlay.classList.add("visible");
}

function cerrarMenu() {
  sidebar.classList.remove("abierto");
  overlay.classList.remove("visible");
}

btnMenu.addEventListener("click", abrirMenu);
btnCerrarMenu.addEventListener("click", cerrarMenu);
overlay.addEventListener("click", cerrarMenu);

/* -----------------------------------------------------
   4. NAVEGACIÓN ENTRE SECCIONES (SPA sin recargar)
   ----------------------------------------------------- */
function mostrarSeccion(idSeccion) {
  secciones.forEach(seccion => {
    seccion.classList.toggle("activa", seccion.id === idSeccion);
  });

  menuItems.forEach(item => {
    item.classList.toggle("activo", item.dataset.seccion === idSeccion);
  });

  // En móviles, cerrar el menú lateral al elegir una sección
  cerrarMenu();

  // Llevar el scroll arriba al cambiar de pantalla
  window.scrollTo({ top: 0, behavior: "smooth" });
}

menuItems.forEach(item => {
  item.addEventListener("click", () => mostrarSeccion(item.dataset.seccion));
});

// Botones "data-ir" (como "Comenzar exploración") también navegan entre secciones
document.querySelectorAll("[data-ir]").forEach(boton => {
  boton.addEventListener("click", () => mostrarSeccion(boton.dataset.ir));
});

/* -----------------------------------------------------
   5. RENDERIZADO DE TARJETAS
   ----------------------------------------------------- */

// Tarjetas de continentes
function crearTarjetaContinente(c) {
  const tarjeta = document.createElement("div");
  tarjeta.className = "tarjeta tarjeta-item";
  tarjeta.innerHTML = `
    <img src="${c.imagen}" alt="Paisaje de ${c.nombre}">
    <div class="tarjeta-item-texto">
      <h3>${c.nombre}</h3>
      <p>${c.descripcion}</p>
      <button class="btn-explorar" data-tipo="continente" data-id="${c.id}">Explorar</button>
    </div>
  `;
  return tarjeta;
}

// Tarjetas de fauna
function crearTarjetaFauna(f) {
  const tarjeta = document.createElement("div");
  tarjeta.className = "tarjeta tarjeta-item";
  tarjeta.innerHTML = `
    <img src="${f.imagen}" alt="${f.nombre}">
    <div class="tarjeta-item-texto">
      <span class="tarjeta-etiqueta">${f.continenteNombre}</span>
      <h3>${f.nombre}</h3>
      <p class="tarjeta-item-cientifico">${f.cientifico}</p>
      <p>${f.descripcion}</p>
      <button class="btn-explorar" data-tipo="fauna" data-id="${f.id}">Ver más</button>
    </div>
  `;
  return tarjeta;
}

// Tarjetas de maravillas naturales
function crearTarjetaMaravilla(m) {
  const tarjeta = document.createElement("div");
  tarjeta.className = "tarjeta tarjeta-item";
  tarjeta.innerHTML = `
    <img src="${m.imagen}" alt="${m.nombre}">
    <div class="tarjeta-item-texto">
      <span class="tarjeta-etiqueta">${m.ubicacion}</span>
      <h3>${m.nombre}</h3>
      <p>${m.descripcion}</p>
      <button class="btn-explorar" data-tipo="maravilla" data-id="${m.id}">Ver más</button>
    </div>
  `;
  return tarjeta;
}

// Pinta la lista de continentes filtrada
function renderizarContinentes(filtro) {
  contenedorContinentes.innerHTML = "";
  const lista = filtro === "todos" ? continentes : continentes.filter(c => c.id === filtro);
  lista.forEach(c => contenedorContinentes.appendChild(crearTarjetaContinente(c)));
}

// Pinta la lista de fauna filtrada
function renderizarFauna(filtro) {
  contenedorFauna.innerHTML = "";
  const lista = filtro === "todos" ? fauna : fauna.filter(f => f.continente === filtro);
  lista.forEach(f => contenedorFauna.appendChild(crearTarjetaFauna(f)));
}

// Pinta todas las maravillas naturales
function renderizarMaravillas() {
  contenedorMaravillas.innerHTML = "";
  maravillas.forEach(m => contenedorMaravillas.appendChild(crearTarjetaMaravilla(m)));
}

/* -----------------------------------------------------
   6. FILTROS POR CONTINENTE (Países y Fauna)
   ----------------------------------------------------- */
function activarFiltro(contenedorFiltros, boton) {
  contenedorFiltros.querySelectorAll(".filtro-btn").forEach(b => b.classList.remove("activo"));
  boton.classList.add("activo");
}

filtrosContinentes.addEventListener("click", (evento) => {
  const boton = evento.target.closest(".filtro-btn");
  if (!boton) return;
  activarFiltro(filtrosContinentes, boton);
  renderizarContinentes(boton.dataset.filtro);
});

filtrosFauna.addEventListener("click", (evento) => {
  const boton = evento.target.closest(".filtro-btn");
  if (!boton) return;
  activarFiltro(filtrosFauna, boton);
  renderizarFauna(boton.dataset.filtro);
});

/* -----------------------------------------------------
   7. BÚSQUEDA DINÁMICA
   ----------------------------------------------------- */
function buscarEnTodo(texto) {
  const termino = texto.trim().toLowerCase();
  contenedorResultados.innerHTML = "";

  if (termino === "") {
    mensajeSinResultados.classList.add("oculto");
    return;
  }

  const resultadosContinentes = continentes.filter(c =>
    c.nombre.toLowerCase().includes(termino) ||
    c.descripcion.toLowerCase().includes(termino) ||
    c.info.toLowerCase().includes(termino)
  );

  const resultadosFauna = fauna.filter(f =>
    f.nombre.toLowerCase().includes(termino) ||
    f.descripcion.toLowerCase().includes(termino) ||
    f.continenteNombre.toLowerCase().includes(termino)
  );

  const resultadosMaravillas = maravillas.filter(m =>
    m.nombre.toLowerCase().includes(termino) ||
    m.descripcion.toLowerCase().includes(termino) ||
    m.ubicacion.toLowerCase().includes(termino)
  );

  // "naturaleza" es un término amplio: si se escribe, mostramos todo el contenido
  const esBusquedaAmplia = "naturaleza".includes(termino) || termino === "natural" || termino === "naturales";
  const totalResultados = resultadosContinentes.length + resultadosFauna.length + resultadosMaravillas.length;

  if (esBusquedaAmplia || totalResultados > 0) {
    resultadosContinentes.forEach(c => contenedorResultados.appendChild(crearTarjetaContinente(c)));
    resultadosFauna.forEach(f => contenedorResultados.appendChild(crearTarjetaFauna(f)));
    resultadosMaravillas.forEach(m => contenedorResultados.appendChild(crearTarjetaMaravilla(m)));

    if (esBusquedaAmplia && totalResultados === 0) {
      maravillas.forEach(m => contenedorResultados.appendChild(crearTarjetaMaravilla(m)));
    }
  }

  const hayResultados = contenedorResultados.children.length > 0;
  mensajeSinResultados.classList.toggle("oculto", hayResultados);
}

// La búsqueda se ejecuta en cada tecla, sin necesidad de presionar Enter
inputBusqueda.addEventListener("input", (evento) => buscarEnTodo(evento.target.value));

/* -----------------------------------------------------
   8. VENTANAS EMERGENTES (MODAL)
   ----------------------------------------------------- */
function abrirModalContinente(c) {
  modalEtiqueta.textContent = "Continente";
  modalImagen.src = c.imagen;
  modalImagen.alt = c.nombre;
  modalTitulo.textContent = c.nombre;
  modalTexto.textContent = `${c.descripcion} ${c.info}`;
  modalLista.innerHTML = c.datos.map(d => `<li>${d}</li>`).join("");
  abrirModal();
}

function abrirModalFauna(f) {
  modalEtiqueta.textContent = f.continenteNombre;
  modalImagen.src = f.imagen;
  modalImagen.alt = f.nombre;
  modalTitulo.textContent = `${f.nombre} (${f.cientifico})`;
  modalTexto.textContent = f.descripcion;
  modalLista.innerHTML = f.caracteristicas.map(d => `<li>${d}</li>`).join("");
  abrirModal();
}

function abrirModalMaravilla(m) {
  modalEtiqueta.textContent = m.ubicacion;
  modalImagen.src = m.imagen;
  modalImagen.alt = m.nombre;
  modalTitulo.textContent = m.nombre;
  modalTexto.textContent = m.descripcion;
  modalLista.innerHTML = m.datos.map(d => `<li>${d}</li>`).join("");
  abrirModal();
}

function abrirModal() {
  modal.classList.add("visible");
}

function cerrarModal() {
  modal.classList.remove("visible");
}

// Delegación de eventos: escucha clics en toda la aplicación
// para detectar cualquier botón "Explorar" / "Ver más"
document.addEventListener("click", (evento) => {
  const boton = evento.target.closest(".btn-explorar");
  if (!boton) return;

  const { tipo, id } = boton.dataset;

  if (tipo === "continente") {
    abrirModalContinente(continentes.find(c => c.id === id));
  } else if (tipo === "fauna") {
    abrirModalFauna(fauna.find(f => f.id === id));
  } else if (tipo === "maravilla") {
    abrirModalMaravilla(maravillas.find(m => m.id === id));
  }
});

btnCerrarModal.addEventListener("click", cerrarModal);

// Cerrar el modal al hacer clic fuera de la tarjeta
modal.addEventListener("click", (evento) => {
  if (evento.target === modal) cerrarModal();
});

// Cerrar el modal con la tecla ESC
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") cerrarModal();
});

/* -----------------------------------------------------
   9. CARRUSEL DE IMÁGENES (Maravillas Naturales)
   ----------------------------------------------------- */
const carruselTrack = document.getElementById("carruselTrack");
const carruselIndicadores = document.getElementById("carruselIndicadores");
const btnAnterior = document.getElementById("btnAnterior");
const btnSiguiente = document.getElementById("btnSiguiente");

let indiceActual = 0;
let temporizadorCarrusel = null;

function construirCarrusel() {
  carruselTrack.innerHTML = "";
  carruselIndicadores.innerHTML = "";

  maravillas.forEach((m, indice) => {
    const slide = document.createElement("div");
    slide.className = "carrusel-slide";
    slide.innerHTML = `
      <img src="${m.imagen}" alt="${m.nombre}">
      <div class="carrusel-slide-texto">
        <h3>${m.nombre}</h3>
        <p>${m.ubicacion}</p>
      </div>
    `;
    carruselTrack.appendChild(slide);

    const punto = document.createElement("button");
    punto.className = "indicador" + (indice === 0 ? " activo" : "");
    punto.addEventListener("click", () => irASlide(indice));
    carruselIndicadores.appendChild(punto);
  });
}

function irASlide(indice) {
  indiceActual = (indice + maravillas.length) % maravillas.length;
  carruselTrack.style.transform = `translateX(-${indiceActual * 100}%)`;

  document.querySelectorAll(".indicador").forEach((punto, i) => {
    punto.classList.toggle("activo", i === indiceActual);
  });
}

function siguienteSlide() {
  irASlide(indiceActual + 1);
}

function anteriorSlide() {
  irASlide(indiceActual - 1);
}

function iniciarAutoplay() {
  temporizadorCarrusel = setInterval(siguienteSlide, 5500);
}

function reiniciarAutoplay() {
  clearInterval(temporizadorCarrusel);
  iniciarAutoplay();
}

btnSiguiente.addEventListener("click", () => {
  siguienteSlide();
  reiniciarAutoplay();
});

btnAnterior.addEventListener("click", () => {
  anteriorSlide();
  reiniciarAutoplay();
});

/* -----------------------------------------------------
   10. INICIALIZACIÓN DE LA APLICACIÓN
   ----------------------------------------------------- */
function iniciarApp() {
  renderizarContinentes("todos");
  renderizarFauna("todos");
  renderizarMaravillas();
  construirCarrusel();
  iniciarAutoplay();
}

iniciarApp();