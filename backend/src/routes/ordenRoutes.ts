import { Router } from 'express';
import { getOrdenes, createOrden } from '../controllers/ordenController';
import { validateOrdenCreate } from '../utils/validate';

const ordenRouter = Router();

ordenRouter.get('/', getOrdenes);
ordenRouter.post('/', validateOrdenCreate, createOrden);

export default ordenRouter;