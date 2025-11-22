# 🛠️ Scripts Útiles

## Comandos de Desarrollo

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Compilar para producción
npm run build

# Ejecutar en producción
npm start

# Linter
npm run lint
```

## Comandos Adicionales Útiles

### Limpiar cache de Next.js
```bash
rm -rf .next
npm run dev
```

### Reinstalar dependencias
```bash
rm -rf node_modules package-lock.json
npm install
```

### Ver tamaño del bundle
```bash
npm run build
# Next.js mostrará automáticamente el tamaño de cada página
```

### Verificar tipos de TypeScript
```bash
npx tsc --noEmit
```

## Variables de Entorno

### Desarrollo (.env.local)
```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=tu_key_aqui
```

### Producción
En Vercel, Railway, u otro host, configura la variable de entorno en el dashboard del servicio.

## Solución Rápida de Problemas

### Problema: El mapa no carga
```bash
# 1. Verifica que .env.local existe y tiene la key
cat .env.local

# 2. Reinicia el servidor
# Presiona Ctrl+C en la terminal y ejecuta:
npm run dev
```

### Problema: Error de tipos de TypeScript
```bash
# Instalar tipos de Google Maps
npm install --save-dev @types/google.maps

# Reiniciar el servidor
npm run dev
```

### Problema: "Module not found"
```bash
# Reinstalar dependencias
rm -rf node_modules
npm install
```

## Despliegue

### Vercel (Recomendado)
```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel

# Configurar variable de entorno en Vercel dashboard:
# NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
```

### Netlify
```bash
# Instalar Netlify CLI
npm i -g netlify-cli

# Desplegar
netlify deploy --prod

# Configurar variable de entorno en Netlify dashboard
```

### Docker
```bash
# Construir imagen
docker build -t google-maps-demo .

# Ejecutar contenedor
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=tu_key \
  google-maps-demo
```

## Testing

### Probar en diferentes dispositivos
```bash
# El servidor estará disponible en tu red local
npm run dev -- -H 0.0.0.0

# Ahora puedes acceder desde tu móvil usando:
# http://[tu-ip-local]:3000
```

### Probar diferentes API Keys
```bash
# Crear archivo .env.local.backup
cp .env.local .env.local.backup

# Probar con otra key
echo "NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=otra_key" > .env.local
npm run dev
```

## Optimización

### Analizar el bundle
```bash
# Instalar bundle analyzer
npm install --save-dev @next/bundle-analyzer

# En next.config.ts, agrega:
# const withBundleAnalyzer = require('@next/bundle-analyzer')({
#   enabled: process.env.ANALYZE === 'true',
# })
# module.exports = withBundleAnalyzer(config)

# Analizar
ANALYZE=true npm run build
```

## Mantenimiento

### Actualizar Next.js
```bash
npm install next@latest react@latest react-dom@latest
```

### Actualizar todas las dependencias
```bash
npm update
```

### Verificar dependencias desactualizadas
```bash
npm outdated
```

## Tips de Desarrollo

1. **Hot Reload**: Los cambios se reflejan automáticamente sin reiniciar
2. **TypeScript**: Los errores aparecen en tiempo real en el editor
3. **Logs**: Revisa la consola del navegador (F12) para errores
4. **Network**: Usa la pestaña Network para ver llamadas a la API

## Recursos

- [Next.js CLI](https://nextjs.org/docs/app/api-reference/cli)
- [Vercel Docs](https://vercel.com/docs)
- [Google Cloud Console](https://console.cloud.google.com/)
