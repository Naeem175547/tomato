import { UseGuards } from '@nestjs/common';
import { Args, Context, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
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

  @Query(() => [Order])
  @UseGuards(AuthGuard)
  restaurantOrders(
    @Context('req') req: AuthenticatedRequest,
    @Args('restaurantId', { type: () => Int }) restaurantId: number,
  ) {
    return this.orderService.getRestaurantOrders(req.user, restaurantId);
  }

  @Mutation(() => Order)
  @UseGuards(AuthGuard)
  updateOrderStatus(
    @Context('req') req: AuthenticatedRequest,
    @Args('orderId', { type: () => Int }) orderId: number,
    @Args('orderStatus') orderStatus: string,
  ) {
    return this.orderService.updateOrderStatus(req.user, orderId, orderStatus);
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
