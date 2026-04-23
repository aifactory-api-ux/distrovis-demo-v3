import express from 'express';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import { corsMiddleware } from './middlewares/cors';
import { errorHandler } from './middlewares/errorHandler';
import kpiRouter from './routes/kpiRoutes';
import ordenRouter from './routes/ordenRoutes';
import plantaRouter from './routes/plantaRoutes';
import centroRouter from './routes/centroRoutes';

dotenv.config();

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(corsMiddleware);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/kpis', kpiRouter);
app.use('/api/ordenes', ordenRouter);
app.use('/api/plantas', plantaRouter);
app.use('/api/centros', centroRouter);

app.use(errorHandler);

export default app;