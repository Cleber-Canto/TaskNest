/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable prettier/prettier */
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, Logger } from '@nestjs/common';
import helmet from 'helmet';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');

  app.use(helmet());
  app.enableCors();
  app.setGlobalPrefix('api/v1');
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  const url = await app.getUrl();
  logger.log(`🚀 Servidor rodando em: ${url}`);
  logger.log(`📘 Documentação Swagger (se habilitada): ${url}/docs`);
  logger.log(`📦 Rotas carregadas: /api/v1/tasks, /api/v1/health`);
}
// eslint-disable-next-line @typescript-eslint/no-floating-promises
bootstrap();
