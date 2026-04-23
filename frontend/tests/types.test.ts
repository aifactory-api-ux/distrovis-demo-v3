import { describe, it, expect } from 'vitest';
import { Orden } from '../src/types/Orden';
import { CentroDistribucion } from '../src/types/CentroDistribucion';
import { KPI } from '../src/types/KPI';
import { Planta } from '../src/types/Planta';
import { OrdenCreate } from '../src/types/OrdenCreate';

describe('Orden type', () => {
  it('should have correct shape', () => {
    const orden: Orden = {
      id: 1,
      planta_id: 10,
      centro_id: 20,
      producto: 'Test Product',
      cantidad: 100,
      fecha_creacion: '2024-01-15',
      estado: 'pendiente',
    };
    expect(orden.id).toBe(1);
    expect(orden.planta_id).toBe(10);
    expect(orden.centro_id).toBe(20);
    expect(orden.producto).toBe('Test Product');
    expect(orden.cantidad).toBe(100);
    expect(orden.fecha_creacion).toBe('2024-01-15');
    expect(orden.estado).toBe('pendiente');
  });
});

describe('CentroDistribucion type', () => {
  it('should have correct shape', () => {
    const centro: CentroDistribucion = {
      id: 1,
      nombre: 'Centro Norte',
      ubicacion: 'CDMX',
    };
    expect(centro.id).toBe(1);
    expect(centro.nombre).toBe('Centro Norte');
    expect(centro.ubicacion).toBe('CDMX');
  });
});

describe('KPI type', () => {
  it('should have correct shape', () => {
    const kpi: KPI = {
      total_ordenes: 150,
      ordenes_pendientes: 25,
      ordenes_completadas: 120,
      productos_despachados: 500,
    };
    expect(kpi.total_ordenes).toBe(150);
    expect(kpi.ordenes_pendientes).toBe(25);
    expect(kpi.ordenes_completadas).toBe(120);
    expect(kpi.productos_despachados).toBe(500);
  });
});

describe('Planta type', () => {
  it('should have correct shape', () => {
    const planta: Planta = {
      id: 5,
      nombre: 'Planta Monterrey',
      ubicacion: 'Monterrey',
    };
    expect(planta.id).toBe(5);
    expect(planta.nombre).toBe('Planta Monterrey');
    expect(planta.ubicacion).toBe('Monterrey');
  });
});

describe('OrdenCreate type', () => {
  it('should have correct shape', () => {
    const ordenCreate: OrdenCreate = {
      planta_id: 10,
      centro_id: 20,
      producto: 'Test Product',
      cantidad: 50,
      estado: 'pendiente',
    };
    expect(ordenCreate.planta_id).toBe(10);
    expect(ordenCreate.centro_id).toBe(20);
    expect(ordenCreate.producto).toBe('Test Product');
    expect(ordenCreate.cantidad).toBe(50);
    expect(ordenCreate.estado).toBe('pendiente');
  });
});