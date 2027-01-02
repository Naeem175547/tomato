import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { InternalKeyGuard } from '../common/guards/internal-key.guard.js';
import { OrderService } from './order.service.js';

@Controller('internal/orders')
@UseGuards(InternalKeyGuard)
export class OrderInternalController {
  constructor(private readonly orderService: OrderService) {}

  @Get(':id/payment')
  getOrderForPayment(@Param('id', ParseIntPipe) id: number) {
    return this.orderService.getOrderForPayment(id);
  }

  @Patch(':id/assign-rider')
  assignRider(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { riderUserId: number; riderPhone: string },
  ) {
    return this.orderService.assignRider(id, body.riderUserId, body.riderPhone);
  }

  @Patch(':id/rider-status')
  updateRiderStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { riderUserId: number; orderStatus: string },
  ) {
    return this.orderService.updateRiderStatus(
      id,
      body.riderUserId,
      body.orderStatus,
    );
  }

  @Get('rider/:riderUserId/current')
  getRiderCurrentOrder(
    @Param('riderUserId', ParseIntPipe) riderUserId: number,
  ) {
    return this.orderService.getRiderCurrentOrder(riderUserId);
  }
}
