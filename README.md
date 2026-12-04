# Mi Tienda de Ropa

Proyecto final del curso de React. Es una tienda de ropa online: se pueden ver los productos, armar un carrito y, si tenés usuario, administrar los productos y los cupones.

## Tecnologías

- React con Vite
- React Router
- Firebase (Firestore y Authentication)
- CSS

## Qué tiene

- Inicio: muestra los productos en oferta.
- Productos: muestra todos los productos.
- Nosotros: muestra el equipo (los datos vienen de Firestore).
- Carrito: se puede agregar desde la card del producto, eliminar un producto y vaciar el carrito. Usa Context API.
- Login y registro con Firebase Authentication.
- Gestión: solo si estás logueado. Se pueden crear, editar y eliminar productos, y crear y eliminar cupones.
- Las rutas `/gestion` y `/perfil` están protegidas, si no hay usuario te manda al login.

## Cómo correrlo en tu compu

Hace falta tener Node.js instalado.

1. Clonar el repositorio y entrar a la carpeta:

git clone https://github.com/riki4730/pre-entrega.git
cd pre-entrega

2. Instalar las dependencias:

npm install

3. Copiar el archivo `.env.example` y llamarlo `.env`. Ahí van los datos de Firebase (ver la sección de abajo).

4. Correr el proyecto:

npm run dev

Se abre en http://localhost:5173

## Configurar Firebase

1. Crear un proyecto en [Firebase Console](https://console.firebase.google.com/).
2. En Firestore Database crear la base de datos.
3. En Authentication activar el método Correo electrónico/contraseña.
4. En la configuración del proyecto, agregar una app web y copiar los datos de `firebaseConfig` en el `.env`:

VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=

5. En Firestore, pestaña Reglas, pegar esto y publicar:

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /productos/{id} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /equipo/{id} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /cupones/{id} {
      allow read, write: if request.auth != null;
    }
  }
}

## Primer uso

1. Entrar a `/login` y registrarse para crear el usuario administrador.
2. Ir a Gestión y tocar el botón **Cargar datos de ejemplo**. Carga 5 productos y el equipo.
3. Ya se ven los productos en Inicio y Productos, y el equipo en Nosotros.

## Colecciones de Firestore

- `productos`: nombre, precio, stock, categoria, imagen y oferta.
- `cupones`: codigo y descuento (en porcentaje).
- `equipo`: nombre, cargo e imagen.

La imagen de un producto puede ser una URL de internet o el nombre de un archivo que esté en `src/assets` (por ejemplo `remera-negra.jpg`).

## Deploy

npm run build

Para publicarlo en Netlify o Vercel hay que conectar el repo de GitHub y cargar en la plataforma las mismas variables del `.env` antes de hacer el deploy. Después agregar el dominio que te dan en Firebase, en Authentication, Dominios autorizados.

El usuario administrador (email y clave) se entrega aparte, en el Aula Virtual.

## Estructura

src/
  assets/        imágenes
  componentes/   Layout, Header, Footer, Equipo, Productos, Cupones, etc.
  paginas/       Inicio, Productos, Nosotros, Carrito, Login, Gestion, Perfil
  context/       AuthContext y CarritoContext
  servicios/     funciones que usan Firestore
  firebase/      configuración de Firebase
  hooks/         useCargar
  data/          datos de ejemplo
  utils/         rutaImagen