# Backend Setup Instructions

## Instalación de Dependencias

```bash
cd backend
npm install
```

## Variables de Entorno

1. Copia `.env.example` a `.env`:
```bash
cp .env.example .env
```

2. Configura las variables en `.env`:
- `MONGODB_URI`: Tu conexión a MongoDB
- `JWT_SECRET`: Una clave segura para firmar JWT tokens
- `PORT`: Puerto del servidor (default: 5000)

## MongoDB Setup

### Opción 1: MongoDB Local
1. Instala MongoDB Community Edition
2. Inicia el servicio MongoDB
3. El default es `mongodb://127.0.0.1:27017/avicennai`

### Opción 2: MongoDB Atlas (Cloud)
1. Ve a https://www.mongodb.com/cloud/atlas
2. Crea una cuenta y cluster
3. Obtén tu connection string
4. Actualiza `MONGODB_URI` en `.env`

## Iniciar el Backend

```bash
npm start
```

O con nodemon para desarrollo:
```bash
npm run dev
```

## Endpoints de Autenticación

### Sign Up
- **POST** `/api/auth/signup`
- Body:
```json
{
  "firstName": "Juan",
  "lastName": "Pérez",
  "email": "juan@example.com",
  "password": "securePassword123",
  "confirmPassword": "securePassword123"
}
```

### Login
- **POST** `/api/auth/login`
- Body:
```json
{
  "email": "juan@example.com",
  "password": "securePassword123"
}
```

### Get Current User (Requiere Token)
- **GET** `/api/auth/me`
- Header: `Authorization: Bearer <token>`

### Logout
- **POST** `/api/auth/logout`
- Header: `Authorization: Bearer <token>`

## Estructura del Backend

```
backend/
├── models/
│   └── User.js          # Schema de usuario
├── routes/
│   └── auth.js          # Rutas de autenticación
├── middleware/
│   └── auth.js          # Middleware de autenticación
├── utils/
│   └── validators.js    # Funciones de validación
├── server.js            # Configuración principal
├── package.json
└── .env                 # Variables de entorno (no commit)
```

## Notas de Seguridad

1. **JWT_SECRET**: Cambia esto a una clave larga y aleatoria en producción
2. **CORS**: Configura los orígenes permitidos según tus dominios
3. **HTTPS**: Usa HTTPS en producción
4. **Password**: Las contraseñas se hashean con bcryptjs (10 rounds)
5. **Validación**: Toda entrada se valida en frontend y backend
