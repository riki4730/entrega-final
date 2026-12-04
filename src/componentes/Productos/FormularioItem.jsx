// importaciones
import { useEffect, useState } from 'react'
import { crearProducto, actualizarProducto } from '../../servicios/productosService'

const formInicial = { nombre: '', precio: '', stock: '', categoria: '', imagen: '', oferta: false }

// la imagen puede ser una url de la web o el nombre de un archivo de src/assets
const esUrl = /^https?:\/\/\S+$/i
const esArchivo = /^[\w.-]+\.(jpg|jpeg|png|webp|gif|svg)$/i

// formulario para agregar o editar un producto
// si viene productoEditando es editar, si no es agregar
function FormularioItem({ productoEditando, onGuardado, onCancelar }) {
  // estados
  const [datos, setDatos] = useState(formInicial)
  const [errores, setErrores] = useState({})
  const [enviando, setEnviando] = useState(false)
  const [errorEnvio, setErrorEnvio] = useState(null)

  // cuando se elige editar, cargamos los datos en el formulario
  useEffect(() => {
    if (productoEditando) {
      setDatos({
        nombre: productoEditando.nombre ?? '',
        precio: productoEditando.precio ?? '',
        stock: productoEditando.stock ?? '',
        categoria: productoEditando.categoria ?? '',
        imagen: productoEditando.imagen ?? '',
        oferta: Boolean(productoEditando.oferta),
      })
    } else {
      setDatos(formInicial)
    }
    setErrores({})
    setErrorEnvio(null)
  }, [productoEditando])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setDatos({ ...datos, [name]: type === 'checkbox' ? checked : value })
  }

  // validaciones
  const validar = () => {
    const nuevos = {}

    if (!datos.nombre.trim()) {
      nuevos.nombre = 'El nombre es obligatorio'
    }

    if (datos.precio === '' || Number(datos.precio) <= 0) {
      nuevos.precio = 'El precio tiene que ser mayor a 0'
    }

    if (datos.stock === '' || !Number.isInteger(Number(datos.stock)) || Number(datos.stock) < 0) {
      nuevos.stock = 'El stock tiene que ser un número entero (0 o más)'
    }

    if (!datos.categoria.trim()) {
      nuevos.categoria = 'La categoría es obligatoria'
    }

    const imagen = datos.imagen.trim()
    if (!imagen) {
      nuevos.imagen = 'La imagen es obligatoria'
    } else if (!esUrl.test(imagen) && !esArchivo.test(imagen)) {
      nuevos.imagen = 'Poné una URL (https://...) o el nombre de un archivo (remera-negra.jpg)'
    }

    return nuevos
  }

  // enviar el formulario
  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorEnvio(null)

    const nuevosErrores = validar()
    setErrores(nuevosErrores)
    if (Object.keys(nuevosErrores).length > 0) return

    const producto = {
      nombre: datos.nombre.trim(),
      precio: Number(datos.precio),
      stock: Number(datos.stock),
      categoria: datos.categoria.trim(),
      imagen: datos.imagen.trim(),
      oferta: datos.oferta,
    }

    try {
      setEnviando(true)
      if (productoEditando) {
        await actualizarProducto(productoEditando.id, producto)
      } else {
        await crearProducto(producto)
      }
      setDatos(formInicial)
      onGuardado(productoEditando ? 'Producto actualizado' : 'Producto agregado')
    } catch (error) {
      // console de error en envio
      console.error(error)
      setErrorEnvio('No se pudo guardar el producto. Probá de nuevo.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section className="formulario" id="form-producto">
      <h2>{productoEditando ? 'Editar producto' : 'Cargar nuevo producto'}</h2>

      {/* formulario */}
      <form onSubmit={handleSubmit} noValidate>
        <label>Nombre</label>
        <input type="text" name="nombre" value={datos.nombre} onChange={handleChange} />
        {errores.nombre && <span className="error-campo">{errores.nombre}</span>}

        <label>Precio</label>
        <input type="number" name="precio" min="0" value={datos.precio} onChange={handleChange} />
        {errores.precio && <span className="error-campo">{errores.precio}</span>}

        <label>Stock</label>
        <input type="number" name="stock" min="0" value={datos.stock} onChange={handleChange} />
        {errores.stock && <span className="error-campo">{errores.stock}</span>}

        <label>Categoría</label>
        <input type="text" name="categoria" value={datos.categoria} onChange={handleChange} />
        {errores.categoria && <span className="error-campo">{errores.categoria}</span>}

        <label>Imagen (URL o nombre de archivo)</label>
        <input
          type="text"
          name="imagen"
          value={datos.imagen}
          onChange={handleChange}
          placeholder="https://... o remera-negra.jpg"
        />
        {errores.imagen && <span className="error-campo">{errores.imagen}</span>}

        <label className="campo-check">
          <input type="checkbox" name="oferta" checked={datos.oferta} onChange={handleChange} />
          Producto en oferta (aparece en Inicio)
        </label>

        {errorEnvio && <p className="mensaje mensaje-error">{errorEnvio}</p>}

        <div className="formulario-botones">
          <button type="submit" className="boton" disabled={enviando}>
            {enviando ? 'Guardando...' : productoEditando ? 'Guardar cambios' : 'Agregar producto'}
          </button>
          {productoEditando && (
            <button type="button" className="boton" onClick={onCancelar} disabled={enviando}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </section>
  )
}

export default FormularioItem
