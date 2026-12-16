import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();

  const config = app.get(ConfigService);
  const port = config.get<string>('PORT') ?? 5001;

  await app.listen(port);
  console.log(`Restaurant service is running on port ${port}`);
}
await bootstrap();
