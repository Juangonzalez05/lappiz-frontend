# 🚀 Frontend — Registro De Interesados En La Demo De Lappiz LowCode

Proyecto frontend desarrollado con **React + Vite** para gestionar el registro de interesados en la demo de la herramienta LowCode de Lappiz. Permite registrar personas con nombre y correo, y visualizar la lista de interesados en tiempo real.

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Versión | Uso |
|---|---|---|
| React | 19+ | Framework UI |
| Vite | Latest | Bundler y servidor de desarrollo |
| Tailwind CSS | v4 | Estilos utilitarios |
| @tailwindcss/vite | Latest | Plugin de Tailwind para Vite |

---

## 📋 Requisitos previos

Antes de ejecutar el proyecto asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) v18 o superior
- npm v9 o superior
- El **backend en NestJS** corriendo en `http://localhost:3000` (ver repositorio del backend)

---

## 📁 Estructura del proyecto

```
frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── RegisterForm.jsx   # Formulario de registro (POST /addPerson)
│   │   └── PeopleList.jsx     # Tabla de interesados (GET /getPeople)
│   ├── App.jsx                # Componente raíz, orquesta ambos componentes
│   ├── index.css              # Importación de Tailwind CSS
│   └── main.jsx               # Punto de entrada de la aplicación
├── vite.config.js             # Configuración de Vite + Tailwind
├── package.json
└── README.md
```

---

## ⚙️ Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone <https://github.com/Juangonzalez05/lappiz-frontend.git>
cd frontend
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Levantar el servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible en: [http://localhost:5173]

---

## 🔗 Conexión con el Backend

El frontend consume dos endpoints del backend NestJS:

| Método | Endpoint | Descripción |
|---|---|---|
| `POST` | `http://localhost:3000/addPerson` | Registra un nuevo interesado |
| `GET` | `http://localhost:3000/getPeople` | Obtiene la lista de interesados |

> ⚠️ Asegúrate de que el backend esté corriendo antes de usar la aplicación. Si el backend usa un puerto diferente al `3000`, actualiza las URLs en `RegisterForm.jsx` y `PeopleList.jsx`.

---

## 🧩 Funcionalidades

- **Formulario de registro** con campos de nombre y correo electrónico
- **Validación de campos** requeridos antes del envío
- **Feedback visual** de éxito o error tras cada registro
- **Limpieza automática** del formulario después de un registro exitoso
- **Actualización automática** de la lista sin recargar la página
- **Tabla de interesados** con todos los registros obtenidos del backend

---

## 🏗️ Construcción para producción

```bash
npm run build
```

Los archivos compilados quedarán en la carpeta `dist/`.

Para previsualizar el build de producción localmente:

```bash
npm run preview
```

---

## 📝 Notas técnicas

- El atributo `autoComplete="o3"` está implementado en el tag `<form>` del componente `RegisterForm.jsx` según los requerimientos de la prueba técnica.
- La lista de interesados se recarga automáticamente después de cada registro exitoso mediante un patrón de estado compartido entre `App.jsx` y `PeopleList.jsx`.
- No se requiere base de datos: la persistencia de datos es manejada en memoria por el backend. 