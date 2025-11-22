# 📖 Ejemplos de Uso

Esta guía muestra diferentes formas de usar los componentes de Google Maps en tu aplicación.

## 1. Mapa Simple (SimpleMap)

Para mostrar un mapa básico sin interactividad:

```tsx
import SimpleMap from './components/SimpleMap';

export default function Page() {
  return (
    <div className="h-96">
      <SimpleMap
        center={{ lat: 19.4326, lng: -99.1332 }}
        zoom={13}
        markers={[
          { lat: 19.4326, lng: -99.1332, title: 'Zócalo' },
          { lat: 19.4285, lng: -99.1277, title: 'Bellas Artes' }
        ]}
      />
    </div>
  );
}
```

## 2. Mapa Básico con Interacción (GoogleMapComponent)

Para un mapa donde puedes agregar/eliminar marcadores:

```tsx
import GoogleMapComponent from './components/GoogleMapComponent';

export default function Page() {
  return (
    <div>
      <h1>Mapa Interactivo</h1>
      <GoogleMapComponent />
    </div>
  );
}
```

## 3. Mapa Avanzado (AdvancedMapComponent)

Mapa completo con búsqueda, marcadores e InfoWindows:

```tsx
import AdvancedMapComponent from './components/AdvancedMapComponent';

export default function Page() {
  return (
    <div className="container mx-auto p-4">
      <AdvancedMapComponent />
    </div>
  );
}
```

## 4. Búsqueda de Lugares Standalone

Usar solo el componente de búsqueda:

```tsx
'use client';

import { useState } from 'react';
import PlacesSearch from './components/PlacesSearch';

export default function Page() {
  const [selectedPlace, setSelectedPlace] = useState(null);

  return (
    <div>
      <PlacesSearch 
        onPlaceSelect={(place) => {
          console.log('Lugar seleccionado:', place);
          setSelectedPlace(place);
        }} 
      />
      
      {selectedPlace && (
        <div>
          <h2>{selectedPlace.name}</h2>
          <p>{selectedPlace.address}</p>
        </div>
      )}
    </div>
  );
}
```

## 5. Mapa con Marcadores Dinámicos

```tsx
'use client';

import { useState } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';

export default function DynamicMap() {
  const [markers, setMarkers] = useState([
    { id: 1, lat: 19.4326, lng: -99.1332, color: '#FF0000' },
    { id: 2, lat: 19.4285, lng: -99.1277, color: '#00FF00' },
  ]);

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

  return (
    <APIProvider apiKey={apiKey}>
      <div className="h-96">
        <Map
          defaultCenter={{ lat: 19.4326, lng: -99.1332 }}
          defaultZoom={13}
          mapId="dynamic-map"
        >
          {markers.map((marker) => (
            <AdvancedMarker
              key={marker.id}
              position={{ lat: marker.lat, lng: marker.lng }}
            >
              <Pin background={marker.color} />
            </AdvancedMarker>
          ))}
        </Map>
      </div>
      
      <button 
        onClick={() => {
          const newMarker = {
            id: Date.now(),
            lat: 19.4326 + (Math.random() - 0.5) * 0.1,
            lng: -99.1332 + (Math.random() - 0.5) * 0.1,
            color: `#${Math.floor(Math.random()*16777215).toString(16)}`
          };
          setMarkers([...markers, newMarker]);
        }}
      >
        Agregar Marcador Aleatorio
      </button>
    </APIProvider>
  );
}
```

## 6. Mapa con Geocodificación Inversa

Obtener dirección de coordenadas:

```tsx
'use client';

import { useState } from 'react';
import { APIProvider, Map } from '@vis.gl/react-google-maps';

