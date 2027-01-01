import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { OrderService } from '../order/order.service.js';

@Injectable()
export class ExpireOrdersJob {
  private readonly logger = new Logger(ExpireOrdersJob.name);
  constructor(private readonly orderService: OrderService) {}
  @Cron(CronExpression.EVERY_MINUTE)
  async run() {
    const count = await this.orderService.cancelExpiredOrders();
    if (count > 0) {
      this.logger.log(`Cancelled ${count} expired order(s)`);
    }
  }
}
