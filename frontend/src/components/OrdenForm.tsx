import { useState } from 'react';
import { OrdenCreate } from '../types/OrdenCreate';
import { Planta } from '../types/Planta';
import { CentroDistribucion } from '../types/CentroDistribucion';

interface OrdenFormProps {
  onSubmit: (data: OrdenCreate) => void;
  loading: boolean;
  plantas: Planta[];
  centros: CentroDistribucion[];
}

export function OrdenForm({ onSubmit, loading, plantas, centros }: OrdenFormProps) {
  const [plantaId, setPlantaId] = useState<number | null>(null);
  const [centroId, setCentroId] = useState<number | null>(null);
  const [producto, setProducto] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [estado, setEstado] = useState('pendiente');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!plantaId || !centroId || !producto || !cantidad) return;

    onSubmit({
      planta_id: plantaId,
      centro_id: centroId,
      producto,
      cantidad: parseInt(cantidad, 10),
      estado,
    });

    setProducto('');
    setCantidad('');
    setEstado('pendiente');
    setPlantaId(null);
    setCentroId(null);
  };

  return (
    <form className="orden-form" onSubmit={handleSubmit}>
      <h3>Nueva Orden</h3>
      <div className="form-group">
        <label>Planta</label>
        <select
          value={plantaId ?? ''}
          onChange={(e) => setPlantaId(Number(e.target.value) || null)}
          required
        >
          <option value="">Seleccionar Planta</option>
          {plantas.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nombre}
            </option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label>Centro de Distribución</label>
        <select
          value={centroId ?? ''}
          onChange={(e) => setCentroId(Number(e.target.value) || null)}
          required
        >
          <option value="">Seleccionar Centro</option>
          {centros.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label>Producto</label>
        <input
          type="text"
          value={producto}
          onChange={(e) => setProducto(e.target.value)}
          placeholder="Nombre del producto"
          required
        />
      </div>
      <div className="form-group">
        <label>Cantidad</label>
        <input
          type="number"
          value={cantidad}
          onChange={(e) => setCantidad(e.target.value)}
          placeholder="Cantidad"
          min="1"
          required
        />
      </div>
      <div className="form-group">
        <label>Estado</label>
        <select value={estado} onChange={(e) => setEstado(e.target.value)}>
          <option value="pendiente">Pendiente</option>
          <option value="completada">Completada</option>
        </select>
      </div>
      <button type="submit" disabled={loading}>
        {loading ? 'Creando...' : 'Crear Orden'}
      </button>
    </form>
  );
}