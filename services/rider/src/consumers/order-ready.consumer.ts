import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import amqp from 'amqplib';
import { RiderService } from '../rider/rider.service.js';

const ORDER_READY_QUEUE = 'order_ready';

interface OrderReadyEvent {
  type: string;
  data: {
    orderId: number;
    restaurantId: number;
    latitude: number;
    longitude: number;
  };
}

@Injectable()
export class OrderReadyConsumer implements OnModuleInit {
  private readonly logger = new Logger(OrderReadyConsumer.name);

  constructor(
    private readonly config: ConfigService,
    private readonly riderService: RiderService,
  ) {}

  async onModuleInit() {
    const connection = await amqp.connect(
      this.config.getOrThrow<string>('RABBITMQ_URL'),
    );
    const channel = await connection.createChannel();
    await channel.assertQueue(ORDER_READY_QUEUE, { durable: true });
    await channel.consume(ORDER_READY_QUEUE, async (msg) => {
      if (!msg) {
        return;
      }

      try {
        const event = JSON.parse(msg.content.toString()) as OrderReadyEvent;

        if (event.type === 'ORDER_READY_FOR_RIDER') {
          const { orderId, latitude, longitude } = event.data;
          const riders = await this.riderService.findNearbyRiders(
            latitude,
            longitude,
          );
          this.logger.log(
            `Order ${orderId} ready: ${riders.length} rider(s) nearby ${JSON.stringify(riders)}`,
          );

          for (const rider of riders) {
            await this.notifyRider(rider.userId, {
              orderId,
              restaurantId: event.data.restaurantId,
              distanceKm: rider.distanceKm,
            });
          }
        }

        channel.ack(msg);
      } catch (err) {
        this.logger.error('Order ready event failed', err);
        channel.nack(msg, false, false);
      }
    });

    this.logger.log(`Listening on queue ${ORDER_READY_QUEUE}`);
  }

  private async notifyRider(
    userId: number,
    payload: { orderId: number; restaurantId: number; distanceKm: number },
  ) {
    try {
      const response = await fetch(
        `${this.config.getOrThrow<string>('REALTIME_SERVICE')}/internal/emit`,
        {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            'x-internal-key': this.config.getOrThrow<string>(
              'INTERNAL_SERVICE_KEY',
            ),
          },
          body: JSON.stringify({
            room: `user:${userId}`,
            event: 'order:available',
            payload,
          }),
        },
      );

      if (!response.ok) {
        this.logger.warn(`Notify rider ${userId} failed: ${response.status}`);
      }
    } catch {
      this.logger.warn(`Notify rider ${userId} failed: realtime is down`);
    }
  }
}
