import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../common/guards/auth.guard.js';
import type { AuthenticatedRequest } from '../common/types/auth.types.js';
import type { CreateRiderProfileDto } from './dto/create-rider-profile.dto.js';
import type { UpdateAvailabilityDto } from './dto/update-availability.dto.js';
import type { UpdateOrderStatusDto } from './dto/update-order-status.dto.js';
import { RiderService } from './rider.service.js';

@Controller('api/rider')
@UseGuards(AuthGuard)
export class RiderController {
  constructor(private readonly riderService: RiderService) {}

  @Get('me')
  getMyProfile(@Req() req: AuthenticatedRequest) {
    return this.riderService.getMyProfile(req.user);
  }

  @Post('profile')
  createProfile(
    @Req() req: AuthenticatedRequest,
    @Body() body: CreateRiderProfileDto,
  ) {
    return this.riderService.createProfile(req.user, body);
  }

  @Patch('availability')
  updateAvailability(
    @Req() req: AuthenticatedRequest,
    @Body() body: UpdateAvailabilityDto,
  ) {
    return this.riderService.updateAvailability(req.user, body);
  }

  @Post('orders/:orderId/accept')
  acceptOrder(
    @Req() req: AuthenticatedRequest,
    @Param('orderId', ParseIntPipe) orderId: number,
  ) {
    return this.riderService.acceptOrder(req.user, orderId);
  }

  @Patch('orders/:orderId/status')
  updateOrderStatus(
    @Req() req: AuthenticatedRequest,
    @Param('orderId', ParseIntPipe) orderId: number,
    @Body() body: UpdateOrderStatusDto,
  ) {
    return this.riderService.updateOrderStatus(req.user, orderId, body);
  }

  @Get('orders/current')
  getCurrentOrder(@Req() req: AuthenticatedRequest) {
    return this.riderService.getCurrentOrder(req.user);
  }
}
