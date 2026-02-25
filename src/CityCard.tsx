import type { CityWeather } from './types';
import { getWeatherDescription, getWeatherIcon } from './api';

interface Props {
  city: CityWeather;
  onRemove: (id: string) => void;
}

export default function CityCard({ city, onRemove }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-teal-100 p-6 relative group">
      <button
        onClick={() => onRemove(city.id)}
        className="absolute top-3 right-3 text-gray-300 hover:text-red-500 transition-colors text-xl leading-none cursor-pointer"
        aria-label={`Remove ${city.name}`}
      >
        ×
      </button>

      <h3 className="text-lg font-semibold text-gray-800">{city.name}</h3>
      <p className="text-sm text-gray-500 mb-4">{city.country}</p>

      {city.loading && (
        <div className="flex items-center justify-center py-8">
          <div className="w-8 h-8 border-3 border-teal-200 border-t-teal-500 rounded-full animate-spin" />
        </div>
      )}

      {city.error && <p className="text-red-500 text-sm py-4">{city.error}</p>}

      {city.weather && !city.loading && (
        <>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">{getWeatherIcon(city.weather.weatherCode)}</span>
            <div>
              <p className="text-3xl font-bold text-teal-700">{city.weather.temperature}°C</p>
              <p className="text-sm text-gray-500">{getWeatherDescription(city.weather.weatherCode)}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="bg-sky-50 rounded-lg p-3">
              <p className="text-gray-500">Humidity</p>
              <p className="font-semibold text-sky-700">{city.weather.humidity}%</p>
            </div>
            <div className="bg-teal-50 rounded-lg p-3">
              <p className="text-gray-500">Wind</p>
              <p className="font-semibold text-teal-700">{city.weather.windSpeed} km/h</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
