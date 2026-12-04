// importaciones
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CarritoProvider } from './context/CarritoContext'
import Layout from './componentes/Layout/Layout'
import RutaProtegida from './componentes/RutaProtegida/RutaProtegida'
import Inicio from './paginas/Inicio'
import Productos from './paginas/Productos'
import Nosotros from './paginas/Nosotros'
import Carrito from './paginas/Carrito'
import Login from './paginas/Login'
import Gestion from './paginas/Gestion'
import Perfil from './paginas/Perfil'
import NoEncontrada from './paginas/NoEncontrada'

function App() {
  return (
    <BrowserRouter>
      {/* contextos */}
      <AuthProvider>
        <CarritoProvider>
          <Layout>
            {/* rutas */}
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/productos" element={<Productos />} />
              <Route path="/nosotros" element={<Nosotros />} />
              <Route path="/carrito" element={<Carrito />} />
              <Route path="/login" element={<Login />} />

              {/* rutas protegidas */}
              <Route
                path="/gestion"
                element={
                  <RutaProtegida>
                    <Gestion />
                  </RutaProtegida>
                }
              />
              <Route
                path="/perfil"
                element={
                  <RutaProtegida>
                    <Perfil />
                  </RutaProtegida>
                }
              />

              <Route path="*" element={<NoEncontrada />} />
            </Routes>
          </Layout>
        </CarritoProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
