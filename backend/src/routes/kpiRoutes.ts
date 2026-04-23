import { Router } from 'express';
import { getKpis } from '../controllers/kpiController';

const kpiRouter = Router();

kpiRouter.get('/', getKpis);

export default kpiRouter;