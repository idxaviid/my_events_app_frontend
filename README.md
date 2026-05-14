# MyEvents — Gestor de Eventos

Aplicación web para gestionar eventos y asistentes, desarrollada como **proyecto de aprendizaje de React**.

> El backend está desarrollado en **Go** y expone una API REST. Este repositorio contiene únicamente el frontend.

---

## Funcionalidades

- Listado de eventos con buscador
- Detalle de evento con lista de asistentes
- Crear, editar y eliminar eventos (requiere autenticación)
- Añadir y eliminar asistentes de un evento
- Registro e inicio de sesión con JWT
- Rutas protegidas para usuarios autenticados
- Sesión persistente vía `localStorage`

---

## Capturas de pantalla

| Listado de eventos | Login | Registro |
|---|---|---|
| ![Listado de eventos](docs/screenshot-events.png) | ![Login](docs/screenshot-login.png) | ![Registro](docs/screenshot-register.png) |

---

## Stack tecnológico

| Herramienta | Versión | Uso |
|---|---|---|
| [React](https://react.dev/) | 19 | Librería principal de UI |
| [TypeScript](https://www.typescriptlang.org/) | 5.9 | Tipado estático |
| [Vite](https://vite.dev/) | 7 | Bundler y servidor de desarrollo |
| [React Router DOM](https://reactrouter.com/) | 7 | Enrutado SPA |
| [Tailwind CSS](https://tailwindcss.com/) | 4 | Estilos utility-first |
| [lucide-react](https://lucide.dev/) | — | Iconos SVG |
| [clsx](https://github.com/lukeed/clsx) | 2 | Composición condicional de clases CSS |

---

## Estructura de carpetas

```
src/
├── api/                    # Funciones de llamada a la API REST
│   ├── api.ts              # Cliente base con fetch y gestión del token JWT
│   ├── auth.ts             # Login y registro
│   ├── events.ts           # CRUD de eventos
│   ├── attendees.ts        # Gestión de asistentes
│   └── users.ts            # Listado de usuarios
│
├── components/             # Componentes reutilizables
│   ├── header/
│   │   └── Header.tsx      # Barra de navegación principal
│   ├── events/
│   │   ├── EventCard.tsx   # Tarjeta de resumen de un evento
│   │   ├── EventList.tsx   # Grid de tarjetas con estados de carga/error
│   │   └── AddEventModal.tsx
│   ├── attendees/
│   │   ├── AttendeeSection.tsx
│   │   ├── AttendeeHeader.tsx
│   │   ├── AtendeeList.tsx
│   │   └── AddAttendeeModal.tsx
│   ├── Button.tsx          # Botón genérico con variantes y tamaños
│   ├── InputGroup.tsx      # Input/textarea con label y mensaje de error
│   ├── SearchBar.tsx       # Campo de búsqueda con icono
│   ├── ConfirmModal.tsx    # Modal de confirmación reutilizable
│   ├── ErrorMessage.tsx    # Bloque de error inline
│   ├── LoadingMessage.tsx  # Indicador de carga
│   └── ProtectedRoute.tsx  # Wrapper que redirige si no hay sesión
│
├── contexts/               # Estado global con Context API
│   ├── AuthContext.tsx     # Definición del contexto y hook useAuth
│   └── AuthProvider.tsx    # Proveedor: login, logout, persistencia en localStorage
│
├── hooks/                  # Hooks personalizados
│   ├── useFetch.ts         # Fetching genérico con estados loading/error/data + refetch
│   ├── useAsync.ts         # Ejecución de acciones asíncronas (mutaciones)
│   └── useForm.ts          # Estado de formulario: valores, errores y validación
│
├── pages/                  # Componentes de página (uno por ruta)
│   ├── EventsPage.tsx
│   ├── MyEventsPage.tsx
│   ├── EventDetailsPage.tsx
│   ├── EditEventPage.tsx
│   ├── LoginPage.tsx
│   └── RegisterPage.tsx
│
├── utils/
│   └── dateUtils.ts        # Formateo y conversión de fechas
│
├── types.ts                # Tipos TypeScript compartidos (EventData, User, AuthUser…)
├── App.tsx                 # Definición de rutas y layout raíz
└── main.tsx                # Punto de entrada
```

---

## Conceptos de React practicados

### Hooks personalizados
Se han extraído tres hooks genéricos para separar lógica de presentación:

- **`useFetch`** — Encapsula el ciclo `loading → fetch → data/error` para peticiones GET. Expone `refetch` para recargar sin remontar el componente.
- **`useAsync`** — Para mutaciones (POST, PUT, DELETE): ejecuta una acción asíncrona, gestiona errores y llama a un callback `onSuccess`.
- **`useForm`** — Gestión completa de formularios: valores controlados, validación por campo, estado de envío y reset.

### Context API
`AuthContext` + `AuthProvider` gestionan la sesión del usuario a nivel global, evitando prop drilling. El token JWT se persiste en `localStorage` para mantener la sesión entre recargas.

### Rutas protegidas
`ProtectedRoute` es un wrapper que comprueba `isAuthenticated` antes de renderizar. Si no hay sesión activa, redirige a `/login` guardando la ruta original para volver tras el login.

### Composición de componentes
Los componentes de UI (`Button`, `InputGroup`, `ConfirmModal`…) están desacoplados de la lógica de negocio y se reutilizan en múltiples páginas con distintas props.

---

## Puesta en marcha

### Requisitos previos
- Node.js 18+
- Backend en Go corriendo en `http://localhost:8080` (o configurable vía variable de entorno)

### Instalación

```bash
npm install
```

### Variables de entorno

Crea un fichero `.env` en la raíz del proyecto si el backend no corre en el puerto por defecto:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

### Desarrollo

```bash
npm run dev
```

### Build de producción

```bash
npm run build
```
