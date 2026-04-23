import { z } from 'zod';
import { Request, Response, NextFunction } from 'express';
import { createError } from '../middlewares/errorHandler';

export const ordenCreateSchema = z.object({
  planta_id: z.number().int().positive(),
  centro_id: z.number().int().positive(),
  producto: z.string().min(1).max(255),
  cantidad: z.number().int().positive(),
  estado: z.string().min(1).max(50),
});

export type OrdenCreateSchema = z.infer<typeof ordenCreateSchema>;

export function validateOrdenCreate(req: Request, _res: Response, next: NextFunction): void {
  const result = ordenCreateSchema.safeParse(req.body);
  if (!result.success) {
    const error = createError(result.error.errors[0]?.message || 'Validation failed', 400);
    next(error);
    return;
  }
  next();
}