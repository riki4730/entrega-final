// importaciones
import { createContext, useContext, useEffect, useState } from 'react'
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { auth } from '../firebase/config'

const AuthContext = createContext(null)

// provider (usuario logueado o no)
export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [cargando, setCargando] = useState(Boolean(auth))

  // escuchar si hay sesion iniciada
  useEffect(() => {
    if (!auth) return
    const cancelar = onAuthStateChanged(auth, (user) => {
      setUsuario(user)
      setCargando(false)
    })
    return cancelar
  }, [])

  const verificar = () => {
    if (!auth) {
      throw new Error('Firebase no está configurado (revisá el archivo .env)')
    }
  }

  const login = (email, password) => {
    verificar()
    return signInWithEmailAndPassword(auth, email, password)
  }

  const registro = (email, password) => {
    verificar()
    return createUserWithEmailAndPassword(auth, email, password)
  }

  const logout = () => {
    verificar()
    return signOut(auth)
  }

  return (
    <AuthContext.Provider value={{ usuario, cargando, login, registro, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// hook para usar el contexto
export function useAuth() {
  return useContext(AuthContext)
}
