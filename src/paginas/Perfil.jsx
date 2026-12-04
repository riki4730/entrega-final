// importaciones
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// perfil (ruta protegida)
function Perfil() {
  const { usuario, logout } = useAuth()
  const navigate = useNavigate()

  const cerrarSesion = async () => {
    try {
      await logout()
      navigate('/')
    } catch (error) {
      // console de error al cerrar sesion
      console.error(error)
    }
  }

  return (
    <section>
      <h1 className="titulo-pagina">Mi perfil</h1>

      <div className="formulario" style={{ marginTop: 0 }}>
        <p>Sesión iniciada con:</p>
        <p style={{ fontWeight: 'bold', margin: '5px 0 15px', wordBreak: 'break-all' }}>
          {usuario.email}
        </p>
        <button type="button" className="boton boton-rojo" onClick={cerrarSesion}>
          Cerrar sesión
        </button>
      </div>
    </section>
  )
}

export default Perfil
