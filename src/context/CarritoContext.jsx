// importaciones
import { createContext, useContext, useEffect, useState } from 'react'

const CarritoContext = createContext(null)

const CLAVE_STORAGE = 'carrito-tienda'

// leer el carrito guardado en el navegador
function leerCarrito() {
  try {
    const guardado = localStorage.getItem(CLAVE_STORAGE)
    return guardado ? JSON.parse(guardado) : []
  } catch (error) {
    console.error(error)
    return []
  }
}

// provider (estado global del carrito)
export function CarritoProvider({ children }) {
  const [items, setItems] = useState(leerCarrito)

  // guardar cada vez que cambia
  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_STORAGE, JSON.stringify(items))
    } catch (error) {
      console.error(error)
    }
  }, [items])

  // agregar (sin pasar el stock)
  const agregar = (producto, cantidad = 1) => {
    const maximo = Number(producto.stock)

    setItems((prev) => {
      const existe = prev.find((item) => item.id === producto.id)

      if (existe) {
        return prev.map((item) =>
          item.id === producto.id
            ? { ...item, stock: maximo, cantidad: Math.min(item.cantidad + cantidad, maximo) }
            : item
        )
      }

      return [...prev, { ...producto, cantidad: Math.min(cantidad, maximo) }]
    })
  }

  // eliminar un producto
  const eliminar = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  // vaciar todo
  const vaciar = () => setItems([])

  const cantidadEnCarrito = (id) => {
    const item = items.find((i) => i.id === id)
    return item ? item.cantidad : 0
  }

  const cantidadTotal = items.reduce((acc, item) => acc + item.cantidad, 0)
  const total = items.reduce((acc, item) => acc + item.precio * item.cantidad, 0)

  return (
    <CarritoContext.Provider
      value={{ items, agregar, eliminar, vaciar, cantidadEnCarrito, cantidadTotal, total }}
    >
      {children}
    </CarritoContext.Provider>
  )
}

// hook para usar el contexto
export function useCarrito() {
  return useContext(CarritoContext)
}
