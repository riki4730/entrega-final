// importaciones
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useCarrito } from '../../context/CarritoContext'
import styles from './Header.module.css'

function Header() {
  const { usuario, logout } = useAuth()
  const { cantidadTotal } = useCarrito()
  const navigate = useNavigate()

  // marca el link activo
  const claseLink = ({ isActive }) => (isActive ? styles.activo : undefined)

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
    <header className={styles.header}>
      {/* logo */}
      <Link to="/" className={styles.logo}>
        Mi Tienda de Ropa
      </Link>

      {/* nav */}
      <nav className={styles.nav}>
        <NavLink to="/" end className={claseLink}>
          Inicio
        </NavLink>
        <NavLink to="/productos" className={claseLink}>
          Productos
        </NavLink>
        <NavLink to="/nosotros" className={claseLink}>
          Nosotros
        </NavLink>
        <NavLink to="/carrito" className={claseLink}>
          Carrito
          {cantidadTotal > 0 && <span className={styles.contador}>{cantidadTotal}</span>}
        </NavLink>

        {/* si hay usuario logueado */}
        {usuario ? (
          <>
            <NavLink to="/gestion" className={claseLink}>
              Gestión
            </NavLink>
            <NavLink to="/perfil" className={claseLink}>
              Perfil
            </NavLink>
            <button type="button" className={styles.salir} onClick={cerrarSesion}>
              Salir
            </button>
          </>
        ) : (
          <NavLink to="/login" className={claseLink}>
            Ingresar
          </NavLink>
        )}
      </nav>
    </header>
  )
}

export default Header
