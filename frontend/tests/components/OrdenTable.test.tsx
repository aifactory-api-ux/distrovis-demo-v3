import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { OrdenTable } from '../../src/components/OrdenTable';
import { Orden } from '../../src/types/Orden';

describe('OrdenTable component', () => {
  it('should show loading skeleton when loading is true', () => {
    render(<OrdenTable ordenes={[]} loading={true} />);

    const skeletonCells = document.querySelectorAll('.skeleton-cell');
    expect(skeletonCells.length).toBe(21);
  });

  it('should show empty message when ordenes is empty and not loading', () => {
    render(<OrdenTable ordenes={[]} loading={false} />);

    expect(screen.getByText('No hay órdenes disponibles')).toBeInTheDocument();
  });

  it('should render ordenes table when ordenes exist', () => {
    const mockOrdenes: Orden[] = [
      {
        id: 1,
        planta_id: 10,
        centro_id: 20,
        producto: 'Test Product',
        cantidad: 100,
        fecha_creacion: '2024-01-15',
        estado: 'pendiente',
      },
    ];

    render(<OrdenTable ordenes={mockOrdenes} loading={false} />);

    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('100')).toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
    expect(screen.getByText('20')).toBeInTheDocument();
    expect(screen.getByText('pendiente')).toBeInTheDocument();
  });

  it('should render multiple ordenes', () => {
    const mockOrdenes: Orden[] = [
      { id: 1, planta_id: 10, centro_id: 20, producto: 'Product 1', cantidad: 100, fecha_creacion: '2024-01-15', estado: 'pendiente' },
      { id: 2, planta_id: 11, centro_id: 21, producto: 'Product 2', cantidad: 200, fecha_creacion: '2024-01-16', estado: 'completada' },
    ];

    render(<OrdenTable ordenes={mockOrdenes} loading={false} />);

    expect(screen.getByText('Product 1')).toBeInTheDocument();
    expect(screen.getByText('Product 2')).toBeInTheDocument();
  });

  it('should apply correct CSS classes for estado badges', () => {
    const mockOrdenes: Orden[] = [
      { id: 1, planta_id: 10, centro_id: 20, producto: 'Product', cantidad: 100, fecha_creacion: '2024-01-15', estado: 'pendiente' },
    ];

    render(<OrdenTable ordenes={mockOrdenes} loading={false} />);

    const badge = document.querySelector('.estado-badge.pendiente');
    expect(badge).toBeInTheDocument();
  });
});