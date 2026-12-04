// importaciones
import { useState } from 'react'
import FormularioItem from './FormularioItem'
import Spinner from '../Spinner/Spinner'
import useCargar from '../../hooks/useCargar'
import { obtenerProductos, eliminarProducto } from '../../servicios/productosService'
import { rutaImagen, imagenError } from '../../utils/rutaImagen'

// gestion de productos: formulario + listado con editar y eliminar
function GestionProductos() {
  const { datos: productos, cargando, error, recargar } = useCargar(() => obtenerProductos(false))

  // estados
  const [editando, setEditando] = useState(null)
  const [mensaje, setMensaje] = useState(null)
  const [errorAccion, setErrorAccion] = useState(null)

  // despues de agregar o editar
  const handleGuardado = (texto) => {
    setEditando(null)
    setErrorAccion(null)
    setMensaje(texto)
    recargar()
  }

  // editar (sube al formulario)
  const handleEditar = (producto) => {
    setMensaje(null)
    setEditando(producto)
    document.getElementById('form-producto')?.scrollIntoView({ behavior: 'smooth' })
  }

  // eliminar
  const handleEliminar = async (producto) => {
    if (!window.confirm(`¿Eliminar "${producto.nombre}"?`)) return

    try {
      setErrorAccion(null)
      await eliminarProducto(producto.id)
      if (editando && editando.id === producto.id) setEditando(null)
      setMensaje('Producto eliminado')
      recargar()
    } catch (err) {
      // console de error al eliminar
      console.error(err)
      setErrorAccion('No se pudo eliminar el producto. Probá de nuevo.')
    }
  }

  return (
    <div className="gestion">
      {/* formulario */}
      <FormularioItem
        productoEditando={editando}
        onGuardado={handleGuardado}
        onCancelar={() => setEditando(null)}
      />

      {/* listado */}
      <section className="gestion-lista">
        <h2>Listado de productos</h2>

        {mensaje && <p className="mensaje mensaje-ok">{mensaje}</p>}
        {errorAccion && <p className="mensaje mensaje-error">{errorAccion}</p>}
        {cargando && <Spinner texto="Cargando productos..." />}
        {error && <p className="mensaje mensaje-error">{error}</p>}
        {!cargando && !error && productos.length === 0 && (
          <p className="mensaje">No hay productos todavía. Cargá el primero con el formulario.</p>
        )}

        <ul className="lista-filas">
          {productos.map((producto) => (
            <li key={producto.id} className="fila">
              <img src={rutaImagen(producto.imagen)} alt={producto.nombre} onError={imagenError} />
              <div className="fila-datos">
                <strong>
                  {producto.nombre}
                  {producto.oferta && <span className="etiqueta">Oferta</span>}
                </strong>
                <span>
                  {producto.categoria} · ${Number(producto.precio).toLocaleString('es-AR')} · Stock:{' '}
                  {producto.stock}
                </span>
              </div>
              <div className="fila-botones">
                <button
                  type="button"
                  className="boton boton-chico"
                  onClick={() => handleEditar(producto)}
                >
                  Editar
                </button>
                <button
                  type="button"
                  className="boton boton-chico boton-rojo"
                  onClick={() => handleEliminar(producto)}
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default GestionProductos
