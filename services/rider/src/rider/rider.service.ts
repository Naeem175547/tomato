import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { getDistance } from 'geolib';
import { IsNull, Not, Repository } from 'typeorm';
import type { TokenUser } from '../common/types/auth.types.js';
import type { CreateRiderProfileDto } from './dto/create-rider-profile.dto.js';
import type { UpdateAvailabilityDto } from './dto/update-availability.dto.js';
import { Rider } from './rider.entity.js';

const NEARBY_RIDER_KM = 5;

@Injectable()
export class RiderService {
  constructor(
    @InjectRepository(Rider)
    private readonly riderRepo: Repository<Rider>,
  ) {}

  async getMyProfile(user: TokenUser) {
    if (user.role !== 'rider') {
      throw new ForbiddenException('Only riders can do this');
    }

    const rider = await this.riderRepo.findOneBy({
      userId: user.id,
      status: true,
    });

    if (!rider) {
      throw new NotFoundException('Rider profile not found');
    }

    return rider;
  }

  async createProfile(user: TokenUser, input: CreateRiderProfileDto) {
    if (user.role !== 'rider') {
      throw new ForbiddenException('Only riders can do this');
    }

    const phone = String(input.phone ?? '').trim();
    const aadharNumber = String(input.aadharNumber ?? '').trim();
    const drivingLicenseNumber = String(input.drivingLicenseNumber ?? '')
      .trim()
      .toUpperCase();

    if (!/^\d{10}$/.test(phone)) {
      throw new BadRequestException('Phone must be 10 digits');
    }

    if (!/^\d{12}$/.test(aadharNumber)) {
      throw new BadRequestException('Aadhar number must be 12 digits');
    }

    if (!/^[A-Z0-9-]{5,20}$/.test(drivingLicenseNumber)) {
      throw new BadRequestException('Driving license number is not valid');
    }

    const exists = await this.riderRepo.existsBy({ userId: user.id });

    if (exists) {
      throw new ConflictException('Rider profile already exists');
    }

    const rider = this.riderRepo.create({
      userId: user.id,
      phone,
      aadharNumber,
      drivingLicenseNumber,
    });

    return this.riderRepo.save(rider);
  }

  async updateAvailability(user: TokenUser, input: UpdateAvailabilityDto) {
    if (typeof input.isAvailable !== 'boolean') {
      throw new BadRequestException('isAvailable must be true or false');
    }

    const rider = await this.getMyProfile(user);

    if (input.isAvailable) {
      if (!rider.isVerified) {
        throw new ForbiddenException('Rider is not verified yet');
      }

      const { latitude, longitude } = input;

      if (
        typeof latitude !== 'number' ||
        typeof longitude !== 'number' ||
        latitude < -90 ||
        latitude > 90 ||
        longitude < -180 ||
        longitude > 180
      ) {
        throw new BadRequestException(
          'Valid latitude and longitude are required',
        );
      }

      rider.latitude = latitude;
      rider.longitude = longitude;
    }

    rider.isAvailable = input.isAvailable;
    rider.lastActiveAt = new Date();

    return this.riderRepo.save(rider);
  }

  async findNearbyRiders(latitude: number, longitude: number) {
    const riders = await this.riderRepo.findBy({
      isAvailable: true,
      isVerified: true,
      status: true,
      latitude: Not(IsNull()),
      longitude: Not(IsNull()),
    });

    return riders
      .map((rider) => ({
        userId: rider.userId,
        distanceKm:
          getDistance(
            { latitude, longitude },
            {
              latitude: rider.latitude as number,
              longitude: rider.longitude as number,
            },
          ) / 1000,
      }))
      .filter((rider) => rider.distanceKm <= NEARBY_RIDER_KM)
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }
}
