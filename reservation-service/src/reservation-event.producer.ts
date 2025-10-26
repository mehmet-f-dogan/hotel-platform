// reservation-event.producer.ts
import { Injectable } from '@nestjs/common';
import { KafkaService } from './kafka.service';
import { ReservationEvent } from '@app/common/dto/reservation-event.schema';

@Injectable()
export class ReservationEventProducer {
  constructor(private readonly kafkaService: KafkaService) {}

  async sendReservationEvent(event: ReservationEvent) {
    await this.kafkaService.send(
      'reservation-events',
      event.reservationId.toString(),
      event,
    );
  }

  async sendReservationDeleteEvent(reservationId: number) {
    await this.kafkaService.send(
      'reservation-events',
      reservationId.toString(),
      null,
    );
  }
}
