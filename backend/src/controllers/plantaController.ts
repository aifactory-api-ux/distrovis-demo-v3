import { Request, Response, NextFunction } from 'express';
import { query } from '../db';
import { Planta } from '../models/Planta';

export async function getPlantas(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const plantas = await query<Planta>('SELECT id, nombre, ubicacion FROM plantas ORDER BY id');
    res.json(plantas);
  } catch (error) {
    next(error);
  }
}