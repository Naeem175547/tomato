import {
  BadRequestException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { TokenUser } from '../common/types/auth.types.js';
import { CreateRestaurantInput } from './dto/create-restaurant.input.js';
import { Restaurant } from './restaurant.entity.js';

@Injectable()
export class RestaurantService {
  constructor(
    @InjectRepository(Restaurant)
    private readonly restaurantRepo: Repository<Restaurant>,
  ) {}

  createRestaurant(user: TokenUser, input: CreateRestaurantInput) {
    if (user.role !== 'seller') {
      throw new ForbiddenException('Only sellers can add a restaurant');
    }

    const { name, description, phone, latitude, longitude, formattedAddress } =
      input;

    if (!name.trim() || !phone.trim()) {
      throw new BadRequestException('Name and phone are required');
    }

    const restaurant = this.restaurantRepo.create({
      name,
      description: description ?? null,
      phone,
      latitude,
      longitude,
      formattedAddress: formattedAddress ?? null,
      ownerId: user.id,
    });

    return this.restaurantRepo.save(restaurant);
  }

  getMyRestaurants(user: TokenUser) {
    if (user.role !== 'seller') {
      throw new ForbiddenException('Only sellers have restaurants');
    }

    return this.restaurantRepo.find({
      where: { ownerId: user.id, status: true },
      order: { createdAt: 'DESC' },
    });
  }
}
