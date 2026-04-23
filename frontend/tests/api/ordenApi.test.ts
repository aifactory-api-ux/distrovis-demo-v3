import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('ordenApi', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('fetchOrdenes should return ordenes array on success', async () => {
    const mockOrdenes = [
      { id: 1, planta_id: 1, centro_id: 1, producto: 'Test', cantidad: 10, fecha_creacion: '2024-01-01', estado: 'pendiente' },
      { id: 2, planta_id: 2, centro_id: 2, producto: 'Test2', cantidad: 20, fecha_creacion: '2024-01-02', estado: 'completada' },
    ];
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockOrdenes),
    });

    const { fetchOrdenes } = await import('../src/api/ordenApi');
    const result = await fetchOrdenes();

    expect(result).toEqual(mockOrdenes);
    expect(mockFetch).toHaveBeenCalledWith(expect.stringContaining('/ordenes'));
  });

  it('fetchOrdenes should throw error on failure', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
    });

    const { fetchOrdenes } = await import('../src/api/ordenApi');
    await expect(fetchOrdenes()).rejects.toThrow('Failed to fetch ordenes');
  });

  it('createOrden should return new orden on success', async () => {
    const ordenData = { planta_id: 1, centro_id: 1, producto: 'New', cantidad: 5, estado: 'pendiente' };
    const mockResponse = { id: 3, ...ordenData, fecha_creacion: '2024-01-03' };
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    const { createOrden } = await import('../src/api/ordenApi');
    const result = await createOrden(ordenData);

    expect(result).toEqual(mockResponse);
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('/ordenes'),
      expect.objectContaining({ method: 'POST' })
    );
  });

  it('createOrden should throw error on failure', async () => {
    const ordenData = { planta_id: 1, centro_id: 1, producto: 'New', cantidad: 5, estado: 'pendiente' };
    mockFetch.mockResolvedValueOnce({
      ok: false,
    });

    const { createOrden } = await import('../src/api/ordenApi');
    await expect(createOrden(ordenData)).rejects.toThrow('Failed to create orden');
  });
});