import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import amqp, { Channel } from 'amqplib';

const ORDER_READY_QUEUE = 'order_ready';

interface OrderReady {
  orderId: number;
  restaurantId: number;
  latitude: number;
  longitude: number;
}

@Injectable()
export class OrderProducer implements OnModuleInit {
  private readonly logger = new Logger(OrderProducer.name);
  private channel: Channel;

  constructor(private readonly config: ConfigService) {}

  async onModuleInit() {
    const connection = await amqp.connect(
      this.config.getOrThrow<string>('RABBITMQ_URL'),
    );
    this.channel = await connection.createChannel();
    await this.channel.assertQueue(ORDER_READY_QUEUE, { durable: true });
    this.logger.log(`Ready to publish on queue ${ORDER_READY_QUEUE}`);
  }

  publishOrderReady(data: OrderReady) {
    this.channel.sendToQueue(
      ORDER_READY_QUEUE,
      Buffer.from(JSON.stringify({ type: 'ORDER_READY_FOR_RIDER', data })),
      { persistent: true },
    );
  }
}
