'use client';

import { APIProvider, Map, AdvancedMarker, Pin, InfoWindow } from '@vis.gl/react-google-maps';
import { useState, useCallback } from 'react';
import PlacesSearch from './PlacesSearch';

interface MarkerData {
  id: number;
  position: { lat: number; lng: number };
  title: string;
  address?: string;
}

interface Place {
  name: string;
  address: string;
  lat: number;
  lng: number;
}

export default function AdvancedMapComponent() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';
  
  const [center, setCenter] = useState({ lat: 19.4326, lng: -99.1332 });
  const [zoom, setZoom] = useState(13);
  const [markers, setMarkers] = useState<MarkerData[]>([
    { 
      id: 1, 
      position: { lat: 19.4326, lng: -99.1332 }, 
      title: 'Zócalo',
      address: 'Centro Histórico, Ciudad de México'
    },
  ]);
  const [selectedMarker, setSelectedMarker] = useState<number | null>(null);

  const handleMapClick = useCallback((event: google.maps.MapMouseEvent) => {
    if (event.latLng) {
      const newMarker: MarkerData = {
        id: Date.now(),
        position: { lat: event.latLng.lat(), lng: event.latLng.lng() },
        title: `Ubicación personalizada`,
        address: `${event.latLng.lat().toFixed(6)}, ${event.latLng.lng().toFixed(6)}`,
      };
      setMarkers([...markers, newMarker]);
    }
  }, [markers]);

  const handlePlaceSelect = useCallback((place: Place) => {
    const newMarker: MarkerData = {
      id: Date.now(),
      position: { lat: place.lat, lng: place.lng },
      title: place.name,
      address: place.address,
    };
    setMarkers([...markers, newMarker]);
    setCenter({ lat: place.lat, lng: place.lng });
    setZoom(15);
  }, [markers]);

  const handleDeleteMarker = useCallback((markerId: number) => {
    setMarkers(markers.filter(m => m.id !== markerId));
    setSelectedMarker(null);
  }, [markers]);

  if (!apiKey) {
    return (
      <div className="w-full h-[600px] flex items-center justify-center bg-gray-100 rounded-lg">
        <div className="text-center p-8">
          <p className="text-red-600 font-semibold mb-2 text-xl">⚠️ API Key no configurada</p>
          <p className="text-gray-600 mb-4">
            Por favor, agrega tu Google Maps API Key en el archivo .env.local
          </p>
          <div className="text-left bg-gray-800 text-white p-4 rounded-lg text-sm max-w-md mx-auto">
            <p className="mb-2">Pasos para obtener tu API Key:</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>Ve a Google Cloud Console</li>
              <li>Crea un proyecto nuevo</li>
              <li>Habilita Maps JavaScript API</li>
              <li>Crea credenciales (API Key)</li>
              <li>Copia la key en .env.local</li>
            </ol>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <PlacesSearch onPlaceSelect={handlePlaceSelect} />
      
      <APIProvider apiKey={apiKey}>
        <div className="w-full h-[600px] rounded-lg overflow-hidden shadow-lg border border-gray-200">
          <Map
            center={center}
            zoom={zoom}
            mapId="advanced-demo-map"
            onClick={handleMapClick}
            gestureHandling="greedy"
            disableDefaultUI={false}
            onCenterChanged={(e) => setCenter(e.detail.center)}
            onZoomChanged={(e) => setZoom(e.detail.zoom)}
          >
            {markers.map((marker) => (
              <AdvancedMarker
                key={marker.id}
                position={marker.position}
                title={marker.title}
                onClick={() => setSelectedMarker(marker.id)}
              >
                <Pin
                  background={marker.id === selectedMarker ? '#4F46E5' : '#EF4444'}
                  borderColor={marker.id === selectedMarker ? '#3730A3' : '#991B1B'}
                  glyphColor={'#FFFFFF'}
                  scale={marker.id === selectedMarker ? 1.2 : 1}
                />
              </AdvancedMarker>
            ))}

            {selectedMarker && (
              <InfoWindow
                position={markers.find(m => m.id === selectedMarker)?.position}
                onCloseClick={() => setSelectedMarker(null)}
              >
                <div className="p-2 max-w-xs">
                  <h3 className="font-bold text-gray-900 mb-1">
                    {markers.find(m => m.id === selectedMarker)?.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">
                    {markers.find(m => m.id === selectedMarker)?.address}
                  </p>
                  <button
                    onClick={() => handleDeleteMarker(selectedMarker)}
                    className="text-xs bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors"
                  >
                    Eliminar marcador
                  </button>
                </div>
              </InfoWindow>
            )}
          </Map>
        </div>
      </APIProvider>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="font-semibold text-blue-900 mb-1">🗺️ Interactúa con el mapa</p>
          <p className="text-blue-700">Haz clic en cualquier lugar para agregar un marcador</p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <p className="font-semibold text-green-900 mb-1">🔍 Busca lugares</p>
          <p className="text-green-700">Usa el buscador para encontrar ubicaciones específicas</p>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg">
          <p className="font-semibold text-purple-900 mb-1">📍 Gestiona marcadores</p>
          <p className="text-purple-700">Haz clic en un marcador para ver detalles y eliminarlo</p>
        </div>
      </div>

      <div className="mt-4 bg-gray-50 p-4 rounded-lg">
        <p className="font-semibold text-gray-900 mb-2">Marcadores activos: {markers.length}</p>
        <div className="text-xs text-gray-600">
          Centro: {center.lat.toFixed(4)}, {center.lng.toFixed(4)} | Zoom: {zoom}
        </div>
      </div>
    </div>
  );
}
