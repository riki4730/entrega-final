// importaciones
import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Spinner from '../componentes/Spinner/Spinner'
import './Login.css'

// mensajes de error de firebase auth
function mensajeError(error) {
  switch (error.code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Email o contraseña incorrectos'
    case 'auth/email-already-in-use':
      return 'Ese email ya está registrado'
    case 'auth/weak-password':
      return 'La contraseña tiene que tener al menos 6 caracteres'
    case 'auth/invalid-email':
      return 'El email no es válido'
    case 'auth/too-many-requests':
      return 'Demasiados intentos, esperá un rato y probá de nuevo'
    default:
      return error.message || 'No se pudo completar la operación. Probá de nuevo.'
  }
}

function Login() {
  const { usuario, cargando, login, registro } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  // estados
  const [esRegistro, setEsRegistro] = useState(false)
  const [datos, setDatos] = useState({ email: '', password: '' })
  const [errores, setErrores] = useState({})
  const [errorEnvio, setErrorEnvio] = useState(null)
  const [enviando, setEnviando] = useState(false)

  // a donde volver despues de loguearse
  const destino = location.state?.from || '/gestion'

  if (cargando) {
    return <Spinner texto="Verificando sesión..." />
  }

  // si ya esta logueado no tiene sentido el login
  if (usuario) {
    return <Navigate to={destino} replace />
  }

  const handleChange = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value })
  }

  // validaciones
  const validar = () => {
    const nuevos = {}
    if (!datos.email.trim()) {
      nuevos.email = 'El email es obligatorio'
    } else if (!/^\S+@\S+\.\S+$/.test(datos.email.trim())) {
      nuevos.email = 'El email no es válido'
    }
    if (!datos.password) {
      nuevos.password = 'La contraseña es obligatoria'
    } else if (esRegistro && datos.password.length < 6) {
      nuevos.password = 'Mínimo 6 caracteres'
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

    try {
      setEnviando(true)
      if (esRegistro) {
        await registro(datos.email.trim(), datos.password)
      } else {
        await login(datos.email.trim(), datos.password)
      }
      navigate(destino, { replace: true })
    } catch (error) {
      // console de error en envio
      console.error(error)
      setErrorEnvio(mensajeError(error))
    } finally {
      setEnviando(false)
    }
  }

  // cambiar entre login y registro
  const cambiarModo = () => {
    setEsRegistro(!esRegistro)
    setErrores({})
    setErrorEnvio(null)
  }

  return (
    <div className="login">
      <section className="formulario">
        <h1>{esRegistro ? 'Crear cuenta' : 'Ingresar'}</h1>

        {/* formulario */}
        <form onSubmit={handleSubmit} noValidate>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={datos.email}
            onChange={handleChange}
            placeholder="tu@email.com"
            autoComplete="email"
          />
          {errores.email && <span className="error-campo">{errores.email}</span>}

          <label>Contraseña</label>
          <input
            type="password"
            name="password"
            value={datos.password}
            onChange={handleChange}
            placeholder="Mínimo 6 caracteres"
            autoComplete={esRegistro ? 'new-password' : 'current-password'}
          />
          {errores.password && <span className="error-campo">{errores.password}</span>}

          {errorEnvio && <p className="mensaje mensaje-error">{errorEnvio}</p>}

          <div className="formulario-botones">
            <button type="submit" className="boton" disabled={enviando}>
              {enviando ? 'Enviando...' : esRegistro ? 'Registrarme' : 'Ingresar'}
            </button>
          </div>

          <button type="button" className="login-cambiar" onClick={cambiarModo}>
            {esRegistro
              ? 'Ya tengo cuenta, quiero ingresar'
              : 'No tengo cuenta, quiero registrarme'}
          </button>
        </form>
      </section>
    </div>
  )
}

export default Login
