/* =========================================================
   datos.js
   ---------------------------------------------------------
   Aquí guardamos toda la información del proyecto:
   1) La lista de países de América (paises)
   2) Las preguntas del quiz (preguntasQuiz)

   Este archivo NO tiene lógica (no dibuja nada ni responde
   a clics). Solo contiene los datos. La lógica que usa estos
   datos está en script.js.

   ¿Cómo agregar un país nuevo?
   Copia uno de los objetos de abajo, pégalo al final del
   arreglo "paises" (antes del corchete que cierra "]") y
   cambia sus valores. Los campos "x" y "y" son la posición
   del punto en el mapa (en un lienzo de 500 x 640).
   ========================================================= */

const paises = [
  {
    id: "canada",
    nombre: "Canadá",
    capital: "Ottawa",
    poblacion: "38.9 millones (2023)",
    idioma: "Inglés y francés",
    region: "América del Norte",
    cultura: "País multicultural con fuerte influencia británica y francesa. Conocido por el hockey sobre hielo, sus parques naturales y su política de inmigración abierta.",
    historia: "Fue colonia francesa y luego británica. Se convirtió en un dominio autónomo en 1867 y logró su independencia total del Reino Unido en 1982, aunque sigue siendo parte de la Mancomunidad de Naciones.",
    economia: "Una de las economías más grandes del mundo, basada en recursos naturales (petróleo, madera, minerales), manufactura y servicios financieros.",
    x: 175, y: 55
  },
  {
    id: "eeuu",
    nombre: "Estados Unidos",
    capital: "Washington D.C.",
    poblacion: "335 millones (2023)",
    idioma: "Inglés",
    region: "América del Norte",
    cultura: "Cultura muy influyente a nivel mundial en cine, música y tecnología. Sociedad diversa formada por inmigrantes de todo el mundo.",
    historia: "Antigua colonia británica que declaró su independencia en 1776. Tras una guerra civil (1861-1865) y dos guerras mundiales, se consolidó como potencia mundial.",
    economia: "La economía más grande del mundo, líder en tecnología, finanzas, industria y agricultura.",
    x: 165, y: 150
  },
  {
    id: "mexico",
    nombre: "México",
    capital: "Ciudad de México",
    poblacion: "128 millones (2023)",
    idioma: "Español",
    region: "América del Norte",
    cultura: "Mezcla de tradiciones indígenas (mayas, aztecas) y españolas. Famoso por su gastronomía, música mariachi y el Día de Muertos.",
    historia: "Cuna de grandes civilizaciones prehispánicas. Fue colonia española desde 1521 hasta su independencia en 1821.",
    economia: "Una de las economías más grandes de América Latina, con fuerte industria manufacturera, turismo y exportaciones a Estados Unidos.",
    x: 130, y: 235
  },
  {
    id: "guatemala",
    nombre: "Guatemala",
    capital: "Ciudad de Guatemala",
    poblacion: "17.8 millones (2023)",
    idioma: "Español (y lenguas mayas)",
    region: "América Central",
    cultura: "Fuerte herencia maya viva en sus comunidades indígenas, textiles coloridos y tradiciones ancestrales.",
    historia: "Centro de la civilización maya. Fue colonia española y parte de las Provincias Unidas del Centro de América antes de independizarse en 1821.",
    economia: "Economía basada en la agricultura (café, banano, azúcar) y remesas de migrantes.",
    x: 148, y: 270
  },
  {
    id: "costarica",
    nombre: "Costa Rica",
    capital: "San José",
    poblacion: "5.2 millones (2023)",
    idioma: "Español",
    region: "América Central",
    cultura: "Conocida por su filosofía de vida 'Pura Vida', su compromiso con la naturaleza y por no tener ejército desde 1948.",
    historia: "Colonia española hasta 1821. Se independizó junto al resto de Centroamérica y desarrolló una democracia estable.",
    economia: "Basada en el ecoturismo, la exportación de café y piña, y servicios tecnológicos.",
    x: 168, y: 305
  },
  {
    id: "cuba",
    nombre: "Cuba",
    capital: "La Habana",
    poblacion: "11.2 millones (2023)",
    idioma: "Español",
    region: "El Caribe",
    cultura: "Rica tradición musical (son, salsa) y arquitectura colonial. Mezcla de raíces españolas y africanas.",
    historia: "Colonia española hasta 1898. En 1959 ocurrió la Revolución Cubana liderada por Fidel Castro, estableciendo un gobierno socialista.",
    economia: "Economía centralizada por el Estado, con importancia del turismo, azúcar y tabaco.",
    x: 225, y: 250
  },
  {
    id: "colombia",
    nombre: "Colombia",
    capital: "Bogotá",
    poblacion: "52 millones (2023)",
    idioma: "Español",
    region: "América del Sur",
    cultura: "Gran diversidad regional, cuna del vallenato y la cumbia. Rica biodiversidad entre el Caribe, los Andes y la Amazonía.",
    historia: "Parte del Virreinato de Nueva Granada bajo dominio español. Se independizó en 1810, con la independencia definitiva liderada por Simón Bolívar.",
    economia: "Economía diversa: café, flores, petróleo, minería y un sector de servicios en crecimiento.",
    x: 200, y: 335
  },
  {
    id: "venezuela",
    nombre: "Venezuela",
    capital: "Caracas",
    poblacion: "28 millones (2023)",
    idioma: "Español",
    region: "América del Sur",
    cultura: "Fusión de tradiciones indígenas, africanas y españolas, con el joropo como música y baile representativo.",
    historia: "Independizada de España en 1811, con Simón Bolívar como figura central de la independencia sudamericana.",
    economia: "Posee las mayores reservas de petróleo probadas del mundo, aunque ha enfrentado una fuerte crisis económica reciente.",
    x: 235, y: 325
  },
  {
    id: "peru",
    nombre: "Perú",
    capital: "Lima",
    poblacion: "34 millones (2023)",
    idioma: "Español (y quechua)",
    region: "América del Sur",
    cultura: "Heredero directo del Imperio Inca, famoso por Machu Picchu, su gastronomía reconocida mundialmente y sus tradiciones andinas.",
    historia: "Centro del Imperio Inca hasta la conquista española en 1532. Se independizó en 1821 con ayuda de San Martín y Bolívar.",
    economia: "Basada en la minería, la agricultura, la pesca y un turismo cultural muy fuerte.",
    x: 185, y: 400
  },
  {
    id: "brasil",
    nombre: "Brasil",
    capital: "Brasilia",
    poblacion: "216 millones (2023)",
    idioma: "Portugués",
    region: "América del Sur",
    cultura: "Cuna del carnaval, la samba y el fútbol. Alberga la mayor parte de la selva amazónica del mundo.",
    historia: "Colonia portuguesa desde 1500 hasta su independencia en 1822. Fue el último país americano en abolir la esclavitud (1888).",
    economia: "La economía más grande de América Latina, con fuerte industria, agricultura (soja, café) y minería.",
    x: 285, y: 420
  },
  {
    id: "chile",
    nombre: "Chile",
    capital: "Santiago",
    poblacion: "19.5 millones (2023)",
    idioma: "Español",
    region: "América del Sur",
    cultura: "País largo y estrecho con paisajes muy variados: desierto de Atacama, viñedos centrales y glaciares del sur.",
    historia: "Colonia española hasta su independencia en 1818, liderada por Bernardo O'Higgins y José de San Martín.",
    economia: "Uno de los mayores productores mundiales de cobre, junto con exportación de vino y fruta.",
    x: 210, y: 545
  },
  {
    id: "argentina",
    nombre: "Argentina",
    capital: "Buenos Aires",
    poblacion: "46 millones (2023)",
    idioma: "Español",
    region: "América del Sur",
    cultura: "Cuna del tango, el asado y el fútbol. Fuerte influencia de la inmigración italiana y española.",
    historia: "Colonia española hasta 1816, año de su independencia. Tuvo un siglo XX marcado por gobiernos militares y luego el retorno a la democracia en 1983.",
    economia: "Gran productor agrícola (soja, carne, trigo), con una industria diversa pero con historia de inestabilidad económica.",
    x: 245, y: 570
  }
];

