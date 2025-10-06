# 🔧 Guía de Debugging para APK - Trastalia

## 📱 Cómo Depurar tu APK con Chrome DevTools

### 1. **Preparación del Dispositivo Android**

#### Habilitar Opciones de Desarrollador:
1. Ve a **Configuración** > **Acerca del teléfono**
2. Toca **Número de compilación** 7 veces
3. Aparecerá el mensaje "Ahora eres desarrollador"

#### Habilitar Depuración USB:
1. Ve a **Configuración** > **Opciones de desarrollador**
2. Activa **Depuración USB**
3. Activa **Instalar apps desconocidas** (si es necesario)

### 2. **Conectar el Dispositivo**

1. Conecta tu teléfono Android al PC con cable USB
2. En el teléfono, acepta la conexión cuando aparezca el diálogo
3. Verifica que aparece "Depuración USB autorizada"

### 3. **Usar Chrome DevTools**

#### Paso 1: Abrir Chrome DevTools
1. En tu PC, abre **Google Chrome**
2. Ve a: `chrome://inspect#devices`
3. Deberías ver tu dispositivo Android listado

#### Paso 2: Instalar y Ejecutar la APK
1. Instala el nuevo APK: `app-release.apk`
2. Ejecuta la aplicación Trastalia
3. En Chrome DevTools, aparecerá la app bajo tu dispositivo

#### Paso 3: Inspeccionar la App
1. Haz clic en **"inspect"** junto a tu app
2. Se abrirá una ventana de DevTools
3. Ve a la pestaña **"Console"** para ver logs
4. Ve a la pestaña **"Network"** para ver peticiones HTTP

### 4. **Qué Buscar en los Logs**

#### En la Consola (Console):
```javascript
// Logs de configuración de API
🔧 API Config Debug: {...}
🔧 Using Railway for mobile app (native/mobile detected)
🔧 API Configuration: {...}

// Logs del HTTP Service
🔧 HTTP Service Config: {...}
🔧 Using CapacitorHttp: {...}
🔧 HTTP Service Request: {...}

// Logs de testing
🧪 Testing Health with HTTP Service...
✅ Health Test: Success (XXXms)
❌ Health Test: [error message]
```

#### En la Red (Network):
- Busca peticiones a `web-production-08299.up.railway.app`
- Verifica que las peticiones tengan estado **200 OK**
- Si hay errores, verifica el tipo de error:
  - **CORS error**: Problema de configuración CORS
  - **net::ERR_FAILED**: Problema de conectividad
  - **ERR_CLEARTEXT_NOT_PERMITTED**: Problema de HTTPS/HTTP

### 5. **Testing en la App**

#### Ir a la Sección de Testing:
1. En la app, ve a **"🚀 HTTP Service"** en el menú
2. Ejecuta los tests uno por uno:
   - **Test 1**: Health Check (HTTP Service)
   - **Test 2**: Articles (HTTP Service)
   - **Test 3**: Mobile API Health
   - **Test 4**: Mobile Articles

#### Interpretar Resultados:
- ✅ **Success**: El test funcionó correctamente
- ❌ **Failed**: Hay un problema que necesita investigación
- **Response Time**: Debería ser < 5000ms para Railway

### 6. **Problemas Comunes y Soluciones**

#### Problema: "CORS error" o "Access-Control-Allow-Origin"
**Solución**: El servidor ya está configurado con CORS permisivo
```javascript
// Ya implementado en working-server.cjs
const corsOptions = {
  origin: '*', // Acepta cualquier origen
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'Origin', 'User-Agent'],
  credentials: false
};
```

#### Problema: "net::ERR_FAILED" o "Failed to fetch"
**Soluciones**:
1. Verificar conectividad a internet
2. Verificar que Railway esté funcionando: https://web-production-08299.up.railway.app/health
3. Probar con el HTTP Service (bypass CORS)

#### Problema: "ERR_CLEARTEXT_NOT_PERMITTED"
**Solución**: Ya configurado en AndroidManifest.xml
```xml
<application android:usesCleartextTraffic="true" ...>
```

### 7. **Comandos de Testing desde PC**

#### Probar Railway directamente:
```bash
# Health check
curl -X GET "https://web-production-08299.up.railway.app/health" -H "Accept: application/json" -v

# Mobile health
curl -X GET "https://web-production-08299.up.railway.app/api/mobile/health" -H "Accept: application/json" -v

# Mobile articles
curl -X GET "https://web-production-08299.up.railway.app/api/mobile/articles" -H "Accept: application/json" -v
```

### 8. **Logs Importantes a Revisar**

#### En la App (Console):
- `🔧 API Config Debug`: Verifica que detecta la app como nativa
- `🔧 Using Railway for mobile app`: Confirma que usa la URL correcta
- `🧪 Testing...`: Logs de cada test
- `✅ Success` o `❌ Failed`: Resultados de tests

#### En DevTools (Network):
- Peticiones a Railway con estado 200
- Tiempo de respuesta < 5 segundos
- Sin errores de CORS o conectividad

### 9. **Checklist de Verificación**

- [ ] Dispositivo Android con depuración USB habilitada
- [ ] Chrome DevTools abierto en `chrome://inspect#devices`
- [ ] APK instalada y ejecutándose
- [ ] App inspeccionada en DevTools
- [ ] Tests ejecutados en la sección "🚀 HTTP Service"
- [ ] Logs revisados en Console
- [ ] Peticiones HTTP revisadas en Network
- [ ] Railway funcionando (verificado con curl)

### 10. **Contacto y Soporte**

Si encuentras problemas:
1. Revisa los logs en Chrome DevTools
2. Verifica que Railway esté funcionando
3. Prueba los comandos curl desde PC
4. Documenta el error específico encontrado

---

## 🚀 **APK Actualizado Listo**

**Archivo**: `app-release.apk`
**Tamaño**: 18.9 MB
**Fecha**: 05/10/2025 17:09
**Mejoras incluidas**:
- ✅ CORS configurado para máxima compatibilidad
- ✅ HTTP Service con CapacitorHttp (bypass CORS)
- ✅ Endpoints Mobile API y Mobile Articles
- ✅ Nuevo componente de testing "🚀 HTTP Service"
- ✅ Permisos de red optimizados para Android
- ✅ Configuración de API mejorada para APKs

¡Tu APK ahora debería conectarse correctamente a Railway! 🎉

