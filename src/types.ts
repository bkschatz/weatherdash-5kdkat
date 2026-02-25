export interface GeoResult {
  name: string;
  country: string;
  admin1?: string;
  latitude: number;
  longitude: number;
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
}

export interface CityWeather {
  id: string;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
  weather?: WeatherData;
  loading: boolean;
  error?: string;
}
