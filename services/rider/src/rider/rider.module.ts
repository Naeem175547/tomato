import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderReadyConsumer } from '../consumers/order-ready.consumer.js';
import { RiderController } from './rider.controller.js';
import { Rider } from './rider.entity.js';
import { RiderService } from './rider.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Rider])],
  controllers: [RiderController],
  providers: [RiderService, OrderReadyConsumer],
})
export class RiderModule {}
