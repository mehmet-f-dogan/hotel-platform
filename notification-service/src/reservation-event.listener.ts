import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { Kafka, EachMessagePayload } from 'kafkajs';
import { ReservationEvent } from '@app/common/dto/reservation-event.schema';

@Injectable()
export class ReservationEventListener implements OnModuleInit {
  private readonly logger = new Logger(ReservationEventListener.name);
  private kafka?: Kafka;

  onModuleInit() {
    this.kafka = new Kafka({
      brokers: [process.env.KAFKA_BROKER || 'localhost:9092'],
    });

    const consumer = this.kafka.consumer({ groupId: 'notification-group' });

    (async () => {
      await consumer.connect();
      await consumer.subscribe({
        topic: 'reservation-events',
        fromBeginning: true,
      });

      await consumer.run({
        eachMessage: async ({
          topic,
          partition,
          message,
        }: EachMessagePayload) => {
          const reservationId = message.key?.toString() || 'unknown';
          const value = message.value?.toString();
          const event: ReservationEvent | null = value
            ? JSON.parse(value)
            : null;

          if (!event) {
            this.logger.log(
              `Reservation with ID: ${reservationId} got deleted.`,
            );
          } else {
            this.logger.log(
              `Reservation ID: ${reservationId} | ${JSON.stringify(event)}`,
            );
          }
        },
      });
    })();
  }
}
