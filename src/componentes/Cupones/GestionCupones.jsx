// importaciones
import { useState } from 'react'
import Spinner from '../Spinner/Spinner'
import useCargar from '../../hooks/useCargar'
import { obtenerCupones, crearCupon, eliminarCupon } from '../../servicios/cuponesService'

const formInicial = { codigo: '', descuento: '' }

// gestion de cupones: crear y eliminar
function GestionCupones() {
  const { datos: cupones, cargando, error, recargar } = useCargar(obtenerCupones)

  // estados
  const [datos, setDatos] = useState(formInicial)
  const [errores, setErrores] = useState({})
  const [enviando, setEnviando] = useState(false)
  const [mensaje, setMensaje] = useState(null)
  const [errorAccion, setErrorAccion] = useState(null)

  const handleChange = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value })
  }

  // validaciones
  const validar = () => {
    const nuevos = {}
    const codigo = datos.codigo.trim().toUpperCase()

    if (!codigo) {
      nuevos.codigo = 'El código es obligatorio'
    } else if (!/^[A-Z0-9]+$/.test(codigo)) {
      nuevos.codigo = 'Solo letras y números, sin espacios'
    } else if (cupones.some((c) => c.codigo === codigo)) {
      nuevos.codigo = 'Ese código ya existe'
    }

    const descuento = Number(datos.descuento)
    if (datos.descuento === '' || !Number.isInteger(descuento) || descuento < 1 || descuento > 100) {
      nuevos.descuento = 'El descuento tiene que ser un número entre 1 y 100'
    }

    return nuevos
  }

  // crear cupon
  const handleSubmit = async (e) => {
    e.preventDefault()
    setMensaje(null)
    setErrorAccion(null)

    const nuevosErrores = validar()
    setErrores(nuevosErrores)
    if (Object.keys(nuevosErrores).length > 0) return

    try {
      setEnviando(true)
      await crearCupon({
        codigo: datos.codigo.trim().toUpperCase(),
        descuento: Number(datos.descuento),
      })
      setDatos(formInicial)
      setMensaje('Cupón creado')
      recargar()
    } catch (err) {
      // console de error en envio
      console.error(err)
      setErrorAccion('No se pudo crear el cupón. Probá de nuevo.')
    } finally {
      setEnviando(false)
    }
  }

  // eliminar cupon
  const handleEliminar = async (cupon) => {
    if (!window.confirm(`¿Eliminar el cupón ${cupon.codigo}?`)) return

    try {
      setMensaje(null)
      setErrorAccion(null)
      await eliminarCupon(cupon.id)
      setMensaje('Cupón eliminado')
      recargar()
    } catch (err) {
      // console de error al eliminar
      console.error(err)
      setErrorAccion('No se pudo eliminar el cupón. Probá de nuevo.')
    }
  }

  return (
    <div className="gestion">
      {/* formulario */}
      <section className="formulario">
        <h2>Crear cupón</h2>

        <form onSubmit={handleSubmit} noValidate>
          <label>Código</label>
          <input
            type="text"
            name="codigo"
            value={datos.codigo}
            onChange={handleChange}
            placeholder="Ej: VERANO20"
          />
          {errores.codigo && <span className="error-campo">{errores.codigo}</span>}

          <label>Descuento (%)</label>
          <input
            type="number"
            name="descuento"
            min="1"
            max="100"
            value={datos.descuento}
            onChange={handleChange}
            placeholder="Ej: 20"
          />
          {errores.descuento && <span className="error-campo">{errores.descuento}</span>}

          <div className="formulario-botones">
            <button type="submit" className="boton" disabled={enviando}>
              {enviando ? 'Creando...' : 'Crear cupón'}
            </button>
          </div>
        </form>
      </section>

      {/* listado */}
      <section className="gestion-lista">
        <h2>Cupones</h2>

        {mensaje && <p className="mensaje mensaje-ok">{mensaje}</p>}
        {errorAccion && <p className="mensaje mensaje-error">{errorAccion}</p>}
        {cargando && <Spinner texto="Cargando cupones..." />}
        {error && <p className="mensaje mensaje-error">{error}</p>}
        {!cargando && !error && cupones.length === 0 && (
          <p className="mensaje">Todavía no hay cupones.</p>
        )}

        <ul className="lista-filas">
          {cupones.map((cupon) => (
            <li key={cupon.id} className="fila">
              <div className="fila-datos">
                <strong>{cupon.codigo}</strong>
                <span>{cupon.descuento}% de descuento</span>
              </div>
              <button
                type="button"
                className="boton boton-chico boton-rojo"
                onClick={() => handleEliminar(cupon)}
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default GestionCupones
