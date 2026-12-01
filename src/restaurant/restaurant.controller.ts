import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../common/guards/auth.guard.js';
import type { AuthenticatedRequest } from '../common/types/auth.types.js';
import { CreateRestaurantDto } from './dto/create-restaurant.dto.js';
import { RestaurantService } from './restaurant.service.js';

@Controller('api/restaurant')
export class RestaurantController {
  constructor(private readonly restaurantService: RestaurantService) {}

  @Post('new')
  @UseGuards(AuthGuard)
  create(@Req() req: AuthenticatedRequest, @Body() body: CreateRestaurantDto) {
    return this.restaurantService.create(req.user, body);
  }
}
