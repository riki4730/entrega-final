// importaciones
import { useEffect, useState } from 'react'

// hook para leer datos de firebase con carga y error
// funcion: la que trae los datos, deps: cuando tiene que volver a cargar
function useCargar(funcion, deps = []) {
  const [datos, setDatos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let activo = true
    setCargando(true)
    setError(null)

    funcion()
      .then((resultado) => {
        if (activo) setDatos(resultado)
      })
      .catch((err) => {
        // console de error en la carga
        console.error(err)
        if (activo) setError('No pudimos cargar los datos. Probá de nuevo más tarde.')
      })
      .finally(() => {
        if (activo) setCargando(false)
      })

    return () => {
      activo = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, version])

  // para volver a pedir los datos (ej: despues de editar)
  const recargar = () => setVersion((v) => v + 1)

  return { datos, cargando, error, recargar }
}

export default useCargar
