import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CentroSelect } from '../../src/components/CentroSelect';
import { CentroDistribucion } from '../../src/types/CentroDistribucion';

describe('CentroSelect component', () => {
  const mockCentros: CentroDistribucion[] = [
    { id: 1, nombre: 'Centro Norte', ubicacion: 'CDMX' },
    { id: 2, nombre: 'Centro Sur', ubicacion: 'Guadalajara' },
  ];

  it('should render select with all centros', () => {
    render(<CentroSelect centros={mockCentros} value={null} onChange={vi.fn()} />);

    expect(screen.getByText('Todos los Centros')).toBeInTheDocument();
    expect(screen.getByText('Centro Norte')).toBeInTheDocument();
    expect(screen.getByText('Centro Sur')).toBeInTheDocument();
  });

  it('should call onChange when selection changes', () => {
    const mockOnChange = vi.fn();
    render(<CentroSelect centros={mockCentros} value={null} onChange={mockOnChange} />);

    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: '1' } });

    expect(mockOnChange).toHaveBeenCalledWith(1);
  });

  it('should show selected value correctly', () => {
    render(<CentroSelect centros={mockCentros} value={2} onChange={vi.fn()} />);

    const select = screen.getByRole('combobox') as HTMLSelectElement;
    expect(select.value).toBe('2');
  });

  it('should render empty when no centros', () => {
    render(<CentroSelect centros={[]} value={null} onChange={vi.fn()} />);

    expect(screen.getByText('Todos los Centros')).toBeInTheDocument();
    expect(document.querySelectorAll('option').length).toBe(1);
  });
});