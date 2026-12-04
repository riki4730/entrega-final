// importaciones
import { collection, getDocs, doc, writeBatch } from 'firebase/firestore'
import { obtenerDb } from '../firebase/config'
import { productosIniciales, equipoInicial } from '../data/datosIniciales'

// carga productos y equipo de ejemplo, solo si la coleccion esta vacia
export async function cargarDatosIniciales() {
  const db = obtenerDb()
  const batch = writeBatch(db)
  let productosCargados = 0
  let equipoCargado = 0

  const productos = await getDocs(collection(db, 'productos'))
  if (productos.empty) {
    productosIniciales.forEach((p) => batch.set(doc(collection(db, 'productos')), p))
    productosCargados = productosIniciales.length
  }

  const equipo = await getDocs(collection(db, 'equipo'))
  if (equipo.empty) {
    equipoInicial.forEach((e) => batch.set(doc(collection(db, 'equipo')), e))
    equipoCargado = equipoInicial.length
  }

  if (productosCargados || equipoCargado) {
    await batch.commit()
  }

  return { productosCargados, equipoCargado }
}
