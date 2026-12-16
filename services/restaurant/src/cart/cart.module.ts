import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MenuItem } from '../menu-item/menu-item.entity.js';
import { Restaurant } from '../restaurant/restaurant.entity.js';
import { CartItem } from './cart-item.entity.js';
import { CartService } from './cart.service.js';
import { CartResolver } from './cart.resolver.js';

@Module({
  imports: [TypeOrmModule.forFeature([CartItem, MenuItem, Restaurant])],
  providers: [CartService, CartResolver],
})
export class CartModule {}
