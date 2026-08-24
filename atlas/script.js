/* =========================================================
   script.js
   ---------------------------------------------------------
   Este archivo contiene TODA la lógica del proyecto:

   1) Dibujar los puntos del mapa a partir de "paises" (datos.js)
   2) Mostrar la ficha de información cuando se elige un país
   3) El buscador de países
   4) El quiz de preguntas

   Usa las variables "paises" y "preguntasQuiz" que vienen
   del archivo datos.js (por eso datos.js se carga ANTES que
   script.js en el index.html).
   ========================================================= */

/* ---------------------------------------------------------
   Variable para recordar qué país está seleccionado
   --------------------------------------------------------- */
let paisSeleccionadoId = null;

/* ===========================================================
   1) MAPA: dibujar un punto por cada país en el SVG
   =========================================================== */
function dibujarMapa() {
  const capa = document.getElementById("capaPaises");

  paises.forEach((pais) => {
    // Espacio de nombres necesario para crear elementos SVG con JS
    const NS = "http://www.w3.org/2000/svg";

    // Círculo (el punto que se puede clickear)
    const circulo = document.createElementNS(NS, "circle");
    circulo.setAttribute("cx", pais.x);
    circulo.setAttribute("cy", pais.y);
    circulo.setAttribute("r", 6);
    circulo.setAttribute("class", "punto-pais");
    circulo.setAttribute("id", "punto-" + pais.id);
    circulo.addEventListener("click", () => seleccionarPais(pais.id));

    // Pequeño texto con el nombre, al lado del punto
    const texto = document.createElementNS(NS, "text");
    texto.setAttribute("x", pais.x + 9);
    texto.setAttribute("y", pais.y + 3);
    texto.setAttribute("class", "etiqueta-pais");
    texto.textContent = pais.nombre;

    capa.appendChild(circulo);
    capa.appendChild(texto);
  });
}

/* ===========================================================
   2) FICHA: mostrar la información del país seleccionado
   =========================================================== */
