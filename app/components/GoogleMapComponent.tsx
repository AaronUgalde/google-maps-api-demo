'use client';

import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import { useState } from 'react';

interface MarkerData {
  id: number;
  position: { lat: number; lng: number };
  title: string;
}

export default function GoogleMapComponent() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';
  
  // Centro inicial: Ciudad de México
  const [center] = useState({ lat: 19.4326, lng: -99.1332 });
  const [markers, setMarkers] = useState<MarkerData[]>([
    { id: 1, position: { lat: 19.4326, lng: -99.1332 }, title: 'Centro de CDMX' },
    { id: 2, position: { lat: 19.4285, lng: -99.1277 }, title: 'Palacio de Bellas Artes' },
    { id: 3, position: { lat: 19.4203, lng: -99.1468 }, title: 'Ángel de la Independencia' },
  ]);

  const handleMapClick = (event: google.maps.MapMouseEvent) => {
    if (event.latLng) {
      const newMarker: MarkerData = {
        id: Date.now(),
        position: { lat: event.latLng.lat(), lng: event.latLng.lng() },
        title: `Marcador ${markers.length + 1}`,
      };
      setMarkers([...markers, newMarker]);
    }
  };

  const handleMarkerClick = (markerId: number) => {
    setMarkers(markers.filter(m => m.id !== markerId));
  };

  if (!apiKey) {
    return (
      <div className="w-full h-[600px] flex items-center justify-center bg-gray-100 rounded-lg">
        <div className="text-center p-8">
          <p className="text-red-600 font-semibold mb-2">⚠️ API Key no configurada</p>
          <p className="text-gray-600">
            Por favor, agrega tu Google Maps API Key en el archivo .env.local
          </p>
        </div>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey}>
      <div className="w-full h-[600px] rounded-lg overflow-hidden shadow-lg">
        <Map
          defaultCenter={center}
          defaultZoom={13}
          mapId="demo-map"
          onClick={handleMapClick}
          gestureHandling="greedy"
          disableDefaultUI={false}
        >
          {markers.map((marker) => (
            <AdvancedMarker
              key={marker.id}
              position={marker.position}
              title={marker.title}
              onClick={() => handleMarkerClick(marker.id)}
            >
              <Pin
                background={'#FF0000'}
                borderColor={'#990000'}
                glyphColor={'#FFFFFF'}
              />
            </AdvancedMarker>
          ))}
        </Map>
      </div>
      <div className="mt-4 text-sm text-gray-600">
        <p>💡 Haz clic en el mapa para agregar marcadores</p>
        <p>💡 Haz clic en un marcador para eliminarlo</p>
      </div>
    </APIProvider>
  );
}
