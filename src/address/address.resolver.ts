import { UseGuards } from '@nestjs/common';
import { Args, Context, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AuthGuard } from '../common/guards/auth.guard.js';
import type { AuthenticatedRequest } from '../common/types/auth.types.js';
import { Address } from './address.entity.js';
import { AddressService } from './address.service.js';
import { CreateAddressInput } from './dto/create-address.input.js';

@Resolver(() => Address)
export class AddressResolver {
  constructor(private readonly addressService: AddressService) {}

  @Query(() => [Address])
  @UseGuards(AuthGuard)
  myAddresses(@Context('req') req: AuthenticatedRequest) {
    return this.addressService.getMyAddresses(req.user);
  }

  @Mutation(() => Address)
  @UseGuards(AuthGuard)
  addAddress(
    @Context('req') req: AuthenticatedRequest,
    @Args('input', { type: () => CreateAddressInput })
    input: CreateAddressInput,
  ) {
    return this.addressService.addAddress(req.user, input);
  }
}
