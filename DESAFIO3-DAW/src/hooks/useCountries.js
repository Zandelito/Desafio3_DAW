import { useState, useEffect } from 'react';
import { getAllCountries } from '../services/countriesAPI';

export function useCountries() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchCountries() {
      try {
        setLoading(true);
        setError(null);
        const data = await getAllCountries();
        if (!cancelled) setCountries(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchCountries();
    return () => { cancelled = true; };
  }, []);

  return { countries, loading, error };
}
