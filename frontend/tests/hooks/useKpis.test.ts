import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useKpis } from '../../src/hooks/useKpis';
import * as kpiApi from '../../src/api/kpiApi';

vi.mock('../../src/api/kpiApi');

describe('useKpis hook', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize with null kpis and loading true', () => {
    vi.mocked(kpiApi.fetchKpis).mockImplementation(() => new Promise(() => {}));

    const { result } = renderHook(() => useKpis());

    expect(result.current.kpis).toBe(null);
    expect(result.current.loading).toBe(true);
    expect(result.current.error).toBe(null);
  });

  it('should load kpis successfully', async () => {
    const mockKpis = {
      total_ordenes: 100,
      ordenes_pendientes: 20,
      ordenes_completadas: 80,
      productos_despachados: 500,
    };
    vi.mocked(kpiApi.fetchKpis).mockResolvedValue(mockKpis);

    const { result } = renderHook(() => useKpis());

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.kpis).toEqual(mockKpis);
    expect(result.current.error).toBe(null);
  });

  it('should handle fetch error', async () => {
    vi.mocked(kpiApi.fetchKpis).mockRejectedValue(new Error('Network error'));

    const { result } = renderHook(() => useKpis());

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).toBe('Network error');
  });

  it('should refresh kpis', async () => {
    const mockKpis = {
      total_ordenes: 100,
      ordenes_pendientes: 20,
      ordenes_completadas: 80,
      productos_despachados: 500,
    };
    vi.mocked(kpiApi.fetchKpis).mockResolvedValue(mockKpis);

    const { result } = renderHook(() => useKpis());

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.kpis).toEqual(mockKpis);

    vi.mocked(kpiApi.fetchKpis).mockResolvedValue({ ...mockKpis, total_ordenes: 110 });
    result.current.refresh();

    await waitFor(() => expect(result.current.kpis?.total_ordenes).toBe(110));
  });
});