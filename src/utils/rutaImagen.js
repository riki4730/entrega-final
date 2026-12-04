// imagen gris por si una imagen no carga
const svg =
  "<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'>" +
  "<rect width='200' height='200' fill='#ddd'/>" +
  "<text x='100' y='105' font-size='14' text-anchor='middle' fill='#888' font-family='Arial'>Sin imagen</text>" +
  '</svg>'

const SIN_IMAGEN = `data:image/svg+xml,${encodeURIComponent(svg)}`

// devuelve la ruta de la imagen: url de la web o archivo de src/assets
export function rutaImagen(imagen) {
  if (!imagen) return SIN_IMAGEN
  if (imagen.startsWith('http')) return imagen
  return new URL(`../assets/${imagen}`, import.meta.url).href
}

// para usar en el onError de las imagenes
export function imagenError(e) {
  e.target.onerror = null
  e.target.src = SIN_IMAGEN
}
