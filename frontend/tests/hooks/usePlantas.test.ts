import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { usePlantas } from '../../src/hooks/usePlantas';
import * as plantaApi from '../../src/api/plantaApi';

vi.mock('../../src/api/plantaApi');

describe('usePlantas hook', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize with empty plantas and loading true', () => {
    vi.mocked(plantaApi.fetchPlantas).mockImplementation(() => new Promise(() => {}));

    const { result } = renderHook(() => usePlantas());

    expect(result.current.plantas).toEqual([]);
    expect(result.current.loading).toBe(true);
    expect(result.current.error).toBe(null);
  });

  it('should load plantas successfully', async () => {
    const mockPlantas = [
      { id: 1, nombre: 'Planta Norte', ubicacion: 'Monterrey' },
      { id: 2, nombre: 'Planta Sur', ubicacion: 'Guadalajara' },
    ];
    vi.mocked(plantaApi.fetchPlantas).mockResolvedValue(mockPlantas);

    const { result } = renderHook(() => usePlantas());

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.plantas).toEqual(mockPlantas);
    expect(result.current.error).toBe(null);
  });

  it('should handle fetch error', async () => {
    vi.mocked(plantaApi.fetchPlantas).mockRejectedValue(new Error('Network error'));

    const { result } = renderHook(() => usePlantas());

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).toBe('Network error');
  });
});