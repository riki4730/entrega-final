// importaciones
import { collection, getDocs } from 'firebase/firestore'
import { obtenerDb } from '../firebase/config'

// read del equipo
export async function obtenerEquipo() {
  const snapshot = await getDocs(collection(obtenerDb(), 'equipo'))
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
}
