// importaciones
import './Spinner.css'

// indicador de carga
function Spinner({ texto = 'Cargando...' }) {
  return (
    <div className="spinner" role="status">
      <span className="spinner-rueda" />
      <span>{texto}</span>
    </div>
  )
}

export default Spinner
