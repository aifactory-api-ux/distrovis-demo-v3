import { useState, useEffect, useCallback } from 'react';
import { Orden } from '../types/Orden';
import { OrdenCreate } from '../types/OrdenCreate';
import { fetchOrdenes, createOrden as createOrdenApi } from '../api/ordenApi';

export function useOrdenes(): {
  ordenes: Orden[];
  loading: boolean;
  error: string | null;
  createOrden: (data: OrdenCreate) => Promise<void>;
  refreshing: boolean;
  refresh: () => void;
} {
  const [ordenes, setOrdenes] = useState<Orden[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const loadOrdenes = useCallback(async () => {
    try {
      setError(null);
      if (ordenes.length === 0) {
        setLoading(true);
      } else {
        setRefreshing(true);
      }
      const data = await fetchOrdenes();
      setOrdenes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [ordenes.length]);

  useEffect(() => {
    loadOrdenes();
  }, [loadOrdenes]);

  const createOrden = useCallback(async (data: OrdenCreate) => {
    try {
      const newOrden = await createOrdenApi(data);
      setOrdenes(prev => [newOrden, ...prev]);
    } catch (err) {
      throw err;
    }
  }, []);

  return { ordenes, loading, error, createOrden, refreshing, refresh: loadOrdenes };
}