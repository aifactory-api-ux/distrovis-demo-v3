import { KPI } from '../types/KPI';

interface KpiCardsProps {
  kpis: KPI | null;
  loading: boolean;
}

export function KpiCards({ kpis, loading }: KpiCardsProps) {
  if (loading) {
    return (
      <div className="kpi-cards">
        <div className="kpi-card skeleton">
          <div className="skeleton-text"></div>
          <div className="skeleton-value"></div>
        </div>
        <div className="kpi-card skeleton">
          <div className="skeleton-text"></div>
          <div className="skeleton-value"></div>
        </div>
        <div className="kpi-card skeleton">
          <div className="skeleton-text"></div>
          <div className="skeleton-value"></div>
        </div>
        <div className="kpi-card skeleton">
          <div className="skeleton-text"></div>
          <div className="skeleton-value"></div>
        </div>
      </div>
    );
  }

  if (!kpis) {
    return <div className="kpi-cards">No data available</div>;
  }

  return (
    <div className="kpi-cards">
      <div className="kpi-card">
        <span className="kpi-label">Total Órdenes</span>
        <span className="kpi-value">{kpis.total_ordenes}</span>
      </div>
      <div className="kpi-card">
        <span className="kpi-label">Pendientes</span>
        <span className="kpi-value pending">{kpis.ordenes_pendientes}</span>
      </div>
      <div className="kpi-card">
        <span className="kpi-label">Completadas</span>
        <span className="kpi-value completed">{kpis.ordenes_completadas}</span>
      </div>
      <div className="kpi-card">
        <span className="kpi-label">Productos Despachados</span>
        <span className="kpi-value">{kpis.productos_despachados}</span>
      </div>
    </div>
  );
}