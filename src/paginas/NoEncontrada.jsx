// importaciones
import { Link } from 'react-router-dom'

function NoEncontrada() {
  return (
    <section>
      <h1 className="titulo-pagina">Página no encontrada</h1>
      <p className="subtitulo-pagina">La página que buscás no existe o se movió.</p>
      <Link to="/" className="boton">
        Volver al inicio
      </Link>
    </section>
  )
}

export default NoEncontrada
