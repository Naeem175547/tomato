import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { TokenUser } from '../common/types/auth.types.js';
import { CreateRestaurantInput } from './dto/create-restaurant.input.js';
import { UpdateRestaurantInput } from './dto/update-restaurant.input.js';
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

    const {
      name,
      description,
      phone,
      latitude,
      longitude,
      formattedAddress,
      image,
    } = input;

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
      image: image ?? null,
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

  async getRestaurant(id: number) {
    const restaurant = await this.restaurantRepo.findOneBy({
      id,
      status: true,
      isVerified: true,
    });

    if (!restaurant) {
      throw new NotFoundException('Restaurant not found');
    }

    return restaurant;
  }

  async setRestaurantOpen(user: TokenUser, id: number, isOpen: boolean) {
    if (user.role !== 'seller') {
      throw new ForbiddenException(
        'Only sellers can open or close a restaurant',
      );
    }

    const restaurant = await this.restaurantRepo.findOneBy({
      id,
      ownerId: user.id,
      status: true,
    });

    if (!restaurant) {
      throw new NotFoundException('Restaurant not found');
    }

    restaurant.isOpen = isOpen;
    return this.restaurantRepo.save(restaurant);
  }

  async updateRestaurant(
    user: TokenUser,
    id: number,
    input: UpdateRestaurantInput,
  ) {
    if (user.role !== 'seller') {
      throw new ForbiddenException('Only sellers can edit a restaurant');
    }

    const restaurant = await this.restaurantRepo.findOneBy({
      id,
      ownerId: user.id,
      status: true,
    });

    if (!restaurant) {
      throw new NotFoundException('Restaurant not found');
    }

    if (input.name != null) {
      if (!input.name.trim()) {
        throw new BadRequestException('Name cannot be empty');
      }
      restaurant.name = input.name;
    }

    if (input.phone != null) {
      if (!input.phone.trim()) {
        throw new BadRequestException('Phone cannot be empty');
      }
      restaurant.phone = input.phone;
    }

    if (input.description !== undefined) {
      restaurant.description = input.description || null;
    }

    return this.restaurantRepo.save(restaurant);
  }

  async getNearbyRestaurants(
    latitude: number,
    longitude: number,
    radiusKm: number,
    search?: string,
  ) {
    if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
      throw new BadRequestException('Invalid location');
    }

    const radius = Math.min(Math.max(radiusKm, 1), 50);
    const searchText = search?.trim();

    const where = ['r.status = 1', 'r.isVerified = 1'];
    const params: (number | string)[] = [longitude, latitude];

    if (searchText) {
      where.push('r.name LIKE ?');
      params.push(`%${searchText}%`);
    }

    const rows = await this.restaurantRepo.query(
      `SELECT r.*,
              ROUND(ST_Distance_Sphere(POINT(r.longitude, r.latitude), POINT(?, ?)) / 1000, 2) AS distanceKm
       FROM restaurants r
       WHERE ${where.join(' AND ')}
       HAVING distanceKm <= ?
       ORDER BY r.isOpen DESC, distanceKm ASC`,
      [...params, radius],
    );

    return rows.map((row: Restaurant) => ({
      ...row,
      isOpen: Boolean(row.isOpen),
      isVerified: Boolean(row.isVerified),
      status: Boolean(row.status),
    }));
  }
}
