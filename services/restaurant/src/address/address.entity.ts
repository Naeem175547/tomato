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
@Entity('addresses')
export class Address {
  @Field(() => Int)
  @PrimaryGeneratedColumn()
  id: number;

  @Field(() => Int)
  @Index('idx_addresses_user')
  @Column()
  userId: number;

  @Field()
  @Column()
  mobile: string;

  @Field()
  @Column()
  formattedAddress: string;

  @Field(() => Float)
  @Column({ type: 'double' })
  latitude: number;

  @Field(() => Float)
  @Column({ type: 'double' })
  longitude: number;

  @Field()
  @Column({ default: true })
  status: boolean;

  @Field()
  @CreateDateColumn()
  createdAt: Date;

  @Field()
  @UpdateDateColumn()
  updatedAt: Date;
}
