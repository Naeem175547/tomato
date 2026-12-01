import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RestaurantController } from './restaurant.controller.js';
import { Restaurant } from './restaurant.entity.js';
import { RestaurantResolver } from './restaurant.resolver.js';
import { RestaurantService } from './restaurant.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Restaurant])],
  controllers: [RestaurantController],
  providers: [RestaurantService, RestaurantResolver],
})
export class RestaurantModule {}
