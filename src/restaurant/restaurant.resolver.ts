import { UseGuards } from '@nestjs/common';
import {
  Args,
  Context,
  Float,
  Int,
  Mutation,
  Query,
  Resolver,
} from '@nestjs/graphql';
import { AuthGuard } from '../common/guards/auth.guard.js';
import type { AuthenticatedRequest } from '../common/types/auth.types.js';
import { CreateRestaurantInput } from './dto/create-restaurant.input.js';
import { UpdateRestaurantInput } from './dto/update-restaurant.input.js';
import { Restaurant } from './restaurant.entity.js';
import { RestaurantService } from './restaurant.service.js';

@Resolver(() => Restaurant)
export class RestaurantResolver {
  constructor(private readonly restaurantService: RestaurantService) {}

  @Query(() => [Restaurant])
  @UseGuards(AuthGuard)
  myRestaurants(@Context('req') req: AuthenticatedRequest) {
    return this.restaurantService.getMyRestaurants(req.user);
  }

  @Query(() => Restaurant)
  @UseGuards(AuthGuard)
  restaurant(@Args('id', { type: () => Int }) id: number) {
    return this.restaurantService.getRestaurant(id);
  }

  @Query(() => [Restaurant])
  @UseGuards(AuthGuard)
  nearbyRestaurants(
    @Args('latitude', { type: () => Float }) latitude: number,
    @Args('longitude', { type: () => Float }) longitude: number,
    @Args('radiusKm', { type: () => Float, defaultValue: 5 }) radiusKm: number,
    @Args('search', { type: () => String, nullable: true }) search?: string,
  ) {
    return this.restaurantService.getNearbyRestaurants(
      latitude,
      longitude,
      radiusKm,
      search,
    );
  }

  @Mutation(() => Restaurant)
  @UseGuards(AuthGuard)
  createRestaurant(
    @Context('req') req: AuthenticatedRequest,
    @Args('input', { type: () => CreateRestaurantInput })
    input: CreateRestaurantInput,
  ) {
    return this.restaurantService.createRestaurant(req.user, input);
  }

  @Mutation(() => Restaurant)
  @UseGuards(AuthGuard)
  setRestaurantOpen(
    @Context('req') req: AuthenticatedRequest,
    @Args('id', { type: () => Int }) id: number,
    @Args('isOpen') isOpen: boolean,
  ) {
    return this.restaurantService.setRestaurantOpen(req.user, id, isOpen);
  }

  @Mutation(() => Restaurant)
  @UseGuards(AuthGuard)
  updateRestaurant(
    @Context('req') req: AuthenticatedRequest,
    @Args('id', { type: () => Int }) id: number,
    @Args('input', { type: () => UpdateRestaurantInput })
    input: UpdateRestaurantInput,
  ) {
    return this.restaurantService.updateRestaurant(req.user, id, input);
  }
}
