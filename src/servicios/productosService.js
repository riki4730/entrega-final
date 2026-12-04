// importaciones
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
} from 'firebase/firestore'
import { obtenerDb } from '../firebase/config'

// read (todos o solo los que estan en oferta)
export async function obtenerProductos(soloOfertas = false) {
  const ref = collection(obtenerDb(), 'productos')
  const consulta = soloOfertas ? query(ref, where('oferta', '==', true)) : ref
  const snapshot = await getDocs(consulta)
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
}

// create
export async function crearProducto(producto) {
  return addDoc(collection(obtenerDb(), 'productos'), producto)
}

// update
export async function actualizarProducto(id, producto) {
  return updateDoc(doc(obtenerDb(), 'productos', id), producto)
}

// delete
export async function eliminarProducto(id) {
  return deleteDoc(doc(obtenerDb(), 'productos', id))
}
