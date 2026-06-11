import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import dotenv from 'dotenv';
import { initRedis } from './lib/redis';
import { prisma } from './lib/prisma';
import routes from './routes';
import { errorHandler } from './middleware/error.middleware';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: true }));
app.use(helmet());
app.use(compression());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

app.get('/health', (_, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));
app.use('/api/v1', routes);
app.use(errorHandler);

async function startServer() {
  try {
    if (process.env.DATABASE_URL) {
      try {
        await prisma.$connect();
      } catch (e) {
        console.warn('Database connection failed, running in dev mode');
      }
    }
    if (process.env.REDIS_URL) {
      try {
        await initRedis();
      } catch (e) {
        console.warn('Redis connection failed, continuing without cache');
      }
    }
    
    const server = app.listen(PORT, () => {
      console.log(`[Backend] Servidor rodando na porta ${PORT}`);
    });
    
    process.on('SIGTERM', () => {
      console.log('SIGTERM received, shutting down');
      server.close(() => {
        prisma.$disconnect();
      });
    });
  } catch (error) {
    console.error('Erro ao iniciar servidor:', error);
    process.exit(1);
  }
}

startServer();