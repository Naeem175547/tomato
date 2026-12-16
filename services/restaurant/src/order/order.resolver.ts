import { UseGuards } from '@nestjs/common';
import { Args, Context, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AuthGuard } from '../common/guards/auth.guard.js';
import type { AuthenticatedRequest } from '../common/types/auth.types.js';
import { PlaceOrderInput } from './dto/place-order.input.js';
import { Order } from './order.entity.js';
import { OrderService } from './order.service.js';

@Resolver(() => Order)
export class OrderResolver {
  constructor(private readonly orderService: OrderService) {}

  @Query(() => [Order])
  @UseGuards(AuthGuard)
  myOrders(@Context('req') req: AuthenticatedRequest) {
    return this.orderService.getMyOrders(req.user);
  }

  @Mutation(() => Order)
  @UseGuards(AuthGuard)
  placeOrder(
    @Context('req') req: AuthenticatedRequest,
    @Args('input', { type: () => PlaceOrderInput }) input: PlaceOrderInput,
  ) {
    return this.orderService.placeOrder(req.user, input);
  }
}
