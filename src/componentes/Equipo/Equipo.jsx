// importaciones
import './Equipo.css'
import Spinner from '../Spinner/Spinner'
import useCargar from '../../hooks/useCargar'
import { obtenerEquipo } from '../../servicios/equipoService'
import { rutaImagen, imagenError } from '../../utils/rutaImagen'

function Equipo() {
  // equipo de firestore
  const { datos: equipo, cargando, error } = useCargar(obtenerEquipo)

  return (
    <div className="equipo">
      <h2>Nuestro equipo</h2>

      {cargando && <Spinner texto="Cargando equipo..." />}
      {error && <p className="mensaje mensaje-error">{error}</p>}
      {!cargando && !error && equipo.length === 0 && (
        <p className="mensaje">Todavía no hay integrantes cargados.</p>
      )}

      {/* tarjetas */}
      <div className="equipo-tarjetas">
        {equipo.map((persona) => (
          <div className="tarjeta" key={persona.id}>
            <img
              src={rutaImagen(persona.imagen)}
              alt={`Foto de ${persona.nombre}`}
              onError={imagenError}
            />
            <h4>{persona.nombre}</h4>
            <p>{persona.cargo}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Equipo
