import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { ConsoleLogger, ValidationPipe } from '@nestjs/common';
import { EnvVarDefs } from './common/config/env-vars-list';

async function bootstrap() {
  const isJsonLoggingEnabled: boolean =
    process.env[EnvVarDefs.JSON_LOGGING.name] === 'true';

  const app = await NestFactory.create(AppModule, {
    logger: isJsonLoggingEnabled
      ? new ConsoleLogger({ json: true })
      : undefined,
  });

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  const config = new DocumentBuilder()
    .setTitle('Test API')
    .setDescription('The cats API description')
    .setVersion('1.0')
    .addTag('cats')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api', app, documentFactory);

  await app.listen(process.env.APP_PORT ?? 42069);
}

void bootstrap();
