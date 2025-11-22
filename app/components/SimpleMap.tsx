'use client';

import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';

interface SimpleMapProps {
  center?: { lat: number; lng: number };
  zoom?: number;
  markers?: Array<{ lat: number; lng: number; title: string }>;
}

/**
 * Componente de mapa simple para casos de uso básicos
 * Útil cuando solo necesitas mostrar un mapa estático con algunos marcadores
 */
export default function SimpleMap({ 
  center = { lat: 19.4326, lng: -99.1332 },
  zoom = 12,
  markers = []
}: SimpleMapProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

  if (!apiKey) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-lg">
        <p className="text-gray-600">API Key no configurada</p>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey}>
      <Map
        defaultCenter={center}
        defaultZoom={zoom}
        mapId="simple-map"
        gestureHandling="cooperative"
        disableDefaultUI={true}
        zoomControl={true}
      >
        {markers.map((marker, index) => (
          <AdvancedMarker
            key={index}
            position={{ lat: marker.lat, lng: marker.lng }}
            title={marker.title}
          />
        ))}
      </Map>
    </APIProvider>
  );
}
