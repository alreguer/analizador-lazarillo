// Guarda las etiquetas de la página donde se mostrarán el estado y los resultados.
const estado = document.getElementById("estado");
const celdas = {
  palabras: document.getElementById("total-palabras"),
  vocales: document.getElementById("total-vocales"),
  consonantes: document.getElementById("total-consonantes"),
  lazaro: document.getElementById("apariciones-lazaro"),
  ciego: document.getElementById("apariciones-ciego"),
  clerigo: document.getElementById("apariciones-clerigo"),
  arcipreste: document.getElementById("apariciones-arcipreste"),
  miMujer: document.getElementById("apariciones-mi-mujer"),
};

// Cuenta las apariciones de una palabra literal dentro de la lista de palabras.
function contarPalabra(palabras, literal) {
  return palabras.filter((palabra) => palabra === literal).length;
}

// Descarga, normaliza y analiza el texto para completar la tabla.
async function analizarTexto() {
  try {
    // La ruta relativa permite que la página funcione también bajo una ruta de GitHub Pages.
    const respuesta = await fetch("lazarillo_limpio.txt");
    if (!respuesta.ok) {
      throw new Error(`El servidor respondió con el estado ${respuesta.status}.`);
    }

    // Decodifica el archivo como UTF-8; TextDecoder reconoce y omite su BOM inicial.
    const bytes = await respuesta.arrayBuffer();
    const textoDecodificado = new TextDecoder("utf-8").decode(bytes);

    // Convierte el texto a NFC y minúsculas antes de aplicar las reglas del análisis.
    const texto = textoDecodificado.normalize("NFC").toLowerCase();

    // Cada secuencia continua de letras españolas indicadas forma una palabra.
    const palabras = texto.match(/[a-zñáéíóúü]+/g) || [];

    // Cuenta las vocales y consonantes incluidas explícitamente en las reglas.
    const vocales = (texto.match(/[aeiouáéíóúü]/g) || []).length;
    const consonantes = (texto.match(/[bcdfghjklmnñpqrstvwxyz]/g) || []).length;

    // Cuenta las palabras literales completas, sin incluir pronombres ni referencias indirectas.
    const lazaro = contarPalabra(palabras, "lázaro");
    const ciego = contarPalabra(palabras, "ciego");
    const clerigo = contarPalabra(palabras, "clérigo");
    const arcipreste = contarPalabra(palabras, "arcipreste");

    // Exige palabras completas y permite uno o más espacios en blanco entre ambas palabras.
    const miMujer =
      texto.match(/(?:^|[^a-zñáéíóúü])mi\s+mujer(?=$|[^a-zñáéíóúü])/g) || [];

    // Escribe las cantidades calculadas en sus celdas de la tabla.
    celdas.palabras.textContent = palabras.length.toLocaleString("es");
    celdas.vocales.textContent = vocales.toLocaleString("es");
    celdas.consonantes.textContent = consonantes.toLocaleString("es");
    celdas.lazaro.textContent = lazaro.toLocaleString("es");
    celdas.ciego.textContent = ciego.toLocaleString("es");
    celdas.clerigo.textContent = clerigo.toLocaleString("es");
    celdas.arcipreste.textContent = arcipreste.toLocaleString("es");
    celdas.miMujer.textContent = miMujer.length.toLocaleString("es");

    // Indica que la lectura y el análisis terminaron correctamente.
    estado.textContent = "Análisis completado.";
  } catch (error) {
    // Informa del fallo tanto en la página como en la consola, sin mostrar resultados inventados.
    console.error("No se pudo cargar o analizar lazarillo_limpio.txt:", error);
    estado.textContent =
      "No se pudo cargar o analizar lazarillo_limpio.txt. Comprueba que esté publicado junto a esta página.";
    estado.classList.add("error");
  }
}

// Inicia el análisis automáticamente al cargar el script.
analizarTexto();
