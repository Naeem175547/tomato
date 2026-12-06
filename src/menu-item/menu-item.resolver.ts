import { UseGuards } from '@nestjs/common';
import { Args, Context, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AuthGuard } from '../common/guards/auth.guard.js';
import type { AuthenticatedRequest } from '../common/types/auth.types.js';
import { CreateMenuItemInput } from './dto/create-menu-item.input.js';
import { MenuItem } from './menu-item.entity.js';
import { MenuItemService } from './menu-item.service.js';

@Resolver(() => MenuItem)
export class MenuItemResolver {
  constructor(private readonly menuItemService: MenuItemService) {}

  @Query(() => [MenuItem])
  @UseGuards(AuthGuard)
  menuItems(
    @Args('restaurantId', { type: () => Int }) restaurantId: number,
  ) {
    return this.menuItemService.getMenuItems(restaurantId);
  }

  @Mutation(() => MenuItem)
  @UseGuards(AuthGuard)
  createMenuItem(
    @Context('req') req: AuthenticatedRequest,
    @Args('input', { type: () => CreateMenuItemInput })
    input: CreateMenuItemInput,
  ) {
    return this.menuItemService.createMenuItem(req.user, input);
  }

  @Mutation(() => MenuItem)
  @UseGuards(AuthGuard)
  setMenuItemAvailable(
    @Context('req') req: AuthenticatedRequest,
    @Args('id', { type: () => Int }) id: number,
    @Args('isAvailable') isAvailable: boolean,
  ) {
    return this.menuItemService.setMenuItemAvailable(req.user, id, isAvailable);
  }

  @Mutation(() => MenuItem)
  @UseGuards(AuthGuard)
  deleteMenuItem(
    @Context('req') req: AuthenticatedRequest,
    @Args('id', { type: () => Int }) id: number,
  ) {
    return this.menuItemService.deleteMenuItem(req.user, id);
  }
}
