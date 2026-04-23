import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useCentros } from '../../src/hooks/useCentros';
import * as centroApi from '../../src/api/centroApi';

vi.mock('../../src/api/centroApi');

describe('useCentros hook', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize with empty centros and loading true', () => {
    vi.mocked(centroApi.fetchCentros).mockImplementation(() => new Promise(() => {}));

    const { result } = renderHook(() => useCentros());

    expect(result.current.centros).toEqual([]);
    expect(result.current.loading).toBe(true);
    expect(result.current.error).toBe(null);
  });

  it('should load centros successfully', async () => {
    const mockCentros = [
      { id: 1, nombre: 'Centro Norte', ubicacion: 'CDMX' },
      { id: 2, nombre: 'Centro Sur', ubicacion: 'Guadalajara' },
    ];
    vi.mocked(centroApi.fetchCentros).mockResolvedValue(mockCentros);

    const { result } = renderHook(() => useCentros());

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.centros).toEqual(mockCentros);
    expect(result.current.error).toBe(null);
  });

  it('should handle fetch error', async () => {
    vi.mocked(centroApi.fetchCentros).mockRejectedValue(new Error('Network error'));

    const { result } = renderHook(() => useCentros());

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).toBe('Network error');
  });
});