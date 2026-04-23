import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { OrdenForm } from '../../src/components/OrdenForm';
import { Planta } from '../../src/types/Planta';
import { CentroDistribucion } from '../../src/types/CentroDistribucion';

describe('OrdenForm component', () => {
  const mockPlantas: Planta[] = [
    { id: 1, nombre: 'Planta Norte', ubicacion: 'Monterrey' },
    { id: 2, nombre: 'Planta Sur', ubicacion: 'Guadalajara' },
  ];

  const mockCentros: CentroDistribucion[] = [
    { id: 1, nombre: 'Centro Norte', ubicacion: 'CDMX' },
    { id: 2, nombre: 'Centro Sur', ubicacion: 'Guadalajara' },
  ];

  it('should render form with all fields', () => {
    render(<OrdenForm onSubmit={vi.fn()} loading={false} plantas={mockPlantas} centros={mockCentros} />);

    expect(screen.getByText('Nueva Orden')).toBeInTheDocument();
    expect(screen.getByText('Planta')).toBeInTheDocument();
    expect(screen.getByText('Centro de Distribución')).toBeInTheDocument();
    expect(screen.getByText('Producto')).toBeInTheDocument();
    expect(screen.getByText('Cantidad')).toBeInTheDocument();
    expect(screen.getByText('Estado')).toBeInTheDocument();
  });

  it('should show loading state on button', () => {
    render(<OrdenForm onSubmit={vi.fn()} loading={true} plantas={mockPlantas} centros={mockCentros} />);

    expect(screen.getByText('Creando...')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Creando...' })).toBeDisabled();
  });

  it('should call onSubmit with correct data', () => {
    const mockOnSubmit = vi.fn();
    render(<OrdenForm onSubmit={mockOnSubmit} loading={false} plantas={mockPlantas} centros={mockCentros} />);

    const plantaSelect = screen.getByRole('combobox', { name: /planta/i });
    const centroSelect = screen.getByRole('combobox', { name: /centro/i });
    const productoInput = screen.getByPlaceholderText('Nombre del producto');
    const cantidadInput = screen.getByPlaceholderText('Cantidad');

    fireEvent.change(plantaSelect, { target: { value: '1' } });
    fireEvent.change(centroSelect, { target: { value: '1' } });
    fireEvent.change(productoInput, { target: { value: 'Test Product' } });
    fireEvent.change(cantidadInput, { target: { value: '100' } });

    fireEvent.submit(screen.getByRole('button', { name: 'Crear Orden' }));

    expect(mockOnSubmit).toHaveBeenCalledWith({
      planta_id: 1,
      centro_id: 1,
      producto: 'Test Product',
      cantidad: 100,
      estado: 'pendiente',
    });
  });

  it('should reset form after submission', () => {
    const mockOnSubmit = vi.fn();
    render(<OrdenForm onSubmit={mockOnSubmit} loading={false} plantas={mockPlantas} centros={mockCentros} />);

    const plantaSelect = screen.getByRole('combobox', { name: /planta/i });
    const centroSelect = screen.getByRole('combobox', { name: /centro/i });
    const productoInput = screen.getByPlaceholderText('Nombre del producto');
    const cantidadInput = screen.getByPlaceholderText('Cantidad');

    fireEvent.change(plantaSelect, { target: { value: '1' } });
    fireEvent.change(centroSelect, { target: { value: '1' } });
    fireEvent.change(productoInput, { target: { value: 'Test Product' } });
    fireEvent.change(cantidadInput, { target: { value: '100' } });

    fireEvent.submit(screen.getByRole('button', { name: 'Crear Orden' }));

    expect(productoInput).toHaveValue('');
    expect(cantidadInput).toHaveValue('');
  });

  it('should populate planta dropdown correctly', () => {
    render(<OrdenForm onSubmit={vi.fn()} loading={false} plantas={mockPlantas} centros={mockCentros} />);

    expect(screen.getByText('Planta Norte')).toBeInTheDocument();
    expect(screen.getByText('Planta Sur')).toBeInTheDocument();
  });

  it('should populate centro dropdown correctly', () => {
    render(<OrdenForm onSubmit={vi.fn()} loading={false} plantas={mockPlantas} centros={mockCentros} />);

    expect(screen.getByText('Centro Norte')).toBeInTheDocument();
    expect(screen.getByText('Centro Sur')).toBeInTheDocument();
  });
});