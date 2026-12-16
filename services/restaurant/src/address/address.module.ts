import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Address } from './address.entity.js';
import { AddressService } from './address.service.js';
import { AddressResolver } from './address.resolver.js';

@Module({
  imports: [TypeOrmModule.forFeature([Address])],
  providers: [AddressService, AddressResolver],
})
export class AddressModule {}
