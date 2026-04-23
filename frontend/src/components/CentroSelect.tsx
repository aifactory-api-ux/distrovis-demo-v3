import { CentroDistribucion } from '../types/CentroDistribucion';

interface CentroSelectProps {
  centros: CentroDistribucion[];
  value: number | null;
  onChange: (id: number) => void;
}

export function CentroSelect({ centros, value, onChange }: CentroSelectProps) {
  return (
    <select
      className="centro-select"
      value={value ?? ''}
      onChange={(e) => onChange(Number(e.target.value))}
    >
      <option value="">Todos los Centros</option>
      {centros.map((centro) => (
        <option key={centro.id} value={centro.id}>
          {centro.nombre}
        </option>
      ))}
    </select>
  );
}