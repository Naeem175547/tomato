import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Restaurant } from './restaurant.entity.js';
import { RestaurantResolver } from './restaurant.resolver.js';
import { RestaurantService } from './restaurant.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Restaurant])],
  providers: [RestaurantService, RestaurantResolver],
})
export class RestaurantModule {}
