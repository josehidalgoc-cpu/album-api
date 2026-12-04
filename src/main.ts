import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
import { configurarApp } from './app.setup.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  configurarApp(app); // PASO 54: prefijo, helmet, CORS, pipes y filtros

  // PASO 52: Swagger en /docs
  const config = new DocumentBuilder()
    .setTitle('Álbum API')
    .setDescription('API REST del álbum de fotos')
    .setVersion('1.0')
    .addBearerAuth() // botón "Authorize" para pegar el JWT
    .build();
  SwaggerModule.setup('docs', app, () => SwaggerModule.createDocument(app, config));

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
