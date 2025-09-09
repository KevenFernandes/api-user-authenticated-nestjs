import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, //Remove propridades não decoradas
      forbidNonWhitelisted: true, //Lança erro se tiver propriedades não permitidas
    }),
  );

  await app.listen(process.env.APP_PORT ?? 3001);
}
void bootstrap();
