import { Orden } from '../types/Orden';

interface OrdenTableProps {
  ordenes: Orden[];
  loading: boolean;
}

export function OrdenTable({ ordenes, loading }: OrdenTableProps) {
  if (loading) {
    return (
      <div className="orden-table-container">
        <table className="orden-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Producto</th>
              <th>Cantidad</th>
              <th>Planta</th>
              <th>Centro</th>
              <th>Estado</th>
              <th>Fecha</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3].map((i) => (
              <tr key={i}>
                <td><div className="skeleton-cell"></div></td>
                <td><div className="skeleton-cell"></div></td>
                <td><div className="skeleton-cell"></div></td>
                <td><div className="skeleton-cell"></div></td>
                <td><div className="skeleton-cell"></div></td>
                <td><div className="skeleton-cell"></div></td>
                <td><div className="skeleton-cell"></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (ordenes.length === 0) {
    return <div className="orden-table-container">No hay órdenes disponibles</div>;
  }

  return (
    <div className="orden-table-container">
      <table className="orden-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Planta ID</th>
            <th>Centro ID</th>
            <th>Estado</th>
            <th>Fecha</th>
          </tr>
        </thead>
        <tbody>
          {ordenes.map((orden) => (
            <tr key={orden.id}>
              <td>{orden.id}</td>
              <td>{orden.producto}</td>
              <td>{orden.cantidad}</td>
              <td>{orden.planta_id}</td>
              <td>{orden.centro_id}</td>
              <td>
                <span className={`estado-badge ${orden.estado}`}>
                  {orden.estado}
                </span>
              </td>
              <td>{new Date(orden.fecha_creacion).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}