import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('centroApi', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('fetchCentros should return centros array on success', async () => {
    const mockCentros = [
      { id: 1, nombre: 'Centro Norte', ubicacion: 'CDMX' },
      { id: 2, nombre: 'Centro Sur', ubicacion: 'Guadalajara' },
    ];
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockCentros),
    });

    const { fetchCentros } = await import('../src/api/centroApi');
    const result = await fetchCentros();

    expect(result).toEqual(mockCentros);
    expect(mockFetch).toHaveBeenCalledWith(expect.stringContaining('/centros'));
  });

  it('fetchCentros should throw error on failure', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
    });

    const { fetchCentros } = await import('../src/api/centroApi');
    await expect(fetchCentros()).rejects.toThrow('Failed to fetch centros');
  });
});