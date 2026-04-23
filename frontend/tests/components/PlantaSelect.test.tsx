import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PlantaSelect } from '../../src/components/PlantaSelect';
import { Planta } from '../../src/types/Planta';

describe('PlantaSelect component', () => {
  const mockPlantas: Planta[] = [
    { id: 1, nombre: 'Planta Norte', ubicacion: 'Monterrey' },
    { id: 2, nombre: 'Planta Sur', ubicacion: 'Guadalajara' },
  ];

  it('should render select with all plantas', () => {
    render(<PlantaSelect plantas={mockPlantas} value={null} onChange={vi.fn()} />);

    expect(screen.getByText('Todas las Plantas')).toBeInTheDocument();
    expect(screen.getByText('Planta Norte')).toBeInTheDocument();
    expect(screen.getByText('Planta Sur')).toBeInTheDocument();
  });

  it('should call onChange when selection changes', () => {
    const mockOnChange = vi.fn();
    render(<PlantaSelect plantas={mockPlantas} value={null} onChange={mockOnChange} />);

    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: '1' } });

    expect(mockOnChange).toHaveBeenCalledWith(1);
  });

  it('should show selected value correctly', () => {
    render(<PlantaSelect plantas={mockPlantas} value={2} onChange={vi.fn()} />);

    const select = screen.getByRole('combobox') as HTMLSelectElement;
    expect(select.value).toBe('2');
  });

  it('should render empty when no plantas', () => {
    render(<PlantaSelect plantas={[]} value={null} onChange={vi.fn()} />);

    expect(screen.getByText('Todas las Plantas')).toBeInTheDocument();
    expect(document.querySelectorAll('option').length).toBe(1);
  });
});