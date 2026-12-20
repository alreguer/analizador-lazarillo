// Guarda las etiquetas donde se mostrarán el estado y los resultados.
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

// Cuenta cuántas palabras coinciden exactamente con el literal indicado.
function contarPalabra(palabras, literal) {
  return palabras.filter((palabra) => palabra === literal).length;
}

// Obtiene, normaliza y analiza el texto para completar la tabla.
async function analizarTexto() {
  try {
    // Usa una ruta relativa para que funcione tanto en la raíz como en un proyecto de GitHub Pages.
    const respuesta = await fetch("lazarillo_limpio.txt");
    if (!respuesta.ok) {
      throw new Error(`El servidor respondió con el estado ${respuesta.status}.`);
    }

    // Decodifica el archivo como UTF-8; TextDecoder elimina el BOM inicial si está presente.
    const bytes = await respuesta.arrayBuffer();
    const textoDecodificado = new TextDecoder("utf-8").decode(bytes);

    // Normaliza a NFC y convierte a minúsculas para que el análisis no distinga mayúsculas.
    const texto = textoDecodificado.normalize("NFC").toLowerCase();

    // Cada secuencia continua de las letras permitidas cuenta como una palabra.
    const palabras = texto.match(/[a-zñáéíóúü]+/g) || [];

    // Cuenta las vocales y consonantes incluidas explícitamente en las reglas.
    const vocales = (texto.match(/[aeiouáéíóúü]/g) || []).length;
    const consonantes = (texto.match(/[bcdfghjklmnñpqrstvwxyz]/g) || []).length;

    // Cuenta únicamente los literales exactos como palabras completas.
    const lazaro = contarPalabra(palabras, "lázaro");
    const ciego = contarPalabra(palabras, "ciego");
    const clerigo = contarPalabra(palabras, "clérigo");
    const arcipreste = contarPalabra(palabras, "arcipreste");

    // Exige palabras completas y permite espacios o saltos de línea entre ambas.
    const miMujer =
      texto.match(/(?:^|[^a-zñáéíóúü])mi\s+mujer(?=$|[^a-zñáéíóúü])/g) || [];

    // Presenta cada cantidad en la celda correspondiente.
    celdas.palabras.textContent = palabras.length.toLocaleString("es");
    celdas.vocales.textContent = vocales.toLocaleString("es");
    celdas.consonantes.textContent = consonantes.toLocaleString("es");
    celdas.lazaro.textContent = lazaro.toLocaleString("es");
    celdas.ciego.textContent = ciego.toLocaleString("es");
    celdas.clerigo.textContent = clerigo.toLocaleString("es");
    celdas.arcipreste.textContent = arcipreste.toLocaleString("es");
    celdas.miMujer.textContent = miMujer.length.toLocaleString("es");

    // Confirma que el análisis terminó correctamente.
    estado.textContent = "Análisis completado.";
  } catch (error) {
    // Informa del fallo en la página y en la consola sin mostrar resultados incompletos.
    console.error("No se pudo cargar o analizar lazarillo_limpio.txt:", error);
    estado.textContent =
      "No se pudo cargar o analizar lazarillo_limpio.txt. Comprueba que esté publicado junto a esta página.";
    estado.classList.add("error");
  }
}

// Inicia automáticamente el análisis al cargar este archivo JavaScript.
analizarTexto();
