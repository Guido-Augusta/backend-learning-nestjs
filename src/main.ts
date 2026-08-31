import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Delete fields that are not in the DTO
      forbidNonWhitelisted: true, // Ban the request if there are fields that are not in the DTO
      transform: true, // Convert the request to the DTO type (eg: string '20' to number 20)
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
