import { modelocomentarios} from "../model/words.model.js";

const comentarios = [
  { texto: "El empaque venía muy protegido y en excelente estado." },
  { texto: "No funcionó desde el primer día, muy decepcionado." },
  { texto: "Buen producto y mejor de lo que esperaba." },
  { texto: "El tamaño no coincide con lo publicado." },
  { texto: "Llegó antes de la fecha estimada, muy satisfecho." },
  { texto: "El manual de instrucciones es confuso." },
  { texto: "Material resistente y de buena calidad." },
  { texto: "Mala atención, no resolvieron mi problema." },
  { texto: "Perfecto para lo que necesitaba, lo recomiendo." },
  { texto: "El envío tardó demasiado sin justificación." },
  { texto: "Fácil instalación y funcionamiento impecable." },
  { texto: "El producto vino con piezas faltantes." },
  { texto: "Buen precio y calidad aceptable." },
  { texto: "No era compatible con mi equipo." },
  { texto: "Excelente compra, volveré a pedir aquí." },
  { texto: "La batería dura muy poco." },
  { texto: "Cumple con lo que promete." },
  { texto: "El color es más claro que en las fotos." },
  { texto: "Muy buena experiencia de compra." },
  { texto: "Demasiado frágil, no lo volvería a comprar." },
  { texto: "Producto ligero y fácil de transportar." },
  { texto: "La entrega fue muy descuidada." },
  { texto: "Funciona perfectamente desde que lo compré." },
  { texto: "El precio es alto para la calidad que ofrece." },
  { texto: "Envío rápido y producto en perfecto estado." },
  { texto: "No corresponde al modelo anunciado." },
  { texto: "Muy satisfecho con la relación calidad-precio." },
  { texto: "Requiere un poco de montaje pero es sencillo." },
  { texto: "No incluye todos los accesorios que prometía." },
  { texto: "Me encantó, ideal para uso diario." }
];


const palabrasVacias = ["la","con", "a", "de", "como", "el", "mi", "y", "es", "si", "me", "que", "pero", "no"];

function limpiarTexto(texto) {
  return texto
    .toLowerCase()
    .replace(/[^\p{L}\s]/gu, '')
    .split(/\s+/)
    .filter(palabra => palabra && !palabrasVacias.includes(palabra));
}

function analizarSentimiento(texto) {
  const positivo = ["excelente", "bueno", "rápido", "recomendado", "satisfecho", "encanta", "cumple", "completo", "agradable", "perfecto"];
  const negativo = ["malo", "lento", "dañado", "mala", "peor", "caro", "defectuoso", "talla", "no", "diferente", "fragil"];

  const palabras = limpiarTexto(texto);
  let score = 0;
  palabras.forEach(p => {
    if (positivo.includes(p)) score++;
    if (negativo.includes(p)) score--;
  });

  if (score > 0) return "positivo";
  if (score < 0) return "negativo";
  return "neutro";
}

export const procesarComentarios = async (req, res) => {
  try {
    const comentariosProcesados = comentarios.map((comentario) => {
      const palabrasLimpias = limpiarTexto(comentario.texto);
      const textoLimpio = palabrasLimpias.join(" ");
      const sentimiento = analizarSentimiento(comentario.texto);

      return {
        original: comentario.texto,
        limpio: textoLimpio,
        palabrasClave: palabrasLimpias,
        sentimiento
      };
    });

    await modelocomentarios.insertMany(comentariosProcesados);

    console.log("Comentarios guardados exitosamente.");
    res.json({ mensaje: "Comentarios procesados y guardados exitosamente" });
  } catch (err) {
    console.error("Error al guardar comentarios:", err);
    res.status(500).json({ error: "Error al procesar comentarios" });
  }
};

export const test = () => {
  console.log("llamando al controlador");
};
