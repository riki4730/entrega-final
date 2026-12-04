// importaciones
import { useState } from 'react'
import { useCarrito } from '../../context/CarritoContext'
import { rutaImagen, imagenError } from '../../utils/rutaImagen'
import './Productos.css'

function Item({ id, nombre, precio, categoria, stock, imagen, oferta }) {
  const { agregar, cantidadEnCarrito } = useCarrito()

  // estados
  const [cantidad, setCantidad] = useState(1)
  const [aviso, setAviso] = useState('')

  // stock que todavia se puede agregar (descontando lo que ya esta en el carrito)
  const disponible = Number(stock) - cantidadEnCarrito(id)

  // contador
  const sumar = () => {
    if (cantidad < disponible) setCantidad(cantidad + 1)
  }

  const restar = () => {
    if (cantidad > 1) setCantidad(cantidad - 1)
  }

  // agregar al carrito
  const agregarAlCarrito = () => {
    agregar({ id, nombre, precio, stock, imagen }, cantidad)
    setCantidad(1)
    setAviso('¡Agregado al carrito!')
    setTimeout(() => setAviso(''), 1500)
  }

  return (
    <div className="item">
      <div className="item-imagen">
        <img src={rutaImagen(imagen)} alt={nombre} onError={imagenError} />
        {oferta && <span className="item-oferta">Oferta</span>}
      </div>

      <h3>{nombre}</h3>
      <p className="item-categoria">{categoria}</p>
      <p className="item-precio">${Number(precio).toLocaleString('es-AR')}</p>
      <p className="item-stock">Stock: {stock}</p>

      {disponible > 0 ? (
        <>
          <div className="item-contador">
            <button type="button" onClick={restar} aria-label="Restar uno">
              -
            </button>
            <span>{cantidad}</span>
            <button type="button" onClick={sumar} aria-label="Sumar uno">
              +
            </button>
          </div>

          <button type="button" className="boton" onClick={agregarAlCarrito}>
            Agregar al carrito
          </button>
        </>
      ) : (
        <button type="button" className="boton" disabled>
          {Number(stock) > 0 ? 'Máximo en el carrito' : 'Sin stock'}
        </button>
      )}

      {aviso && <p className="item-aviso">{aviso}</p>}
    </div>
  )
}

export default Item
