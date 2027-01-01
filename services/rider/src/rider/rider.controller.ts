import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../common/guards/auth.guard.js';
import type { AuthenticatedRequest } from '../common/types/auth.types.js';
import type { CreateRiderProfileDto } from './dto/create-rider-profile.dto.js';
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
}
