#   - Plataforma Inmobiliaria Moderna

> Una plataforma inmobiliaria **full-stack** moderna y segura para Colombia, con autenticación basada en BD SQL, hero page épica y sistema completo de gestión de propiedades.

![Status](https://img.shields.io/badge/status-active%20development-brightgreen)
![License](https://img.shields.io/badge/license-ISC-blue)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen)

---

# Características Principales

# Backend (Node.js + Express + SQLite)
-  Autenticación segura con JWT
-  Encriptación de contraseñas (bcryptjs)
-  Base de datos SQLite (local, sin configuración)
-  API RESTful completa
-  Validación de datos en servidor
-  CORS habilitado

# Frontend Moderno
-  Hero page con animaciones (Tailwind-style)
-  Formularios de login/signup responsivos
-  Tema oscuro/claro (opcional)
-  Interfaz minimalista y profesional
-  Mobile-first design

#  Base de Datos
-  Tabla de usuarios
-  Tabla de propiedades
-  Tabla de favoritos
-  Tabla de consultas/inquiries

#  Seguridad
-  Contraseñas encriptadas
-  Validación de email
-  Tokens JWT con expiración
-  Protección de rutas
-  CORS configurado

---

# Tech Stack

### Backend
```json
{
  "node": ">=14.0.0",
  "express": "^4.18.2",
  "sqlite3": "^5.1.6",
  "bcryptjs": "^2.4.3",
  "jsonwebtoken": "^9.0.0",
  "dotenv": "^16.0.3",
  "cors": "^2.8.5"
}
```

### Frontend
- HTML5 semántico
- CSS3 moderno (sin frameworks)
- JavaScript vanilla ES6+
- Fetch API para requests

---

##  Quick Start

### Requisitos previos
- Node.js 14+ instalado
- VS Code (recomendado)
- Terminal/CMD

### Instalación (5 minutos)

```bash
# 1. Clonar o descargar el proyecto
git clone <repo-url>
cd openhauses-project

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno (ya incluye .env)
# El archivo .env ya tiene valores por defecto

# 4. Ejecutar en modo desarrollo
npm run dev

# 5. Abrir en navegador
# http://localhost:3000
```

### ¡Listo! 

```
 Servidor corriendo en http://localhost:3000
 Base de datos creada automáticamente
 Hero page disponible
 Login/Signup funcional
```

---

# Estructura del Proyecto

```
Lifestyle in Design-project/
├── server/                 # Backend Node.js
│   ├── server.js          # Servidor principal
│   ├── routes/
│   │   └── auth.js        # Rutas de autenticación
│   └── database/
│       └── db.js          # Configuración SQLite
├── public/                # Archivos estáticos (CSS, JS)
│   ├── css/
│   │   ├── hero.css
│   │   └── auth.css
│   └── js/
│       ├── hero.js
│       └── auth.js
├── views/                 # Archivos HTML
│   ├── index.html        # Hero/Home
│   ├── login.html        # Login
│   ├── signup.html       # Signup
│   └── houses.html       # Catálogo de casas
├── .env                  # Variables de entorno
├── .gitignore
├── package.json
└── openhauses.db        # Base de datos (auto-creada)
```

---

# Credenciales de Demo

Para probar sin registrarte:

```
 Email: demo@example.com
 Contraseña: password123
```

---

# Endpoints API

### Autenticación

#### Signup (Registro)
```bash
POST /api/auth/signup
Content-Type: application/json

{
  "username": "usuario",
  "email": "user@example.com",
  "password": "Password123",
  "firstName": "Juan",
  "lastName": "Pérez"
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": " Usuario registrado exitosamente",
  "token": "eyJhbGc...",
  "user": {
    "id": 1,
    "username": "usuario",
    "email": "user@example.com"
  }
}
```

#### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "Password123"
}
```

#### Verificar Token
```bash
POST /api/auth/verify
Authorization: Bearer <token>
```

#### Obtener Perfil
```bash
GET /api/auth/profile
Authorization: Bearer <token>
```

#### Actualizar Perfil
```bash
PUT /api/auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "Juan",
  "lastName": "Pérez",
  "phone": "+573001234567",
  "location": "Bogotá, Colombia"
}
```

---

##  Rutas Disponibles

```
GET  /                      → Hero page
GET  /login                 → Página de login
GET  /signup                → Página de signup
GET  /dashboard             → Dashboard del usuario (después de login)
GET  /houses                → Catálogo de casas
GET  /api/health            → Health check del servidor
```

---

##  Desarrollo

### Comandos disponibles

```bash
# Modo desarrollo (con auto-reload)
npm run dev

