import { NestFactory } from '@nestjs/core';
import { ClientGatewayModule } from './client-gateway.module';
import { RpcExceptionFilter } from './common/filters/rpc-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(ClientGatewayModule);

  app.enableCors({ origin: '*', methods: 'GET,HEAD,PUT,PATCH,POST,DELETE' });
  app.setGlobalPrefix('api/v1');
  app.useGlobalFilters(new RpcExceptionFilter());

  await app.listen(process.env.GATEWAY_PORT ?? 3001);
}
bootstrap();
