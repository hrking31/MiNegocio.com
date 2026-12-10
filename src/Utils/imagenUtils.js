// Preparación de imágenes antes de subirlas a Firebase Storage.
//
// Sin esto, una foto de celular de 8 MB se guardaba tal cual y todos los
// visitantes del catálogo la descargaban completa: el almacenamiento y el
// ancho de banda son la parte cara de Firebase. Además, al ser una demo
// pública, un archivo enorme subido a propósito dispararía el costo.
//
// Los mismos límites están replicados en storage.rules, del lado del
// servidor: acá son para dar un mensaje claro al usuario, allá para que no
// se puedan saltar.

export const MAX_IMAGENES_POR_EQUIPO = 5;

// Tope de lo que se acepta subir ya comprimido. Debe coincidir con el
// límite de storage.rules.
export const MAX_BYTES_SUBIDA = 3 * 1024 * 1024;

// Un archivo más grande que esto ni siquiera se intenta procesar: cargarlo
// en memoria para comprimirlo colgaría el navegador.
const MAX_BYTES_ARCHIVO_ORIGINAL = 20 * 1024 * 1024;

// Lado máximo (ancho o alto) de la imagen ya redimensionada. 1600px cubre
// de sobra una pantalla grande mostrando la foto del equipo.
const LADO_MAXIMO_PX = 1600;

const CALIDAD = 0.82;

const TIPOS_PERMITIDOS = ["image/jpeg", "image/png", "image/webp"];

const formatearMB = (bytes) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;

// WebP pesa bastante menos que JPEG con la misma calidad y conserva la
// transparencia de los PNG. Se comprueba una sola vez y se recuerda.
let soporteWebp = null;
const navegadorSoportaWebp = () => {
  if (soporteWebp !== null) return soporteWebp;
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  soporteWebp = canvas.toDataURL("image/webp").startsWith("data:image/webp");
  return soporteWebp;
};

const cargarImagen = (file) =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("No se pudo leer la imagen. ¿El archivo está dañado?"));
    };
    img.src = url;
  });

const canvasABlob = (canvas, tipo) =>
  new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error("No se pudo procesar la imagen."));
      },
      tipo,
      CALIDAD,
    );
  });

const cambiarExtension = (nombre, tipo) => {
  const extension = tipo === "image/webp" ? "webp" : "jpg";
  const sinExtension = nombre.replace(/\.[^./\\]+$/, "");
  return `${sinExtension}.${extension}`;
};

/**
 * Valida un archivo elegido por el usuario y devuelve una versión
 * redimensionada y comprimida, lista para subir.
 *
 * Lanza un Error con un mensaje ya escrito para mostrarle al usuario si el
 * archivo no sirve (tipo no soportado, demasiado grande, o corrupto).
 */
export const prepararImagenParaSubir = async (file) => {
  if (!TIPOS_PERMITIDOS.includes(file.type)) {
    throw new Error(
      `"${file.name}" no es una imagen válida. Solo se aceptan archivos JPG, PNG o WebP.`,
    );
  }

  if (file.size > MAX_BYTES_ARCHIVO_ORIGINAL) {
    throw new Error(
      `"${file.name}" pesa ${formatearMB(file.size)} y el máximo es ${formatearMB(
        MAX_BYTES_ARCHIVO_ORIGINAL,
      )}. Reducila antes de subirla.`,
    );
  }

  const img = await cargarImagen(file);

  const escala = Math.min(
    1,
    LADO_MAXIMO_PX / Math.max(img.naturalWidth, img.naturalHeight),
  );
  const ancho = Math.round(img.naturalWidth * escala);
  const alto = Math.round(img.naturalHeight * escala);

  const canvas = document.createElement("canvas");
  canvas.width = ancho;
  canvas.height = alto;
  canvas.getContext("2d").drawImage(img, 0, 0, ancho, alto);

  const tipoSalida = navegadorSoportaWebp() ? "image/webp" : "image/jpeg";
  const blob = await canvasABlob(canvas, tipoSalida);

  // Una imagen ya optimizada puede salir más pesada después de recomprimirla
  // (sobre todo si no hubo que redimensionarla). En ese caso conviene el
  // original, siempre que respete el tope de subida.
  if (blob.size >= file.size && file.size <= MAX_BYTES_SUBIDA) {
    return file;
  }

  if (blob.size > MAX_BYTES_SUBIDA) {
    throw new Error(
      `"${file.name}" sigue pesando ${formatearMB(blob.size)} después de comprimirla y el máximo es ${formatearMB(
        MAX_BYTES_SUBIDA,
      )}.`,
    );
  }

  return new File([blob], cambiarExtension(file.name, tipoSalida), {
    type: tipoSalida,
    lastModified: Date.now(),
  });
};

/**
 * Procesa varios archivos a la vez respetando el cupo de imágenes que le
 * queda al equipo. Nunca lanza: devuelve las que se pudieron preparar y los
 * mensajes de las que no, para mostrarlos todos juntos.
 */
export const prepararImagenesParaSubir = async (files, cupoDisponible) => {
  const errores = [];
  const seleccionados = Array.from(files);

  if (cupoDisponible <= 0) {
    return {
      imagenes: [],
      errores: [
        `Ya alcanzaste el máximo de ${MAX_IMAGENES_POR_EQUIPO} imágenes por equipo.`,
      ],
    };
  }

  if (seleccionados.length > cupoDisponible) {
    errores.push(
      `Solo se agregaron las primeras ${cupoDisponible}: el máximo es ${MAX_IMAGENES_POR_EQUIPO} imágenes por equipo.`,
    );
  }

  const imagenes = [];
  for (const file of seleccionados.slice(0, cupoDisponible)) {
    try {
      imagenes.push(await prepararImagenParaSubir(file));
    } catch (error) {
      errores.push(error.message);
    }
  }

  return { imagenes, errores };
};
