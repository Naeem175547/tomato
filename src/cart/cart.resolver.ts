import { UseGuards } from '@nestjs/common';
import { Args, Context, Int, Mutation, Resolver } from '@nestjs/graphql';
import { AuthGuard } from '../common/guards/auth.guard.js';
import type { AuthenticatedRequest } from '../common/types/auth.types.js';
import { CartItem } from './cart-item.entity.js';
import { CartService } from './cart.service.js';

@Resolver(() => CartItem)
export class CartResolver {
  constructor(private readonly cartService: CartService) {}

  @Mutation(() => CartItem)
  @UseGuards(AuthGuard)
  addToCart(
    @Context('req') req: AuthenticatedRequest,
    @Args('menuItemId', { type: () => Int }) menuItemId: number,
  ) {
    return this.cartService.addToCart(req.user, menuItemId);
  }
}
