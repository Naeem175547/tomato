import { UseGuards } from '@nestjs/common';
import { Context, Query, Resolver } from '@nestjs/graphql';
import { AuthGuard } from '../common/guards/auth.guard.js';
import type { AuthenticatedRequest } from '../common/types/auth.types.js';
import { Restaurant } from './restaurant.entity.js';
import { RestaurantService } from './restaurant.service.js';

@Resolver(() => Restaurant)
export class RestaurantResolver {
  constructor(private readonly restaurantService: RestaurantService) {}

  @Query(() => [Restaurant])
  @UseGuards(AuthGuard)
  myRestaurants(@Context('req') req: AuthenticatedRequest) {
    return this.restaurantService.findMine(req.user);
  }
}
