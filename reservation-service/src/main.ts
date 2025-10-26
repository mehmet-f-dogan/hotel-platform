import { NestFactory } from '@nestjs/core';
import { ReservationModule } from './reservation.module';
import { RequestContextMiddleware } from '@app/common/context/request-context.middleware';

async function bootstrap() {
  const app = await NestFactory.create(ReservationModule);

  app.use(new RequestContextMiddleware().use);

  const port = process.env.PORT || 3000;
  app.enableCors();
  await app.listen(port);
  console.log(`Reservation service listening on port ${port}`);
}

bootstrap();
