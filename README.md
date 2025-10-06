# 🛍️ Trastalia Android - Marketplace de Segunda Mano

<div align="center">

![Trastalia Logo](Trastalia2/trastalia/public/images/Trastalia3.png)

**La plataforma definitiva para vender y comprar artículos de segunda mano**

[![Vue.js](https://img.shields.io/badge/Vue.js-4FC08D?style=for-the-badge&logo=vue.js&logoColor=white)](https://vuejs.org/)
[![Capacitor](https://img.shields.io/badge/Capacitor-119EFF?style=for-the-badge&logo=capacitor&logoColor=white)](https://capacitorjs.com/)
[![Android](https://img.shields.io/badge/Android-3DDC84?style=for-the-badge&logo=android&logoColor=white)](https://developer.android.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)

</div>

---

## 📱 ¿Qué es Trastalia?

Trastalia es una **aplicación móvil Android** innovadora que conecta vendedores y compradores de artículos de segunda mano de manera segura y eficiente. La app utiliza un sistema de **puntos y dinero real**, ofreciendo flexibilidad total en las transacciones.

### 🌟 Características Principales

| 🛒 **Venta de Artículos** | 💰 **Sistema Dual de Pago** | 🎯 **Plataforma Híbrida** |
|---------------------------|------------------------------|----------------------------|
| Sube fotos, descripción y precio | Pago con dinero real o puntos Trastalia | Web + App Android nativa |
| Gestión completa de inventario | Conversión automática de puntos | Sincronización en tiempo real |
| Estados de venta en tiempo real | Sistema de recompensas integrado | Experiencia unificada |

---

## 🚀 Funcionalidades

### 👤 **Para Vendedores**
- 📸 **Subir Artículos**: Interface intuitiva para crear listados
- 📊 **Dashboard Personalizado**: Seguimiento de ventas y estadísticas
- 💳 **Múltiples Modos de Venta**: Dinero, puntos o ambos
- 📱 **Gestión Móvil**: Control total desde tu Android
- 🔄 **Estados Automáticos**: Actualización en tiempo real del estado de ventas

### 🛍️ **Para Compradores**
- 🔍 **Búsqueda Avanzada**: Filtros por categoría, precio, ubicación
- 💎 **Artículos Premium**: Catálogo de artículos verificados por Trastalia
- 🛒 **Carrito de Compras**: Compra múltiple con un clic
- ⭐ **Sistema de Puntos**: Acumula y gasta puntos en tus compras
- 📍 **Ubicación**: Encuentra artículos cerca de ti

### 👨‍💼 **Panel de Administración**
- 📈 **Dashboard Completo**: Métricas en tiempo real
- ✅ **Gestión de Artículos**: Aprobación y modificación de listados
- 👥 **Gestión de Usuarios**: Control total de la comunidad
- 📊 **Analytics**: Estadísticas detalladas de ventas
- 🔧 **Configuración**: Personalización completa del sistema

---

## 🛠️ Stack Tecnológico

### 📱 **Frontend**
- **Vue.js 3** - Framework progresivo para la interfaz
- **TypeScript** - Tipado estático para mayor robustez
- **Tailwind CSS** - Framework CSS utility-first
- **Pinia** - Gestión de estado moderna
- **Vue Router** - Navegación SPA

### 📲 **Mobile**
- **Capacitor** - Framework híbrido para apps nativas
- **Android Studio** - Desarrollo y compilación Android
- **Gradle** - Sistema de build para Android

### 🖥️ **Backend**
- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web minimalista
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB
- **JWT** - Autenticación segura

### ☁️ **Infraestructura**
- **Railway** - Hosting en la nube
- **MongoDB Atlas** - Base de datos en la nube
- **GitHub** - Control de versiones

---

## 📦 Instalación y Configuración

### 🔧 **Prerrequisitos**
- Node.js 18+ 
- Android Studio
- MongoDB Atlas (opcional, usa Railway)
- Git

### 📥 **Clonar el Repositorio**
```bash
git clone https://github.com/aseran74/Trastalia-android.git
cd Trastalia-android/Trastalia2/trastalia
```

### 📋 **Instalar Dependencias**
```bash
npm install
```

### ⚙️ **Configuración**
1. **Variables de Entorno**:
```bash
cp .env.example .env
```

2. **Configurar MongoDB**:
   - Crear cuenta en [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Obtener connection string
   - Actualizar `MONGO_URI` en `.env`

3. **Configurar Railway** (Backend):
   - Crear proyecto en [Railway](https://railway.app)
   - Conectar repositorio
   - Configurar variables de entorno

---

## 🚀 Desarrollo

### 🖥️ **Modo Desarrollo Web**
```bash
npm run dev
```

### 📱 **Desarrollo Android**
```bash
# Construir y sincronizar
npm run build:android

# Abrir en Android Studio
npm run android:open

# Ejecutar en dispositivo/emulador
npm run android:run
```

### 🏗️ **Build de Producción**
```bash
# Build web
npm run build

# Build APK
npm run apk:build
```

---

## 📱 Características de la App Android

### 🎨 **Diseño Moderno**
- ✨ **UI/UX Optimizada**: Diseño intuitivo y atractivo
- 🌙 **Modo Oscuro**: Soporte completo para tema oscuro
- 📱 **Responsive**: Adaptado a diferentes tamaños de pantalla
- 🎭 **Animaciones**: Transiciones suaves y fluidas

### 🔒 **Seguridad**
- 🔐 **Autenticación JWT**: Sistema de login seguro
- 🛡️ **HTTPS**: Comunicación encriptada
- 🔑 **Keystore**: Firma digital para APK
- 🚫 **CORS Configurado**: Acceso controlado

### ⚡ **Rendimiento**
- 🚀 **Carga Rápida**: Optimización de imágenes y recursos
- 💾 **Caché Inteligente**: Almacenamiento local eficiente
- 📡 **HTTP Service**: Comunicación optimizada con el backend
- 🔄 **Sincronización**: Actualización en tiempo real

---

## 📊 Estructura del Proyecto

```
Trastalia-android/
├── 📁 Trastalia2/
│   └── 📁 trastalia/                 # Proyecto principal
│       ├── 📁 src/                   # Código fuente Vue.js
│       │   ├── 📁 views/             # Páginas de la aplicación
│       │   ├── 📁 components/        # Componentes reutilizables
│       │   ├── 📁 stores/            # Gestión de estado (Pinia)
│       │   ├── 📁 services/          # Servicios HTTP
│       │   └── 📁 router/            # Configuración de rutas
│       ├── 📁 android/               # Configuración Android
│       ├── 📁 server/                # Backend Express.js
│       ├── 📁 public/                # Assets estáticos
│       └── 📄 package.json           # Dependencias del proyecto
├── 📄 trastalia-keystore             # Keystore para firma APK
└── 📄 README.md                      # Este archivo
```

---

## 🎯 Flujo de Usuario

### 🔄 **Proceso de Venta**
1. **👤 Registro/Login** → Acceso seguro a la plataforma
2. **📸 Subir Artículo** → Fotos, descripción, precio
3. **⏳ Revisión Admin** → Verificación y aprobación
4. **💰 Venta** → Compra por usuario final
5. **📦 Entrega** → Gestión logística integrada

### 🛒 **Proceso de Compra**
1. **🔍 Explorar** → Catálogo con filtros avanzados
2. **👀 Ver Detalles** → Información completa del artículo
3. **🛒 Agregar al Carrito** → Compra múltiple
4. **💳 Pagar** → Dinero real o puntos Trastalia
5. **📱 Confirmación** → Notificaciones en tiempo real

---

## 🔧 Scripts Disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | 🚀 Servidor de desarrollo |
| `npm run build` | 🏗️ Build de producción |
| `npm run build:android` | 📱 Build para Android |
| `npm run android:open` | 🔧 Abrir Android Studio |
| `npm run android:run` | ▶️ Ejecutar en dispositivo |
| `npm run apk:build` | 📦 Generar APK final |

---

## 🌐 API Endpoints

### 🔐 **Autenticación**
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registro de usuario
- `GET /api/auth/profile` - Obtener perfil

### 📦 **Artículos**
- `GET /api/articles/public` - Artículos públicos
- `GET /api/articles/my-articles` - Mis artículos
- `POST /api/articles` - Crear artículo
- `PUT /api/articles/:id` - Actualizar artículo
- `DELETE /api/articles/:id` - Eliminar artículo

### 💰 **Compras**
- `POST /api/purchases/money` - Compra con dinero
- `POST /api/purchases/points` - Compra con puntos
- `GET /api/purchases/my-purchases` - Mis compras

---

## 🚀 Deployment

### ☁️ **Railway (Backend)**
1. Conectar repositorio a Railway
2. Configurar variables de entorno
3. Deploy automático en cada push

### 📱 **Android Play Store**
1. Generar APK firmado: `npm run apk:build`
2. Subir a Google Play Console
3. Configurar metadatos y screenshots

---

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! 

1. 🍴 **Fork** el proyecto
2. 🌿 **Crea** una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. 💾 **Commit** tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. 📤 **Push** a la rama (`git push origin feature/AmazingFeature`)
5. 🔀 **Abre** un Pull Request

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

---

## 👥 Equipo

- **Desarrollador Principal**: [aseran74](https://github.com/aseran74)
- **Stack**: Vue.js, Capacitor, Node.js, MongoDB

---

## 📞 Contacto

- **GitHub**: [aseran74](https://github.com/aseran74)
- **Proyecto**: [Trastalia Android](https://github.com/aseran74/Trastalia-android)

---

<div align="center">

### ⭐ ¡Dale una estrella al proyecto si te gusta!

**Hecho con ❤️ para la comunidad**

</div>
