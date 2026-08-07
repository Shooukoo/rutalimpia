import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';
import helmet from 'helmet';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1. Seguridad HTTP (Helmet)
  app.use(helmet());

  // 2. Seguridad de Orígenes (CORS)
  app.enableCors({
    origin: process.env.CORS_ORIGIN || '*', // Permite configurarlo por entorno
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  // 3. Filtro Anti-Basura (Validation Pipe Global)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,            // Remueve campos no definidos en los DTOs
      forbidNonWhitelisted: true, // Lanza Error 400 si intentan inyectar datos no autorizados
      transform: true,            // Transforma automáticamente strings a números/fechas
    }),
  );

  // 4. Microservicios (Redis en lugar de NATS para simplificar nube)
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.REDIS,
    options: {
      url: process.env.REDIS_URL ?? 'redis://localhost:6379',
    },
  });

  await app.startAllMicroservices();
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
