// importaciones
import { Link } from 'react-router-dom'
import ItemListContainer from '../componentes/Productos/ItemListContainer'
import './Inicio.css'

function Inicio() {
  return (
    <>
      {/* portada */}
      <section className="portada">
        <h1>Bienvenido a Mi Tienda de Ropa</h1>
        <p>Remeras, jeans, buzos y camperas para todos los días.</p>
        <Link to="/productos" className="boton">
          Ver todos los productos
        </Link>
      </section>

      {/* productos en oferta */}
      <ItemListContainer titulo="Productos en oferta" soloOfertas />
    </>
  )
}

export default Inicio
