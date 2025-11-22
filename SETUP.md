# 🚀 INSTRUCCIONES DE INSTALACIÓN

## Paso 1: Instalar dependencias

Ejecuta en la terminal:

```bash
npm install
```

Esto instalará:
- @googlemaps/js-api-loader (v1.16.8)
- @vis.gl/react-google-maps (v1.3.4)
- @types/google.maps (v3.58.1)

## Paso 2: Obtener tu Google Maps API Key

1. Ve a: https://console.cloud.google.com/
2. Crea un proyecto nuevo (o selecciona uno existente)
3. En el menú lateral, ve a "APIs y servicios" > "Biblioteca"
4. Busca y habilita estas APIs:
   - **Maps JavaScript API** (requerida)
   - **Geocoding API** (requerida para búsqueda)
   - **Places API** (opcional)
5. Ve a "APIs y servicios" > "Credenciales"
6. Haz clic en "Crear credenciales" > "Clave de API"
7. Copia tu API Key

## Paso 3: Configurar tu API Key

1. Abre el archivo `.env.local` (ya creado en la raíz del proyecto)
2. Reemplaza `TU_API_KEY_AQUI` con tu API Key real:

```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSy...tu_key_real_aqui
```

⚠️ **IMPORTANTE**: No compartas tu API Key públicamente ni la subas a GitHub

## Paso 4: Ejecutar el proyecto

```bash
npm run dev
```

Abre tu navegador en: http://localhost:3000

## ✅ Verificación

Si todo está configurado correctamente, deberías ver:
- Un mapa interactivo de Google Maps
- Un buscador de lugares en la parte superior
- Marcadores que puedes agregar haciendo clic en el mapa

## 🐛 Si algo no funciona:

### Error: "API Key no configurada"
- Verifica que el archivo `.env.local` existe en la raíz del proyecto
- Verifica que la variable se llame exactamente: `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`
- Reinicia el servidor de desarrollo (Ctrl+C y `npm run dev` de nuevo)

### Error: "This API key is not authorized"
- Ve a Google Cloud Console > Credenciales
- Habilita las APIs necesarias (Maps JavaScript API, Geocoding API)
- Espera unos minutos para que los cambios se propaguen

### El mapa no carga
- Abre la consola del navegador (F12)
- Busca errores en rojo
- Verifica que tu API Key tenga facturación habilitada (Google da $200 USD gratis al mes)

## 💡 Próximos pasos

Una vez que la aplicación funcione:
1. Juega con el mapa: haz clic para agregar marcadores
2. Usa el buscador: prueba "Zócalo CDMX" o "Torre Latinoamericana"
3. Haz clic en los marcadores para ver detalles y eliminarlos
4. Revisa el código en `app/components/` para entender cómo funciona

## 📚 Recursos útiles

- Google Maps Platform: https://developers.google.com/maps
- React Google Maps: https://visgl.github.io/react-google-maps/
- Next.js Docs: https://nextjs.org/docs

¡Disfruta desarrollando con Google Maps API! 🗺️
