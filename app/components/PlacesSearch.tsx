'use client';

import { useState, useCallback } from 'react';

interface Place {
  name: string;
  address: string;
  lat: number;
  lng: number;
}

interface PlacesSearchProps {
  onPlaceSelect: (place: Place) => void;
}

export default function PlacesSearch({ onPlaceSelect }: PlacesSearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Place[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchPlaces = useCallback(async () => {
    if (!query.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // Usando la API de Geocoding de Google
      const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(query)}&key=${apiKey}`
      );
      
      const data = await response.json();
      
      if (data.status === 'OK') {
        const places: Place[] = data.results.map((result: any) => ({
          name: result.formatted_address.split(',')[0],
          address: result.formatted_address,
          lat: result.geometry.location.lat,
          lng: result.geometry.location.lng,
        }));
        setResults(places);
      } else {
        setError('No se encontraron resultados');
        setResults([]);
      }
    } catch (err) {
      setError('Error al buscar lugares');
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    searchPlaces();
  };

  return (
    <div className="w-full mb-6">
      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar lugares (ej: Zócalo, Ciudad de México)"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
        >
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </form>

      {error && (
        <div className="p-3 bg-red-100 text-red-700 rounded-lg mb-4">
          {error}
        </div>
      )}

      {results.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm max-h-64 overflow-y-auto">
          {results.map((place, index) => (
            <button
              key={index}
              onClick={() => onPlaceSelect(place)}
              className="w-full text-left px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0 transition-colors"
            >
              <div className="font-semibold text-gray-900">{place.name}</div>
              <div className="text-sm text-gray-600">{place.address}</div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
