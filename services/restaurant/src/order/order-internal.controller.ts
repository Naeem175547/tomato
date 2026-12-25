import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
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
}
