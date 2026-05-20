import { useState, useEffect } from 'react';
import { getWeatherByCity } from '../services/weatherAPI';

export function useWeather(cityName) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  useEffect(() => {
    if (!cityName) {
      setWeather(null);
      setError(null);
      return;
    }

    let cancelled = false;

    async function fetchWeather() {
      try {
        setLoading(true);
        setError(null);
        setWeather(null);
        const data = await getWeatherByCity(cityName);
        if (!cancelled) setWeather(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchWeather();
    return () => { cancelled = true; };
  }, [cityName]);

  return { weather, loading, error };
}
