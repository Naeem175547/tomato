import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Address } from '../address/address.entity.js';
import { PaymentConsumer } from '../consumers/payment.consumer.js';
import { CartItem } from '../cart/cart-item.entity.js';
import { ExpireOrdersJob } from '../jobs/expire-orders.job.js';
import { OrderProducer } from '../producers/order.producer.js';
import { RealtimeService } from '../realtime/realtime.service.js';
import { Restaurant } from '../restaurant/restaurant.entity.js';
import { OrderItem } from './order-item.entity.js';
import { Order } from './order.entity.js';
import { OrderInternalController } from './order-internal.controller.js';
import { OrderService } from './order.service.js';
import { OrderResolver } from './order.resolver.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Order, OrderItem, CartItem, Address, Restaurant]),
  ],
  controllers: [OrderInternalController],
  providers: [
    OrderService,
    OrderResolver,
    PaymentConsumer,
    ExpireOrdersJob,
    OrderProducer,
    RealtimeService,
  ],
})
export class OrderModule {}
