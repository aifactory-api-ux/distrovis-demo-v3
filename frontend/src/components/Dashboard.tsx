import { useState } from 'react';
import { KpiCards } from './KpiCards';
import { OrdenTable } from './OrdenTable';
import { OrdenForm } from './OrdenForm';
import { PlantaSelect } from './PlantaSelect';
import { CentroSelect } from './CentroSelect';
import { useKpis } from '../hooks/useKpis';
import { useOrdenes } from '../hooks/useOrdenes';
import { usePlantas } from '../hooks/usePlantas';
import { useCentros } from '../hooks/useCentros';
import { OrdenCreate } from '../types/OrdenCreate';

export function Dashboard() {
  const { kpis, loading: kpisLoading } = useKpis();
  const { ordenes, loading: ordenesLoading, createOrden, refresh } = useOrdenes();
  const { plantas } = usePlantas();
  const { centros } = useCentros();

  const [plantaFilter, setPlantaFilter] = useState<number | null>(null);
  const [centroFilter, setCentroFilter] = useState<number | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const filteredOrdenes = ordenes.filter((orden) => {
    if (plantaFilter && orden.planta_id !== plantaFilter) return false;
    if (centroFilter && orden.centro_id !== centroFilter) return false;
    return true;
  });

  const handleCreateOrden = async (data: OrdenCreate) => {
    setIsCreating(true);
    try {
      await createOrden(data);
    } catch {
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Distrovis Dashboard</h1>
        <button className="refresh-btn" onClick={refresh}>
          Actualizar
        </button>
      </header>

      <section className="kpi-section">
        <h2>Resumen de KPIs</h2>
        <KpiCards kpis={kpis} loading={kpisLoading} />
      </section>

      <section className="ordenes-section">
        <div className="section-header">
          <h2>Órdenes</h2>
          <div className="filters">
            <PlantaSelect
              plantas={plantas}
              value={plantaFilter}
              onChange={setPlantaFilter}
            />
            <CentroSelect
              centros={centros}
              value={centroFilter}
              onChange={setCentroFilter}
            />
          </div>
        </div>
        <OrdenTable ordenes={filteredOrdenes} loading={ordenesLoading} />
      </section>

      <section className="form-section">
        <OrdenForm
          onSubmit={handleCreateOrden}
          loading={isCreating}
          plantas={plantas}
          centros={centros}
        />
      </section>
    </div>
  );
}