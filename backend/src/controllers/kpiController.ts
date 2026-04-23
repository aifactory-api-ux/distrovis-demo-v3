import { Request, Response, NextFunction } from 'express';
import { query, queryOne } from '../db';
import { getCache, setCache } from '../db/redis';
import { KPI } from '../models/KPI';

export async function getKpis(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const cached = await getCache<KPI>('kpis');
    if (cached) {
      res.json(cached);
      return;
    }

    const totalResult = await queryOne<{ count: string }>('SELECT COUNT(*) as count FROM ordenes');
    const totalOrdenes = parseInt(totalResult?.count || '0', 10);

    const pendientesResult = await queryOne<{ count: string }>("SELECT COUNT(*) as count FROM ordenes WHERE estado = 'pendiente'");
    const ordenesPendientes = parseInt(pendientesResult?.count || '0', 10);

    const completadasResult = await queryOne<{ count: string }>("SELECT COUNT(*) as count FROM ordenes WHERE estado = 'completada'");
    const ordenesCompletadas = parseInt(completadasResult?.count || '0', 10);

    const despachadosResult = await queryOne<{ sum: string }>('SELECT COALESCE(SUM(cantidad), 0) as sum FROM ordenes WHERE estado = \'completada\'');
    const productosDespachados = parseInt(despachadosResult?.sum || '0', 10);

    const kpis: KPI = {
      total_ordenes: totalOrdenes,
      ordenes_pendientes: ordenesPendientes,
      ordenes_completadas: ordenesCompletadas,
      productos_despachados: productosDespachados,
    };

    await setCache('kpis', kpis, 60);

    res.json(kpis);
  } catch (error) {
    next(error);
  }
}