import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useOrdenes } from '../../src/hooks/useOrdenes';
import * as ordenApi from '../../src/api/ordenApi';

vi.mock('../../src/api/ordenApi');

describe('useOrdenes hook', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize with empty ordenes and loading true', () => {
    vi.mocked(ordenApi.fetchOrdenes).mockImplementation(() => new Promise(() => {}));

    const { result } = renderHook(() => useOrdenes());

    expect(result.current.ordenes).toEqual([]);
    expect(result.current.loading).toBe(true);
    expect(result.current.error).toBe(null);
  });

  it('should load ordenes successfully', async () => {
    const mockOrdenes = [
      { id: 1, planta_id: 1, centro_id: 1, producto: 'Test', cantidad: 10, fecha_creacion: '2024-01-01', estado: 'pendiente' },
    ];
    vi.mocked(ordenApi.fetchOrdenes).mockResolvedValue(mockOrdenes);

    const { result } = renderHook(() => useOrdenes());

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.ordenes).toEqual(mockOrdenes);
    expect(result.current.error).toBe(null);
  });

  it('should handle fetch error', async () => {
    vi.mocked(ordenApi.fetchOrdenes).mockRejectedValue(new Error('Network error'));

    const { result } = renderHook(() => useOrdenes());

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).toBe('Network error');
  });

  it('should create orden successfully', async () => {
    const newOrden = { id: 1, planta_id: 1, centro_id: 1, producto: 'Test', cantidad: 10, fecha_creacion: '2024-01-01', estado: 'pendiente' };
    const mockOrdenes = [newOrden];
    vi.mocked(ordenApi.fetchOrdenes).mockResolvedValue(mockOrdenes);
    vi.mocked(ordenApi.createOrdenApi).mockResolvedValue(newOrden);

    const { result } = renderHook(() => useOrdenes());

    await waitFor(() => expect(result.current.loading).toBe(false));

    const ordenToCreate = { planta_id: 1, centro_id: 1, producto: 'Test', cantidad: 10, estado: 'pendiente' };
    await result.current.createOrden(ordenToCreate);

    expect(ordenApi.createOrdenApi).toHaveBeenCalledWith(ordenToCreate);
  });
});