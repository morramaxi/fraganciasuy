# FraganciasUY - E-Commerce de Perfumes

Aplicación web de e-commerce desarrollada con React, Vite y Bootstrap, que permite a los usuarios navegar, buscar y comprar perfumes en línea.

## 🚀 Requisitos Previos

- **Node.js** (v14 o superior)
- **npm** (v6 o superior) o **yarn**

## 📦 Instalación

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd proyecto-coder
```

### 2. Instalar dependencias

```bash
npm install
```

O si utilizas yarn:

```bash
yarn install
```

## 🏃 Ejecutar el Proyecto

### Modo Desarrollo

Para iniciar el servidor de desarrollo con Hot Module Replacement (HMR):

```bash
npm run dev
```

O con yarn:

```bash
yarn dev
```

El proyecto se abrirá automáticamente en [http://localhost:5173](http://localhost:5173)

### Compilar para Producción

Para crear una versión optimizada para producción:

```bash
npm run build
```

O con yarn:

```bash
yarn build
```

### Vista Previa de Producción

Para visualizar la versión compilada localmente:

```bash
npm run preview
```

O con yarn:

```bash
yarn preview
```

## 📁 Estructura del Proyecto

```
proyecto-coder/
├── src/
│   ├── components/          # Componentes reutilizables
│   ├── pages/              # Páginas principales
│   ├── context/            # Context API (Cart)
│   ├── service/            # Servicios (Firebase)
│   ├── mock/               # Datos de prueba
│   └── App.jsx             # Componente principal
├── public/                 # Archivos estáticos
├── package.json           # Dependencias y scripts
└── vite.config.js         # Configuración de Vite
```

## 🔧 Tecnologías Utilizadas

- **React** - Librería de UI
- **Vite** - Herramienta de compilación y servidor de desarrollo
- **React Router DOM** - Enrutamiento
- **React Bootstrap** - Componentes UI
- **Firebase** - Base de datos
- **CSS3** - Estilos personalizados

## 📝 Características

- ✅ Catálogo de productos con filtrado por categoría
- ✅ Carrito de compras funcional
- ✅ Formulario de checkout con validación
- ✅ Integración con Firebase para almacenar órdenes
- ✅ Diseño responsive
- ✅ Animaciones y transiciones modernas
- ✅ Protección de rutas (checkout solo con carrito)

## 🌐 Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto con tus credenciales de Firebase:

```env
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_auth_domain
VITE_FIREBASE_PROJECT_ID=tu_project_id
VITE_FIREBASE_STORAGE_BUCKET=tu_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
VITE_FIREBASE_APP_ID=tu_app_id
```

## 📄 Licencia

Este proyecto está bajo licencia MIT.

---

**Desarrollado por:** Maximiliano | **Año:** 2026