function seleccionarPais(idPais) {
  const pais = paises.find((p) => p.id === idPais);
  if (!pais) return;

  paisSeleccionadoId = idPais;

  // Quitar el resaltado del punto anterior y resaltar el nuevo
  document.querySelectorAll(".punto-pais").forEach((punto) => {
    punto.classList.remove("seleccionado");
  });
  const puntoActual = document.getElementById("punto-" + idPais);
  if (puntoActual) puntoActual.classList.add("seleccionado");

  // Construir el HTML de la ficha con los datos del país
  const contenedor = document.getElementById("fichaContenido");
  contenedor.innerHTML = `
    <h3 class="ficha__nombre">${pais.nombre}</h3>

    <div class="ficha__dato">
      <strong>Región</strong>
      <span>${pais.region}</span>
    </div>
    <div class="ficha__dato">
      <strong>Capital</strong>
      <span>${pais.capital}</span>
    </div>
    <div class="ficha__dato">
      <strong>Población</strong>
      <span>${pais.poblacion}</span>
    </div>
    <div class="ficha__dato">
      <strong>Idioma</strong>
      <span>${pais.idioma}</span>
    </div>
    <div class="ficha__dato">
      <strong>Cultura</strong>
      <span>${pais.cultura}</span>
    </div>
    <div class="ficha__dato">
      <strong>Historia</strong>
      <span>${pais.historia}</span>
    </div>
    <div class="ficha__dato">
      <strong>Economía</strong>
      <span>${pais.economia}</span>
    </div>
  `;

  // Llevar la vista hacia la ficha (útil en celular, donde está más abajo)
  document.getElementById("ficha").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

/* ===========================================================
   3) BUSCADOR: encontrar un país por nombre
   =========================================================== */
function buscarPais() {
  const input = document.getElementById("inputBuscar");
  const mensaje = document.getElementById("mensajeBuscar");
  const texto = input.value.trim().toLowerCase();

  mensaje.textContent = "";

  if (texto === "") {
    mensaje.textContent = "Escribe el nombre de un país para buscar.";
    return;
  }

  // Buscamos coincidencias parciales (ej: "esta" encuentra "Estados Unidos")
  const encontrado = paises.find((p) =>
    p.nombre.toLowerCase().includes(texto)
  );

  if (encontrado) {
    seleccionarPais(encontrado.id);
  } else {
    mensaje.textContent = `No se encontró ningún país con el nombre "${input.value}".`;
  }
}

/* ===========================================================
   4) QUIZ
   =========================================================== */
let preguntaActualIndex = 0;
let puntaje = 0;

function iniciarQuiz() {
  preguntaActualIndex = 0;
  puntaje = 0;

  document.getElementById("quizInicio").classList.add("oculto");
  document.getElementById("quizResultado").classList.add("oculto");
  document.getElementById("quizPregunta").classList.remove("oculto");

  document.getElementById("quizTotal").textContent = preguntasQuiz.length;

  mostrarPregunta();
}

function mostrarPregunta() {
  const pregunta = preguntasQuiz[preguntaActualIndex];

  document.getElementById("quizNumero").textContent = preguntaActualIndex + 1;
  document.getElementById("quizTexto").textContent = pregunta.pregunta;
  document.getElementById("quizFeedback").textContent = "";
  document.getElementById("btnSiguiente").classList.add("oculto");

  const contenedorOpciones = document.getElementById("quizOpciones");
  contenedorOpciones.innerHTML = "";

  pregunta.opciones.forEach((opcionTexto, indice) => {
    const boton = document.createElement("button");
    boton.textContent = opcionTexto;
    boton.addEventListener("click", () => responderPregunta(indice, boton));
    contenedorOpciones.appendChild(boton);
  });
}

function responderPregunta(indiceElegido, botonElegido) {
  const pregunta = preguntasQuiz[preguntaActualIndex];
  const esCorrecta = indiceElegido === pregunta.correcta;
  const feedback = document.getElementById("quizFeedback");
  const botones = document.querySelectorAll("#quizOpciones button");

  // Desactivar todos los botones tras responder
  botones.forEach((boton) => (boton.disabled = true));

  if (esCorrecta) {
    puntaje++;
    botonElegido.classList.add("correcta");
    feedback.textContent = "¡Correcto! 🎉";
    feedback.style.color = "var(--color-correcto)";
  } else {
    botonElegido.classList.add("incorrecta");
    // Mostrar también cuál era la correcta
    botones[pregunta.correcta].classList.add("correcta");
    feedback.textContent = "Incorrecto. La respuesta correcta está resaltada en verde.";
    feedback.style.color = "var(--color-incorrecto)";
  }

  document.getElementById("btnSiguiente").classList.remove("oculto");
}

function siguientePregunta() {
  preguntaActualIndex++;

  if (preguntaActualIndex < preguntasQuiz.length) {
    mostrarPregunta();
  } else {
    mostrarResultadoFinal();
  }
}

function mostrarResultadoFinal() {
  document.getElementById("quizPregunta").classList.add("oculto");
  document.getElementById("quizResultado").classList.remove("oculto");

  document.getElementById("quizPuntaje").textContent =
    `Obtuviste ${puntaje} de ${preguntasQuiz.length} respuestas correctas.`;
}

/* ===========================================================
   CONECTAR TODO CUANDO LA PÁGINA CARGA
   =========================================================== */
document.addEventListener("DOMContentLoaded", () => {
  // Mapa
  dibujarMapa();

  // Buscador (por botón y por tecla Enter)
  document.getElementById("btnBuscar").addEventListener("click", buscarPais);
  document.getElementById("inputBuscar").addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") buscarPais();
  });

  // Quiz
  document.getElementById("btnIniciarQuiz").addEventListener("click", iniciarQuiz);
  document.getElementById("btnSiguiente").addEventListener("click", siguientePregunta);
  document.getElementById("btnReiniciarQuiz").addEventListener("click", iniciarQuiz);
});
