import { Planta } from '../types/Planta';

interface PlantaSelectProps {
  plantas: Planta[];
  value: number | null;
  onChange: (id: number) => void;
}

export function PlantaSelect({ plantas, value, onChange }: PlantaSelectProps) {
  return (
    <select
      className="planta-select"
      value={value ?? ''}
      onChange={(e) => onChange(Number(e.target.value))}
    >
      <option value="">Todas las Plantas</option>
      {plantas.map((planta) => (
        <option key={planta.id} value={planta.id}>
          {planta.nombre}
        </option>
      ))}
    </select>
  );
}