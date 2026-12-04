// importaciones
import Equipo from '../componentes/Equipo/Equipo'

function Nosotros() {
  return (
    <section>
      <h1 className="titulo-pagina">Nosotros</h1>
      <p className="subtitulo-pagina">
        Somos una tienda de ropa online. Estas son las personas que trabajan en ella.
      </p>

      {/* equipo (viene de firestore) */}
      <Equipo />
    </section>
  )
}

export default Nosotros
