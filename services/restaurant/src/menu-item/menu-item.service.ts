import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { TokenUser } from '../common/types/auth.types.js';
import { Restaurant } from '../restaurant/restaurant.entity.js';
import { CreateMenuItemInput } from './dto/create-menu-item.input.js';
import { MenuItem } from './menu-item.entity.js';

@Injectable()
export class MenuItemService {
  constructor(
    @InjectRepository(MenuItem)
    private readonly menuItemRepo: Repository<MenuItem>,
    @InjectRepository(Restaurant)
    private readonly restaurantRepo: Repository<Restaurant>,
  ) {}

  async createMenuItem(user: TokenUser, input: CreateMenuItemInput) {
    if (user.role !== 'seller') {
      throw new ForbiddenException('Only sellers can add menu items');
    }

    const restaurant = await this.restaurantRepo.findOneBy({
      id: input.restaurantId,
      ownerId: user.id,
      status: true,
    });

    if (!restaurant) {
      throw new NotFoundException('Restaurant not found');
    }

    if (!input.name.trim()) {
      throw new BadRequestException('Name is required');
    }

    if (input.price <= 0) {
      throw new BadRequestException('Price must be more than 0');
    }

    const item = this.menuItemRepo.create({
      restaurantId: restaurant.id,
      name: input.name,
      description: input.description || null,
      price: input.price,
      image: input.image || null,
    });

    return this.menuItemRepo.save(item);
  }

  async getMenuItems(restaurantId: number) {
    const restaurant = await this.restaurantRepo.findOneBy({
      id: restaurantId,
      status: true,
    });

    if (!restaurant) {
      throw new NotFoundException('Restaurant not found');
    }

    return this.menuItemRepo.find({
      where: { restaurantId, status: true },
      order: { createdAt: 'DESC' },
    });
  }

  async setMenuItemAvailable(
    user: TokenUser,
    id: number,
    isAvailable: boolean,
  ) {
    if (user.role !== 'seller') {
      throw new ForbiddenException('Only sellers can change menu items');
    }

    const item = await this.menuItemRepo.findOneBy({ id, status: true });
    if (!item) {
      throw new NotFoundException('Menu item not found');
    }

    const restaurant = await this.restaurantRepo.findOneBy({
      id: item.restaurantId,
      ownerId: user.id,
      status: true,
    });
    if (!restaurant) {
      throw new NotFoundException('restaurant  not found');
    }

    item.isAvailable = isAvailable;
    return this.menuItemRepo.save(item);
  }

  async deleteMenuItem(user: TokenUser, id: number) {
    if (user.role !== 'seller') {
      throw new ForbiddenException('Only sellers can delete menu items');
    }

    const item = await this.menuItemRepo.findOneBy({ id, status: true });
    if (!item) {
      throw new NotFoundException('Menu item not found');
    }

    const restaurant = await this.restaurantRepo.findOneBy({
      id: item.restaurantId,
      ownerId: user.id,
      status: true,
    });
    if (!restaurant) {
      throw new NotFoundException('Menu item not found');
    }

    item.status = false;
    return this.menuItemRepo.save(item);
  }
}
