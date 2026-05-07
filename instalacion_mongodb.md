# Instalación y Configuración del Backend Video

Este proyecto es un backend robusto construido con Node.js, Express, TypeScript y MongoDB.

## Requisitos Previos

- Node.js (v18 o superior recomendado)
- MongoDB instalado localmente o una cuenta en MongoDB Atlas.

## 1. Instalación de dependencias

Desde la raíz del proyecto (`backend-video`), ejecuta:

```bash
npm install
```

## 2. Configuración de Variables de Entorno

Copia el archivo `.env.example` a un nuevo archivo `.env`:

```bash
cp .env.example .env
```

Edita el archivo `.env` con tus credenciales:

- `PORT`: Puerto en el que correrá el servidor (por defecto 3000).
- `MONGO_URI`: URI de conexión a tu base de datos MongoDB.
  - Local: `mongodb://localhost:27017/backend_video`
  - Atlas: `mongodb+srv://<user>:<password>@cluster.mongodb.net/backend_video`
- `JWT_SECRET`: Una clave secreta para la generación de tokens.
- `SMTP_*`: Configuración para el envío de correos (ej. Ethereal o Gmail).

## 3. Configuración de MongoDB

### MongoDB Local
Asegúrate de que el servicio de MongoDB esté corriendo en tu máquina. Por defecto, escucha en el puerto 27017.

### MongoDB Atlas
1. Crea un clúster gratuito en [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Crea un usuario de base de datos.
3. Configura la lista blanca de IPs (Network Access) para permitir tu IP actual.
4. Obtén la cadena de conexión (Connection String) y colócala en `MONGO_URI`.

## 4. Ejecución del Servidor

### Desarrollo
Para levantar el servidor con recarga automática (usando `ts-node-dev`):

```bash
npm run dev
```

El servidor estará disponible en: `http://localhost:3000`

### Producción
Para compilar y ejecutar en un entorno de producción:

```bash
# Compilar TypeScript a JavaScript
npm run build

# Iniciar el servidor compilado
npm start
```

## 5. Pruebas de funcionamiento

Puedes verificar que todo esté funcionando correctamente accediendo a:

`GET http://localhost:3000/api/health`

Deberías recibir la siguiente respuesta:

```json
{
  "ok": true,
  "message": "Backend Video funcionando correctamente"
}
```

### Rutas de prueba de módulos:

- Usuarios: `http://localhost:3000/api/users`
- Correo: `http://localhost:3000/api/mail`
- Notificaciones: `http://localhost:3000/api/notifications`
- Facturas: `http://localhost:3000/api/invoices`
- Proveedores: `http://localhost:3000/api/suppliers`
- Configuración: `http://localhost:3000/api/setup`
