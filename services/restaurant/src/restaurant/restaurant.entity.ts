import { Field, Float, Int, ObjectType } from '@nestjs/graphql';
import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@ObjectType()
@Entity('restaurants')
export class Restaurant {
  @Field(() => Int)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column()
  name: string;

  @Field(() => String, { nullable: true })
  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Field(() => String, { nullable: true })
  @Column({ type: 'varchar', length: 500, nullable: true })
  image: string | null;

  @Field(() => Int)
  @Index()
  @Column()
  ownerId: number;

  @Field()
  @Column({ length: 15 })
  phone: string;

  @Field()
  @Column({ default: false })
  isVerified: boolean;

  @Field(() => Float)
  @Column({ type: 'double' })
  latitude: number;

  @Field(() => Float)
  @Column({ type: 'double' })
  longitude: number;

  @Field(() => String, { nullable: true })
  @Column({ type: 'varchar', length: 500, nullable: true })
  formattedAddress: string | null;

  @Field()
  @Column({ default: false })
  isOpen: boolean;

  @Field()
  @Column({ default: true })
  status: boolean;

  @Field()
  @CreateDateColumn()
  createdAt: Date;

  @Field()
  @UpdateDateColumn()
  updatedAt: Date;

  @Field(() => Float, { nullable: true })
  distanceKm?: number;
}
