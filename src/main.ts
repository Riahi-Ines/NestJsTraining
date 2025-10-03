import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, //Removes any properties that are not defined in your DTO.
      transform: true, //Converts incoming payloads into actual DTO class instances.
      forbidNonWhitelisted: true, //Throws error if extra properties are present.
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
