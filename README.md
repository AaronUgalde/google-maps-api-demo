# 🗺️ Google Maps API Demo - Next.js

Aplicación de demostración completa de Google Maps API utilizando Next.js 16, React 19 y TypeScript.

## ✨ Características

- 🗺️ **Mapa interactivo** con Google Maps Platform
- 📍 **Marcadores personalizados** que puedes agregar/eliminar
- 🔍 **Búsqueda de lugares** con geocodificación
- 💬 **Ventanas de información** (InfoWindows) con detalles
- 🎨 **Interfaz moderna** con Tailwind CSS
- ⚡ **Optimizado** para Next.js 16 con App Router

## 🚀 Inicio Rápido

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar Google Maps API Key

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un proyecto nuevo o selecciona uno existente
3. Habilita las siguientes APIs:
   - Maps JavaScript API
   - Geocoding API
   - Places API (opcional)
4. Crea una API Key en "Credenciales"
5. Copia tu API Key

### 3. Configurar variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto y agrega:

```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=tu_api_key_aqui
```

### 4. Ejecutar el proyecto

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📁 Estructura del Proyecto

```
google-maps-api-demo/
├── app/
│   ├── components/
│   │   ├── AdvancedMapComponent.tsx    # Componente principal del mapa
│   │   ├── GoogleMapComponent.tsx      # Componente básico del mapa
│   │   └── PlacesSearch.tsx            # Búsqueda de lugares
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── .env.local                          # Variables de entorno (crear)
├── package.json
└── README.md
```

## 🎯 Funcionalidades Implementadas

### 1. Mapa Interactivo
- Visualización de mapa de Google Maps
- Controles de zoom y navegación
- Gestos táctiles optimizados

### 2. Marcadores Dinámicos
- Agregar marcadores haciendo clic en el mapa
- Marcadores con colores personalizados
- Eliminar marcadores mediante InfoWindow

### 3. Búsqueda de Lugares
- Búsqueda por dirección o nombre de lugar
- Geocodificación de direcciones
- Selección de resultados con navegación automática

### 4. InfoWindows
- Ventanas emergentes con información del marcador
- Título y dirección del lugar
- Botón para eliminar marcadores

## 🛠️ Tecnologías Utilizadas

- **Next.js 16** - Framework de React con App Router
- **React 19** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **@vis.gl/react-google-maps** - Componentes de React para Google Maps
- **Tailwind CSS 4** - Framework de CSS utility-first
- **Google Maps JavaScript API** - API de mapas de Google

## 📚 Componentes Principales

### AdvancedMapComponent
Componente principal que integra todas las funcionalidades:
- Gestión de estado del mapa
- Manejo de marcadores
- Integración con búsqueda de lugares
- InfoWindows interactivas

### PlacesSearch
Componente de búsqueda que utiliza la Geocoding API:
- Input de búsqueda
- Lista de resultados
- Manejo de errores

## 🔐 Seguridad de la API Key

Para producción, asegúrate de:

1. **Restringir tu API Key** en Google Cloud Console:
   - Por dominio (para aplicaciones web)
   - Por dirección IP (para servidores)
   
2. **Limitar las APIs** que puede usar tu key

3. **Monitorear el uso** para detectar abusos

## 🎨 Personalización

### Cambiar el estilo del mapa

En `AdvancedMapComponent.tsx`, agrega el prop `styles`:

```typescript
<Map
  mapId="advanced-demo-map"
  styles={[
    // Tu estilo personalizado aquí
  ]}
  // ... otros props
/>
```

### Cambiar colores de marcadores

Modifica los props de `<Pin>`:

```typescript
<Pin
  background={'#4F46E5'}  // Color de fondo
  borderColor={'#3730A3'} // Color del borde
  glyphColor={'#FFFFFF'}  // Color del ícono
/>
```

## 📖 Recursos Adicionales

- [Documentación de Google Maps Platform](https://developers.google.com/maps)
- [vis.gl React Google Maps](https://visgl.github.io/react-google-maps/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Guía de API Key](https://developers.google.com/maps/documentation/javascript/get-api-key)

## 🐛 Solución de Problemas

### El mapa no se muestra
- Verifica que tu API Key esté correctamente configurada en `.env.local`
- Asegúrate de que Maps JavaScript API esté habilitada
- Revisa la consola del navegador para errores

### Error de cuota excedida
- Verifica tu uso en Google Cloud Console
- Considera habilitar facturación si es necesario
- Revisa los límites de tu plan

## 📝 Licencia

MIT

## 👨‍💻 Autor

Desarrollado como proyecto de demostración de Google Maps API con Next.js
