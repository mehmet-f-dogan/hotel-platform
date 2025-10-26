// kafka.service.ts
import { Injectable } from '@nestjs/common';
import { Producer, Kafka } from 'kafkajs';

@Injectable()
export class KafkaService {
  private readonly producer: Producer;

  constructor() {
    const kafka = new Kafka({ brokers: ['kafka:9092'] });
    this.producer = kafka.producer();
    this.producer.connect();
  }

  async send(topic: string, key: string, value: any) {
    await this.producer.send({
      topic,
      messages: [{ key, value: value ? JSON.stringify(value) : null }],
    });
  }
}