/* =========================================================
   Preguntas del quiz
   ---------------------------------------------------------
   Cada pregunta tiene:
   - pregunta: el texto de la pregunta
   - opciones: un arreglo con 4 posibles respuestas
   - correcta: el índice (0,1,2 o 3) de la opción correcta

   Para agregar una pregunta nueva, copia un objeto completo,
   pégalo antes del corchete final "]" y cambia sus valores.
   ========================================================= */

const preguntasQuiz = [
  {
    pregunta: "¿Cuál es la capital de Canadá?",
    opciones: ["Toronto", "Ottawa", "Vancouver", "Montreal"],
    correcta: 1
  },
  {
    pregunta: "¿Qué imperio precolombino se desarrolló en la región de Perú?",
    opciones: ["Imperio Azteca", "Imperio Maya", "Imperio Inca", "Imperio Tolteca"],
    correcta: 2
  },
  {
    pregunta: "¿Qué idioma se habla principalmente en Brasil?",
    opciones: ["Español", "Portugués", "Francés", "Inglés"],
    correcta: 1
  },
  {
    pregunta: "¿En qué año declaró Estados Unidos su independencia?",
    opciones: ["1776", "1812", "1789", "1821"],
    correcta: 0
  },
  {
    pregunta: "¿Cuál es el principal producto de exportación de Chile?",
    opciones: ["Petróleo", "Café", "Cobre", "Banano"],
    correcta: 2
  },
  {
    pregunta: "¿Qué figura histórica lideró gran parte de la independencia sudamericana?",
    opciones: ["Simón Bolívar", "Napoleón Bonaparte", "George Washington", "Cristóbal Colón"],
    correcta: 0
  },
  {
    pregunta: "¿Cuál es la capital de Colombia?",
    opciones: ["Medellín", "Cali", "Bogotá", "Cartagena"],
    correcta: 2
  },
  {
    pregunta: "¿Qué país centroamericano no tiene ejército desde 1948?",
    opciones: ["Guatemala", "Costa Rica", "Panamá", "Honduras"],
    correcta: 1
  },
  {
    pregunta: "¿Qué baile es representativo de Argentina?",
    opciones: ["Salsa", "Samba", "Tango", "Cumbia"],
    correcta: 2
  },
  {
    pregunta: "¿Qué país fue colonia portuguesa en América?",
    opciones: ["Argentina", "Brasil", "Venezuela", "Chile"],
    correcta: 1
  }
];
