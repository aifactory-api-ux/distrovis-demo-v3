import { Request, Response, NextFunction } from 'express';
import { query } from '../db';
import { Orden } from '../models/Orden';
import { OrdenCreate } from '../models/OrdenCreate';
import { deleteCache } from '../db/redis';
import { createError } from '../middlewares/errorHandler';

export async function getOrdenes(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const ordenes = await query<Orden>(
      'SELECT id, planta_id, centro_id, producto, cantidad, fecha_creacion, estado FROM ordenes ORDER BY fecha_creacion DESC'
    );
    res.json(ordenes);
  } catch (error) {
    next(error);
  }
}

export async function createOrden(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const data = req.body as OrdenCreate;

    const plantaExists = await query<{ id: number }>('SELECT id FROM plantas WHERE id = $1', [data.planta_id]);
    if (plantaExists.length === 0) {
      next(createError(`Planta with id ${data.planta_id} does not exist`, 400));
      return;
    }

    const centroExists = await query<{ id: number }>('SELECT id FROM centros_distribucion WHERE id = $1', [data.centro_id]);
    if (centroExists.length === 0) {
      next(createError(`Centro with id ${data.centro_id} does not exist`, 400));
      return;
    }

    const result = await query<Orden>(
      `INSERT INTO ordenes (planta_id, centro_id, producto, cantidad, estado)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, planta_id, centro_id, producto, cantidad, fecha_creacion, estado`,
      [data.planta_id, data.centro_id, data.producto, data.cantidad, data.estado]
    );

    await deleteCache('kpis');

    res.status(201).json(result[0]);
  } catch (error) {
    next(error);
  }
}