export default function ReverseGeocoding() {
  const [address, setAddress] = useState('');
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

  const handleMapClick = async (event: google.maps.MapMouseEvent) => {
    if (event.latLng) {
      const lat = event.latLng.lat();
      const lng = event.latLng.lng();
      
      // Geocodificación inversa
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${apiKey}`
      );
      const data = await response.json();
      
      if (data.results[0]) {
        setAddress(data.results[0].formatted_address);
      }
    }
  };

  return (
    <APIProvider apiKey={apiKey}>
      <div className="h-96">
        <Map
          defaultCenter={{ lat: 19.4326, lng: -99.1332 }}
          defaultZoom={13}
          mapId="reverse-geocoding-map"
          onClick={handleMapClick}
        />
      </div>
      {address && (
        <div className="mt-4 p-4 bg-blue-50 rounded">
          <p className="font-semibold">Dirección:</p>
          <p>{address}</p>
        </div>
      )}
    </APIProvider>
  );
}
```

## 7. Mapa con Múltiples Estilos

```tsx
import { APIProvider, Map } from '@vis.gl/react-google-maps';

const mapStyles = {
  night: [
    { elementType: 'geometry', stylers: [{ color: '#242f3e' }] },
    { elementType: 'labels.text.stroke', stylers: [{ color: '#242f3e' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#746855' }] },
  ],
  retro: [
    { elementType: 'geometry', stylers: [{ color: '#ebe3cd' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#523735' }] },
  ],
};

export default function StyledMap({ style = 'night' }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

  return (
    <APIProvider apiKey={apiKey}>
      <div className="h-96">
        <Map
          defaultCenter={{ lat: 19.4326, lng: -99.1332 }}
          defaultZoom={13}
          styles={mapStyles[style]}
        />
      </div>
    </APIProvider>
  );
}
```

## 8. Calcular Distancia entre Puntos

```tsx
'use client';

import { useState } from 'react';
import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';

export default function DistanceCalculator() {
  const [points, setPoints] = useState<Array<{ lat: number; lng: number }>>([]);
  const [distance, setDistance] = useState<number | null>(null);

  const calculateDistance = (p1: { lat: number; lng: number }, p2: { lat: number; lng: number }) => {
    const R = 6371; // Radio de la Tierra en km
    const dLat = (p2.lat - p1.lat) * Math.PI / 180;
    const dLng = (p2.lng - p1.lng) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(p1.lat * Math.PI / 180) * Math.cos(p2.lat * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const handleMapClick = (event: google.maps.MapMouseEvent) => {
    if (event.latLng) {
      const newPoint = { lat: event.latLng.lat(), lng: event.latLng.lng() };
      
      if (points.length === 0) {
        setPoints([newPoint]);
      } else if (points.length === 1) {
        const dist = calculateDistance(points[0], newPoint);
        setDistance(dist);
        setPoints([points[0], newPoint]);
      } else {
        setPoints([newPoint]);
        setDistance(null);
      }
    }
  };

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

  return (
    <APIProvider apiKey={apiKey}>
      <div className="h-96">
        <Map
          defaultCenter={{ lat: 19.4326, lng: -99.1332 }}
          defaultZoom={13}
          mapId="distance-calculator"
          onClick={handleMapClick}
        >
          {points.map((point, index) => (
            <AdvancedMarker
              key={index}
              position={point}
            />
          ))}
        </Map>
      </div>
      
      <div className="mt-4">
        <p>Haz clic en 2 puntos para calcular la distancia</p>
        {distance && (
          <p className="font-bold text-lg text-blue-600">
            Distancia: {distance.toFixed(2)} km
          </p>
        )}
      </div>
    </APIProvider>
  );
}
```

## Consejos de Rendimiento

1. **Usa `mapId` único** para cada instancia de mapa
2. **Limita el número de marcadores** (>1000 puede afectar el rendimiento)
3. **Usa `useCallback`** para funciones que se pasan como props
4. **Considera clustering** para muchos marcadores
5. **Lazy load** de mapas en componentes que no están visibles

## Más Recursos

- [Google Maps Platform](https://developers.google.com/maps)
- [vis.gl/react-google-maps Docs](https://visgl.github.io/react-google-maps/)
- [Map Styling Wizard](https://mapstyle.withgoogle.com/)
