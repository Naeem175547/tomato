import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Rider } from './rider.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Rider])],
})
export class RiderModule {}
