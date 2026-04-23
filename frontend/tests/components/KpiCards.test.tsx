import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { KpiCards } from '../../src/components/KpiCards';
import { KPI } from '../../src/types/KPI';

describe('KpiCards component', () => {
  it('should show skeleton loading state', () => {
    render(<KpiCards kpis={null} loading={true} />);

    const skeletonCards = document.querySelectorAll('.kpi-card.skeleton');
    expect(skeletonCards.length).toBe(4);
  });

  it('should show no data message when kpis is null and not loading', () => {
    render(<KpiCards kpis={null} loading={false} />);

    expect(screen.getByText('No data available')).toBeInTheDocument();
  });

  it('should render KPI values correctly', () => {
    const mockKpis: KPI = {
      total_ordenes: 150,
      ordenes_pendientes: 25,
      ordenes_completadas: 120,
      productos_despachados: 500,
    };

    render(<KpiCards kpis={mockKpis} loading={false} />);

    expect(screen.getByText('150')).toBeInTheDocument();
    expect(screen.getByText('25')).toBeInTheDocument();
    expect(screen.getByText('120')).toBeInTheDocument();
    expect(screen.getByText('500')).toBeInTheDocument();
  });

  it('should display correct labels', () => {
    const mockKpis: KPI = {
      total_ordenes: 100,
      ordenes_pendientes: 20,
      ordenes_completadas: 80,
      productos_despachados: 500,
    };

    render(<KpiCards kpis={mockKpis} loading={false} />);

    expect(screen.getByText('Total Órdenes')).toBeInTheDocument();
    expect(screen.getByText('Pendientes')).toBeInTheDocument();
    expect(screen.getByText('Completadas')).toBeInTheDocument();
    expect(screen.getByText('Productos Despachados')).toBeInTheDocument();
  });
});