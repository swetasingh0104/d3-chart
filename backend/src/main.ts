import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  const options = new DocumentBuilder()
    .setTitle('Test')
    .setDescription('Test APIs')
    .setVersion('1.0.0')
    .addBearerAuth()
    .setContact('Help', '', 'help@engage.com')
    .setTitle('Test API')
    .build();
  const document = SwaggerModule.createDocument(app, options);
  SwaggerModule.setup('/api/docs', app, document, {
    swaggerOptions: {
      tagsSorter: 'alpha',
      operationsSorter: 'alpha',
      filter: true,
    },
  });
  await app.listen(process.env.PORT ?? 4000);
}
bootstrap();
