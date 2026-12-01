import {
  BadRequestException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { TokenUser } from '../common/types/auth.types.js';
import { CreateRestaurantDto } from './dto/create-restaurant.dto.js';
import { Restaurant } from './restaurant.entity.js';

@Injectable()
export class RestaurantService {
  constructor(
    @InjectRepository(Restaurant)
    private readonly restaurantRepo: Repository<Restaurant>,
  ) {}

  async create(user: TokenUser, body: CreateRestaurantDto) {
    if (user.role !== 'seller') {
      throw new ForbiddenException('Only sellers can add a restaurant');
    }

    const { name, description, phone, formattedAddress } = body;
    const latitude = Number(body.latitude);
    const longitude = Number(body.longitude);

    if (!name || !phone || Number.isNaN(latitude) || Number.isNaN(longitude)) {
      throw new BadRequestException('Please give all details');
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

    return {
      message: 'Restaurant created successfully',
      restaurant: await this.restaurantRepo.save(restaurant),
    };
  }

  findMine(user: TokenUser) {
    if (user.role !== 'seller') {
      throw new ForbiddenException('Only sellers have restaurants');
    }

    return this.restaurantRepo.find({
      where: { ownerId: user.id, status: true },
      order: { createdAt: 'DESC' },
    });
  }
}
