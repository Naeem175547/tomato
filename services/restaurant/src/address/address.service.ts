import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { TokenUser } from '../common/types/auth.types.js';
import { Address } from './address.entity.js';
import { CreateAddressInput } from './dto/create-address.input.js';

@Injectable()
export class AddressService {
  constructor(
    @InjectRepository(Address)
    private readonly addressRepo: Repository<Address>,
  ) {}

  addAddress(user: TokenUser, input: CreateAddressInput) {
    if (user.role !== 'customer') {
      throw new ForbiddenException('Only customers can add an address');
    }

    const mobile = input.mobile.trim();
    const formattedAddress = input.formattedAddress.trim();
    const { latitude, longitude } = input;

    if (!/^\d{10}$/.test(mobile)) {
      throw new BadRequestException('Mobile must be 10 digits');
    }

    if (!formattedAddress) {
      throw new BadRequestException('Address is required');
    }

    if (
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180
    ) {
      throw new BadRequestException('Invalid location');
    }

    const address = this.addressRepo.create({
      userId: user.id,
      mobile,
      formattedAddress,
      latitude,
      longitude,
    });

    return this.addressRepo.save(address);
  }

  getMyAddresses(user: TokenUser) {
    if (user.role !== 'customer') {
      throw new ForbiddenException('Only customers have addresses');
    }

    return this.addressRepo.find({
      where: { userId: user.id, status: true },
      order: { createdAt: 'DESC' },
    });
  }

  async deleteAddress(user: TokenUser, id: number) {
    if (user.role !== 'customer') {
      throw new ForbiddenException('Only customers can delete an address');
    }

    const address = await this.addressRepo.findOneBy({
      id,
      userId: user.id,
      status: true,
    });

    if (!address) {
      throw new NotFoundException('Address not found');
    }

    address.status = false;
    return this.addressRepo.save(address);
  }
}
