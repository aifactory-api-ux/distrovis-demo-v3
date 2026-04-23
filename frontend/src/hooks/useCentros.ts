import { useState, useEffect } from 'react';
import { CentroDistribucion } from '../types/CentroDistribucion';
import { fetchCentros } from '../api/centroApi';

export function useCentros(): {
  centros: CentroDistribucion[];
  loading: boolean;
  error: string | null;
} {
  const [centros, setCentros] = useState<CentroDistribucion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCentros = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchCentros();
        setCentros(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    loadCentros();
  }, []);

  return { centros, loading, error };
}