// importaciones
import { useState } from 'react'
import GestionProductos from '../componentes/Productos/GestionProductos'
import GestionCupones from '../componentes/Cupones/GestionCupones'
import { cargarDatosIniciales } from '../servicios/datosInicialesService'
import './Gestion.css'

// panel de gestión (ruta protegida)
function Gestion() {
  // estados
  const [pestania, setPestania] = useState('productos')
  const [version, setVersion] = useState(0)
  const [cargandoDatos, setCargandoDatos] = useState(false)
  const [mensaje, setMensaje] = useState(null)

  // carga productos y equipo de ejemplo si estan vacios
  const handleDatosIniciales = async () => {
    try {
      setCargandoDatos(true)
      setMensaje(null)
      const { productosCargados, equipoCargado } = await cargarDatosIniciales()

      if (productosCargados || equipoCargado) {
        setMensaje({
          tipo: 'ok',
          texto: `Listo: ${productosCargados} productos y ${equipoCargado} integrantes cargados.`,
        })
        // para que se vuelvan a pedir los datos
        setVersion((v) => v + 1)
      } else {
        setMensaje({ tipo: 'normal', texto: 'Ya hay datos cargados, no se agregó nada.' })
      }
    } catch (error) {
      // console de error en la carga inicial
      console.error(error)
      setMensaje({ tipo: 'error', texto: 'No se pudieron cargar los datos iniciales.' })
    } finally {
      setCargandoDatos(false)
    }
  }

  return (
    <section>
      <h1 className="titulo-pagina">Gestión</h1>
      <p className="subtitulo-pagina">Administrá los productos y los cupones de la tienda.</p>

      {/* pestañas */}
      <div className="gestion-pestanias">
        <button
          type="button"
          className={pestania === 'productos' ? 'pestania pestania-activa' : 'pestania'}
          onClick={() => setPestania('productos')}
        >
          Productos
        </button>
        <button
          type="button"
          className={pestania === 'cupones' ? 'pestania pestania-activa' : 'pestania'}
          onClick={() => setPestania('cupones')}
        >
          Cupones
        </button>
        <button
          type="button"
          className="boton boton-chico gestion-iniciales"
          onClick={handleDatosIniciales}
          disabled={cargandoDatos}
        >
          {cargandoDatos ? 'Cargando...' : 'Cargar datos de ejemplo'}
        </button>
      </div>

      {mensaje && (
        <p className={mensaje.tipo === 'normal' ? 'mensaje' : `mensaje mensaje-${mensaje.tipo}`}>
          {mensaje.texto}
        </p>
      )}

      {/* contenido de la pestaña */}
      {pestania === 'productos' ? <GestionProductos key={version} /> : <GestionCupones key={version} />}
    </section>
  )
}

export default Gestion
