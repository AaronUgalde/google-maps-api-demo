import AdvancedMapComponent from './components/AdvancedMapComponent';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            🗺️ Demo de Google Maps API
          </h1>
          <p className="text-gray-600 text-lg">
            Aplicación interactiva de Next.js con Google Maps
          </p>
        </header>

        <main className="bg-white rounded-xl shadow-2xl p-6 md:p-8">
          <AdvancedMapComponent />
        </main>

        <footer className="mt-8 text-center text-gray-600 text-sm">
          <p>
            Desarrollado con Next.js 16 + React 19 + Google Maps Platform
          </p>
          <p className="mt-2">
            <a 
              href="https://developers.google.com/maps" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Documentación de Google Maps API
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
