import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ConsulModule } from '@app/common/consul/consule.module';
import { HealthModule } from '@app/common/health/health.module';
import { ReservationEventListener } from './reservation-event.listener';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ConsulModule,
    HealthModule,
  ],
  providers: [ReservationEventListener],
})
export class AppModule {}
