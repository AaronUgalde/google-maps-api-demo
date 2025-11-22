# Preguntas Frecuentes

## API Key

### Como obtengo una API Key?
1. Ve a Google Cloud Console
2. Crea un proyecto
3. Habilita Maps JavaScript API
4. Crea credenciales
5. Copia la key en .env.local

### Es gratis?
Google ofrece $200 USD gratis al mes. Suficiente para uso basico.

## Uso del Mapa

### Como cambio la ubicacion inicial?
Modifica el parametro center en el componente Map.

### Como agrego mas marcadores?
Agrega objetos al array markers en el estado del componente.

## Errores Comunes

### El mapa no carga
- Verifica que .env.local tenga la API key
- Reinicia el servidor de desarrollo
- Habilita facturacion en Google Cloud

### API Key invalida
- Habilita Maps JavaScript API en Cloud Console
- Verifica restricciones de la key
