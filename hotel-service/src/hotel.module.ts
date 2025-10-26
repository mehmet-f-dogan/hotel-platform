import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HotelService } from './hotel.service';
import { HotelController } from './hotel.controller';
import { Hotel } from './entities/hotel.entity';
import { Room } from './entities/room.entity';
import { RoomRemovalEventProducer } from './events/room-removal.producer';
import { RequestContextMiddleware } from '@app/common/context/request-context.middleware';
import { HealthModule } from '@app/common/health/health.module';

@Module({
  imports: [TypeOrmModule.forFeature([Hotel, Room]), HealthModule],
  controllers: [HotelController],
  providers: [HotelService, RoomRemovalEventProducer],
})
export class HotelModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestContextMiddleware).forRoutes('*'); // tüm route'larda aktif
  }
}
