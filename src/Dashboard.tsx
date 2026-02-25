import SearchBar from './SearchBar';
import CityCard from './CityCard';
import { useCities } from './hooks';

interface Props {
  onBack: () => void;
}

export default function Dashboard({ onBack }: Props) {
  const { cities, addCity, removeCity, refresh } = useCities();

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-sky-50 to-white">
      <header className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <button onClick={onBack} className="text-2xl font-bold text-teal-700 hover:text-teal-800 cursor-pointer">
          WeatherDash
        </button>
        <button
          onClick={refresh}
          className="px-4 py-2 text-sm border border-teal-200 text-teal-700 rounded-lg hover:bg-teal-50 transition-colors cursor-pointer"
        >
          Refresh All
        </button>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex justify-center mb-10">
          <SearchBar onSelect={addCity} />
        </div>

        {cities.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-5xl mb-4 block">🌤️</span>
            <p className="text-gray-500 text-lg">No cities yet. Search above to add one!</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cities.map((city) => (
              <CityCard key={city.id} city={city} onRemove={removeCity} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
