import { Injectable, Logger } from '@nestjs/common';
import { Kafka } from 'kafkajs';
import { RoomRemovalEvent } from '@app/common/dto/room-removal-event.schema';

@Injectable()
export class RoomRemovalEventProducer {
  private readonly logger = new Logger(RoomRemovalEventProducer.name);
  private readonly kafka = new Kafka({ brokers: ['kafka:9092'] });
  private readonly producer = this.kafka.producer();

  async sendRoomRemovalEvent(event: RoomRemovalEvent) {
    await this.producer.connect();
    await this.producer.send({
      topic: 'room-events',
      messages: [
        { key: event.roomId.toString(), value: JSON.stringify(event) },
      ],
    });
    this.logger.log(`RoomRemovalEvent sent: ${JSON.stringify(event)}`);
    await this.producer.disconnect();
  }
}
