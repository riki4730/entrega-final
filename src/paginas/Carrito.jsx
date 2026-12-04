// importaciones
import { Link } from 'react-router-dom'
import { useCarrito } from '../context/CarritoContext'
import { rutaImagen, imagenError } from '../utils/rutaImagen'
import './Carrito.css'

function Carrito() {
  const { items, eliminar, vaciar, total, cantidadTotal } = useCarrito()

  // carrito vacio
  if (items.length === 0) {
    return (
      <section>
        <h1 className="titulo-pagina">Tu carrito</h1>
        <p className="mensaje">Todavía no agregaste nada al carrito.</p>
        <Link to="/productos" className="boton">
          Ir a los productos
        </Link>
      </section>
    )
  }

  return (
    <section>
      <h1 className="titulo-pagina">Tu carrito</h1>
      <p className="subtitulo-pagina">
        {cantidadTotal} {cantidadTotal === 1 ? 'producto' : 'productos'} en el carrito
      </p>

      {/* productos del carrito */}
      <ul className="lista-filas">
        {items.map((item) => (
          <li key={item.id} className="fila">
            <img src={rutaImagen(item.imagen)} alt={item.nombre} onError={imagenError} />
            <div className="fila-datos">
              <strong>{item.nombre}</strong>
              <span>
                {item.cantidad} x ${Number(item.precio).toLocaleString('es-AR')}
              </span>
            </div>
            <p className="carrito-subtotal">
              ${(item.precio * item.cantidad).toLocaleString('es-AR')}
            </p>
            <button
              type="button"
              className="boton boton-chico boton-rojo"
              onClick={() => eliminar(item.id)}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>

      {/* total y vaciar */}
      <div className="carrito-resumen">
        <p className="carrito-total">
          Total: <strong>${total.toLocaleString('es-AR')}</strong>
        </p>
        <button type="button" className="boton boton-rojo" onClick={vaciar}>
          Vaciar carrito
        </button>
      </div>
    </section>
  )
}

export default Carrito
