import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import type { TokenUser } from '../common/types/auth.types.js';
import { MenuItem } from '../menu-item/menu-item.entity.js';
import { Restaurant } from '../restaurant/restaurant.entity.js';
import { CartItem } from './cart-item.entity.js';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(CartItem)
    private readonly cartRepo: Repository<CartItem>,
    @InjectRepository(MenuItem)
    private readonly menuItemRepo: Repository<MenuItem>,
    @InjectRepository(Restaurant)
    private readonly restaurantRepo: Repository<Restaurant>,
  ) {}

  async addToCart(user: TokenUser, menuItemId: number) {
    if (user.role !== 'customer') {
      throw new ForbiddenException('Only customers can add to cart');
    }

    const item = await this.menuItemRepo.findOneBy({
      id: menuItemId,
      status: true,
    });
    if (!item) {
      throw new NotFoundException('Menu item not found');
    }
    if (!item.isAvailable) {
      throw new BadRequestException('Item is sold out');
    }

    const restaurant = await this.restaurantRepo.findOneBy({
      id: item.restaurantId,
      status: true,
      isVerified: true,
    });
    if (!restaurant) {
      throw new NotFoundException('Restaurant not found');
    }
    if (!restaurant.isOpen) {
      throw new BadRequestException('Restaurant is closed');
    }

    const otherRestaurantItem = await this.cartRepo.findOneBy({
      userId: user.id,
      status: true,
      restaurantId: Not(item.restaurantId),
    });
    if (otherRestaurantItem) {
      throw new BadRequestException(
        'You can order from only one restaurant at a time. Clear your cart first.',
      );
    }

    const cartItem = await this.cartRepo.findOneBy({
      userId: user.id,
      menuItemId,
    });

    if (!cartItem) {
      return this.cartRepo.save(
        this.cartRepo.create({
          userId: user.id,
          restaurantId: item.restaurantId,
          menuItemId,
        }),
      );
    }

    if (cartItem.status) {
      cartItem.quantity += 1;
    } else {
      cartItem.status = true;
      cartItem.quantity = 1;
    }

    return this.cartRepo.save(cartItem);
  }

  async getMyCart(user: TokenUser) {
    if (user.role !== 'customer') {
      throw new ForbiddenException('Only customers have a cart');
    }

    const items = await this.cartRepo.find({
      where: { userId: user.id, status: true },
      relations: { menuItem: true, restaurant: true },
      order: { createdAt: 'ASC' },
    });

    let subtotal = 0;
    let cartLength = 0;

    for (const cartItem of items) {
      subtotal += cartItem.menuItem.price * cartItem.quantity;
      cartLength += cartItem.quantity;
    }

    return { items, subtotal, cartLength };
  }

  async decreaseCartItem(user: TokenUser, menuItemId: number) {
    if (user.role !== 'customer') {
      throw new ForbiddenException('Only customers can change the cart');
    }

    const cartItem = await this.cartRepo.findOneBy({
      userId: user.id,
      menuItemId,
      status: true,
    });

    if (!cartItem) {
      throw new NotFoundException('Item not in cart');
    }

    if (cartItem.quantity === 1) {
      cartItem.status = false;
    } else {
      cartItem.quantity -= 1;
    }

    return this.cartRepo.save(cartItem);
  }

  async clearCart(user: TokenUser) {
    if (user.role !== 'customer') {
      throw new ForbiddenException('Only customers can change the cart');
    }

    await this.cartRepo.update(
      { userId: user.id, status: true },
      { status: false },
    );

    return true;
  }
}
