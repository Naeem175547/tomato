import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import amqp from 'amqplib';
import { OrderService } from '../order/order.service.js';

const PAYMENT_QUEUE = 'payment_events';

interface PaymentEvent {
  type: string;
  data: { orderId: number; paymentId: string; provider: string };
}

@Injectable()
export class PaymentConsumer implements OnModuleInit {
  private readonly logger = new Logger(PaymentConsumer.name);

  constructor(
    private readonly config: ConfigService,
    private readonly orderService: OrderService,
  ) {}

  async onModuleInit() {
    const connection = await amqp.connect(
      this.config.getOrThrow<string>('RABBITMQ_URL'),
    );
    const channel = await connection.createChannel();
    await channel.assertQueue(PAYMENT_QUEUE, { durable: true });
    await channel.consume(PAYMENT_QUEUE, async (msg) => {
      if (!msg) {
        return;
      }

      try {
        const event = JSON.parse(msg.content.toString()) as PaymentEvent;

        if (event.type === 'PAYMENT_SUCCESS') {
          await this.orderService.markOrderPaid(event.data.orderId);
          this.logger.log(`Order ${event.data.orderId} paid`);
        }

        channel.ack(msg);
      } catch (err) {
        this.logger.error('Payment event failed', err);
        channel.nack(msg, false, false);
      }
    });

    this.logger.log(`Listening on queue ${PAYMENT_QUEUE}`);
  }
}