# Modo producción
npm start

# Ver versión de Node
node --version

# Ver versión de npm
npm --version
```

### Estructura de carpetas de desarrollo

Cuando estés desarrollando:

```
En terminal (Terminal → Nueva terminal en VS Code):
npm run dev
↓
Servidor inicia automáticamente
↓
Cambias código
↓
Servidor se reinicia solo (nodemon)
↓
Refrescar navegador (Ctrl+R o Cmd+R)
```

---

## Troubleshooting

### "Cannot find module 'express'"
```bash
npm install
```

### "Port 3000 already in use"
Cambia el puerto en `.env`:
```
PORT=3001
```

### "La BD no se crea"
Verifica que tienes permisos de escritura en la carpeta del proyecto.

### "CORS Error"
Asegúrate que el servidor está corriendo en `http://localhost:3000`

Más ayuda en: `INSTALACION_COMPLETA.md`

---

##  Seguridad

### Implementado
-  Encriptación de contraseñas (bcryptjs, salt rounds: 10)
-  JWT con expiración de 7 días
-  Validación de entrada
-  CORS habilitado
-  Protección de rutas

### Recomendaciones para producción
-  Usar HTTPS
-  Implementar rate limiting
-  Usar variables de entorno más seguras
-  Configurar CORS específicamente
-  Implementar helmet.js
-  Usar Base de datos en la nube (PostgreSQL)

---

## 🗄️ Base de Datos

### Tablas automáticamente creadas:

#### users
```sql
id, username, email, password, firstName, lastName, 
phone, location, profileImage, createdAt, updatedAt
```

#### properties
```sql
id, userId, title, description, city, address, price, 
bedrooms, bathrooms, area, imageUrl, featured, createdAt
```

#### inquiries
```sql
id, userId, propertyId, name, email, phone, message, status, createdAt
```

#### favorites
```sql
id, userId, propertyId, createdAt
```

---

##  Variables de Entorno

En `.env`:

```env
PORT=3000                                    # Puerto del servidor
JWT_SECRET=tu_clave_secreta_muy_segura_2024 # Clave para JWT
DATABASE_URL=openhauses.db                   # Archivo de BD
NODE_ENV=development                         # Entorno
CORS_ORIGIN=*                                # CORS
```

---

##  Deployment

### Opciones recomendadas:

1. **Render** (gratuito)
   - Push a GitHub
   - Conectar repo en Render
   - Auto-deploy en cada push

2. **Heroku** (pago)
   - `heroku create openhauses`
   - `git push heroku main`

3. **Railway** (gratuito)
   - Interfaz gráfica sencilla
   - Soporte para SQLite

4. **Vercel + Serverless API**
   - Para frontend estático
   - API en serverless functions

---

##  Contribuir

1. Fork el proyecto
2. Crea una rama: `git checkout -b feature/AmazingFeature`
3. Commit: `git commit -m 'Add some AmazingFeature'`
4. Push: `git push origin feature/AmazingFeature`
5. Abre un Pull Request

---

##  Licencia

Este proyecto está bajo la licencia ISC.

---

##  Autor

*Jason* - Desarrollador Frontend / Full-Stack
-  Email: jeiax1513@gmail.com
-  GitHub: @JeissonRuiz321
-  Ubicación: Colombia 🇨🇴

---

# Soporte

¿Problemas? 

1. **Lee** `INSTALACION_COMPLETA.md` (guía paso a paso)
2. **Abre consola** del navegador (F12) y busca errores
3. **Verifica** que el servidor está corriendo (`npm run dev`)
4. **Comprueba** que tienes Node.js 14+ instalado

---

# Roadmap (Próximas características)

- [ ] Dashboard completo de usuario
- [ ] Página de propiedades con filtros avanzados
- [ ] Sistema de favoritos
- [ ] Tours virtuales 360°
- [ ] Mensajería entre usuarios
- [ ] Notificaciones por email
- [ ] Integración con WhatsApp
- [ ] Panel de admin
- [ ] Sistema de ratings
- [ ] Blog/Noticias inmobiliarias

---

# Stats

-  **Proyecto**: Lifestyle in Design
-  **Estado**: Desarrollo activo
-  **Versión**: 1.0.0
-  **Creado**: 2024
-  **País**: Colombia

---

**Made with  in Colombia**

```
  Lifestyle in Design- Tu hogar te espera 
```

---

*¡Gracias por usar Lifestyle in Design!*

Para más info, revisa la documentación completa en `INSTALACION_COMPLETA.md`
