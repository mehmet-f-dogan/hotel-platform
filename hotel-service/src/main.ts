import { NestFactory } from '@nestjs/core';
import { HotelModule } from './hotel.module';

async function bootstrap() {
  const app = await NestFactory.create(HotelModule);
  app.setGlobalPrefix('api');
  await app.listen(process.env.PORT || 3002);
}
bootstrap();
