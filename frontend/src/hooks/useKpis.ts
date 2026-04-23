import { useState, useEffect, useCallback } from 'react';
import { KPI } from '../types/KPI';
import { fetchKpis } from '../api/kpiApi';

export function useKpis(): {
  kpis: KPI | null;
  loading: boolean;
  error: string | null;
  refresh: () => void;
} {
  const [kpis, setKpis] = useState<KPI | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadKpis = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchKpis();
      setKpis(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadKpis();
  }, [loadKpis]);

  return { kpis, loading, error, refresh: loadKpis };
}