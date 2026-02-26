import http from 'http';
import dotenv from 'dotenv';
import { createApp } from './app';
import { connectToDatabase } from './config/db';
import { registerSocketServer } from './sockets';

dotenv.config();

async function bootstrap() {
  await connectToDatabase();

  const app = createApp();
  const httpServer = http.createServer(app);
  registerSocketServer(httpServer);

  const port = Number(process.env.PORT ?? 5000);

  httpServer.listen(port, () => {
    console.log(`Synq backend listening on http://localhost:${port}`);
  });
}

bootstrap().catch((error) => {
  console.error('Failed to start server', error);
  process.exit(1);
});
