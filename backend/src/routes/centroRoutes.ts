import { Router } from 'express';
import { getCentros } from '../controllers/centroController';

const centroRouter = Router();

centroRouter.get('/', getCentros);

export default centroRouter;