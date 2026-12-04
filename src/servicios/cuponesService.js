// importaciones
import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore'
import { obtenerDb } from '../firebase/config'

// read
export async function obtenerCupones() {
  const snapshot = await getDocs(collection(obtenerDb(), 'cupones'))
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
}

// create
export async function crearCupon(cupon) {
  return addDoc(collection(obtenerDb(), 'cupones'), cupon)
}

// delete
export async function eliminarCupon(id) {
  return deleteDoc(doc(obtenerDb(), 'cupones', id))
}
