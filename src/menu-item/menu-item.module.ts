import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Restaurant } from '../restaurant/restaurant.entity.js';
import { MenuItem } from './menu-item.entity.js';
import { MenuItemResolver } from './menu-item.resolver.js';
import { MenuItemService } from './menu-item.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([MenuItem, Restaurant])],
  providers: [MenuItemService, MenuItemResolver],
})
export class MenuItemModule {}
