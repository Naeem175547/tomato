import { UseGuards } from '@nestjs/common';
import { Args, Context, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AuthGuard } from '../common/guards/auth.guard.js';
import type { AuthenticatedRequest } from '../common/types/auth.types.js';
import { CartItem } from './cart-item.entity.js';
import { CartService } from './cart.service.js';
import { MyCart } from './dto/my-cart.output.js';

@Resolver(() => CartItem)
export class CartResolver {
  constructor(private readonly cartService: CartService) {}

  @Query(() => MyCart)
  @UseGuards(AuthGuard)
  myCart(@Context('req') req: AuthenticatedRequest) {
    return this.cartService.getMyCart(req.user);
  }

  @Mutation(() => CartItem)
  @UseGuards(AuthGuard)
  addToCart(
    @Context('req') req: AuthenticatedRequest,
    @Args('menuItemId', { type: () => Int }) menuItemId: number,
  ) {
    return this.cartService.addToCart(req.user, menuItemId);
  }

  @Mutation(() => CartItem)
  @UseGuards(AuthGuard)
  decreaseCartItem(
    @Context('req') req: AuthenticatedRequest,
    @Args('menuItemId', { type: () => Int }) menuItemId: number,
  ) {
    return this.cartService.decreaseCartItem(req.user, menuItemId);
  }

  @Mutation(() => Boolean)
  @UseGuards(AuthGuard)
  clearCart(@Context('req') req: AuthenticatedRequest) {
    return this.cartService.clearCart(req.user);
  }
}
