import { useState, useEffect } from 'react';
import { Planta } from '../types/Planta';
import { fetchPlantas } from '../api/plantaApi';

export function usePlantas(): {
  plantas: Planta[];
  loading: boolean;
  error: string | null;
} {
  const [plantas, setPlantas] = useState<Planta[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPlantas = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchPlantas();
        setPlantas(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    loadPlantas();
  }, []);

  return { plantas, loading, error };
}