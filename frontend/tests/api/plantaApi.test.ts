import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('plantaApi', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('fetchPlantas should return plantas array on success', async () => {
    const mockPlantas = [
      { id: 1, nombre: 'Planta Norte', ubicacion: 'Monterrey' },
      { id: 2, nombre: 'Planta Sur', ubicacion: 'Guadalajara' },
    ];
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockPlantas),
    });

    const { fetchPlantas } = await import('../src/api/plantaApi');
    const result = await fetchPlantas();

    expect(result).toEqual(mockPlantas);
    expect(mockFetch).toHaveBeenCalledWith(expect.stringContaining('/plantas'));
  });

  it('fetchPlantas should throw error on failure', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
    });

    const { fetchPlantas } = await import('../src/api/plantaApi');
    await expect(fetchPlantas()).rejects.toThrow('Failed to fetch plantas');
  });
});