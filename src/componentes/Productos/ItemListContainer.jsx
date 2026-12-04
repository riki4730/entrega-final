// importaciones
import Item from './Item'
import Spinner from '../Spinner/Spinner'
import useCargar from '../../hooks/useCargar'
import { obtenerProductos } from '../../servicios/productosService'
import './Productos.css'

// lista de productos de firestore (todos o solo los que estan en oferta)
function ItemListContainer({ titulo, soloOfertas = false }) {
  const { datos: productos, cargando, error } = useCargar(
    () => obtenerProductos(soloOfertas),
    [soloOfertas]
  )

  return (
    <section>
      <h2>{titulo}</h2>

      {cargando && <Spinner texto="Cargando productos..." />}
      {error && <p className="mensaje mensaje-error">{error}</p>}
      {!cargando && !error && productos.length === 0 && (
        <p className="mensaje">
          {soloOfertas
            ? 'Por ahora no hay productos en oferta.'
            : 'Todavía no hay productos cargados.'}
        </p>
      )}

      {/* lista */}
      <div className="lista-productos">
        {productos.map((prod) => (
          <Item
            key={prod.id}
            id={prod.id}
            nombre={prod.nombre}
            precio={prod.precio}
            categoria={prod.categoria}
            stock={prod.stock}
            imagen={prod.imagen}
            oferta={prod.oferta}
          />
        ))}
      </div>
    </section>
  )
}

export default ItemListContainer
