import { Router } from 'express';
import { getPlantas } from '../controllers/plantaController';

const plantaRouter = Router();

plantaRouter.get('/', getPlantas);

export default plantaRouter;