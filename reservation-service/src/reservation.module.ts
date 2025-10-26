import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Reservation } from './reservation.entity';
import { ReservationRepository } from './reservation.repository';
import { ReservationService } from './reservation.service';
import { ReservationController } from './reservation.controller';
import { LockService } from './lock.service';
import { ReservationEventProducer } from './reservation-event.producer';
import { ConsulModule } from '@app/common/consul/consule.module';
import { HealthModule } from '@app/common/health/health.module';
@Module({
  imports: [
    TypeOrmModule.forFeature([Reservation]),
    ConsulModule,
    HealthModule,
  ],
  providers: [
    ReservationRepository,
    ReservationService,
    LockService,
    ReservationEventProducer,
  ],
  controllers: [ReservationController],
})
export class ReservationModule {}
