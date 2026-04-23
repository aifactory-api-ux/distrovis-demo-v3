import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('kpiApi', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('fetchKpis should return kpi object on success', async () => {
    const mockKpi = {
      total_ordenes: 100,
      ordenes_pendientes: 20,
      ordenes_completadas: 80,
      productos_despachados: 500,
    };
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockKpi),
    });

    const { fetchKpis } = await import('../src/api/kpiApi');
    const result = await fetchKpis();

    expect(result).toEqual(mockKpi);
    expect(mockFetch).toHaveBeenCalledWith(expect.stringContaining('/kpis'));
  });

  it('fetchKpis should throw error on failure', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
    });

    const { fetchKpis } = await import('../src/api/kpiApi');
    await expect(fetchKpis()).rejects.toThrow('Failed to fetch KPIs');
  });
});