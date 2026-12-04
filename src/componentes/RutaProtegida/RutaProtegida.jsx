// importaciones
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Spinner from '../Spinner/Spinner'

// solo deja pasar si hay usuario logueado
function RutaProtegida({ children }) {
  const { usuario, cargando } = useAuth()
  const location = useLocation()

  if (cargando) {
    return <Spinner texto="Verificando sesión..." />
  }

  // si no esta logueado va al login (y guardamos a donde queria ir)
  if (!usuario) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }

  return children
}

export default RutaProtegida
