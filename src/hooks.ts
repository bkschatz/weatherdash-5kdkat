import { useState, useEffect, useCallback } from 'react';
import type { CityWeather, GeoResult } from './types';
import { fetchWeather } from './api';

const STORAGE_KEY = 'weatherdash-cities';

interface StoredCity {
  id: string;
  name: string;
  country: string;
  latitude: number;
  longitude: number;
}

function loadCities(): StoredCity[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCities(cities: StoredCity[]) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(cities.map(({ id, name, country, latitude, longitude }) => ({ id, name, country, latitude, longitude })))
  );
}

export function useCities() {
  const [cities, setCities] = useState<CityWeather[]>([]);

  const refreshWeather = useCallback(async (cityList: CityWeather[]) => {
    const updated = await Promise.all(
      cityList.map(async (city) => {
        try {
          const weather = await fetchWeather(city.latitude, city.longitude);
          return { ...city, weather, loading: false, error: undefined };
        } catch {
          return { ...city, loading: false, error: 'Failed to load weather' };
        }
      })
    );
    setCities(updated);
  }, []);

  useEffect(() => {
    const stored = loadCities();
    if (stored.length > 0) {
      const initial = stored.map((c) => ({ ...c, loading: true }));
      setCities(initial);
      refreshWeather(initial);
    }
  }, [refreshWeather]);

  const addCity = useCallback(
    (geo: GeoResult) => {
      const id = `${geo.latitude}-${geo.longitude}`;
      setCities((prev) => {
        if (prev.some((c) => c.id === id)) return prev;
        const newCity: CityWeather = {
          id,
          name: geo.name,
          country: geo.country,
          latitude: geo.latitude,
          longitude: geo.longitude,
          loading: true,
        };
        const next = [...prev, newCity];
        saveCities(next);
        fetchWeather(geo.latitude, geo.longitude)
          .then((weather) =>
            setCities((cur) => cur.map((c) => (c.id === id ? { ...c, weather, loading: false } : c)))
          )
          .catch(() =>
            setCities((cur) => cur.map((c) => (c.id === id ? { ...c, loading: false, error: 'Failed to load' } : c)))
          );
        return next;
      });
    },
    []
  );

  const removeCity = useCallback((id: string) => {
    setCities((prev) => {
      const next = prev.filter((c) => c.id !== id);
      saveCities(next);
      return next;
    });
  }, []);

  const refresh = useCallback(() => {
    setCities((prev) => {
      const loading = prev.map((c) => ({ ...c, loading: true }));
      refreshWeather(loading);
      return loading;
    });
  }, [refreshWeather]);

  return { cities, addCity, removeCity, refresh };
}
