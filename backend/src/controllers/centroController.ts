import { Request, Response, NextFunction } from 'express';
import { query } from '../db';
import { CentroDistribucion } from '../models/CentroDistribucion';

export async function getCentros(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const centros = await query<CentroDistribucion>('SELECT id, nombre, ubicacion FROM centros_distribucion ORDER BY id');
    res.json(centros);
  } catch (error) {
    next(error);
  }
}