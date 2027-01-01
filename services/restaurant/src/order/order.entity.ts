import { Field, Float, Int, ObjectType } from '@nestjs/graphql';
import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { OrderItem } from './order-item.entity.js';

export type OrderStatus =
  | 'placed'
  | 'accepted'
  | 'preparing'
  | 'ready_for_rider'
  | 'rider_assigned'
  | 'picked_up'
  | 'delivered'
  | 'cancelled';

export type PaymentMethod = 'razorpay' | 'stripe';
export type PaymentStatus = 'pending' | 'paid' | 'failed';

@ObjectType()
@Entity('orders')
export class Order {
  @Field(() => Int)
  @PrimaryGeneratedColumn()
  id: number;

  @Field(() => Int)
  @Index('idx_orders_user')
  @Column()
  userId: number;

  @Field(() => Int)
  @Index('idx_orders_restaurant')
  @Column()
  restaurantId: number;

  @Field()
  @Column()
  restaurantName: string;

  @Field(() => Int)
  @Column()
  addressId: number;

  @Field()
  @Column()
  formattedAddress: string;

  @Field()
  @Column()
  mobile: string;

  @Field(() => Float)
  @Column({ type: 'double' })
  latitude: number;

  @Field(() => Float)
  @Column({ type: 'double' })
  longitude: number;

  @Field(() => Float)
  @Column({ type: 'double' })
  distance: number;

  @Field(() => Int)
  @Column()
  subtotal: number;

  @Field(() => Int)
  @Column()
  deliveryFee: number;

  @Field(() => Int)
  @Column()
  platformFee: number;

  @Field(() => Int)
  @Column()
  totalAmount: number;

  @Field(() => Int)
  @Column()
  riderAmount: number;

  @Field(() => String)
  @Column({ type: 'varchar', default: 'placed' })
  orderStatus: OrderStatus;

  @Field(() => String)
  @Column({ type: 'varchar' })
  paymentMethod: PaymentMethod;

  @Field(() => String)
  @Column({ type: 'varchar', default: 'pending' })
  paymentStatus: PaymentStatus;

  @Field(() => Int, { nullable: true })
  @Column({ type: 'int', nullable: true })
  riderUserId: number | null;

  @Field(() => String, { nullable: true })
  @Column({ type: 'varchar', length: 15, nullable: true })
  riderPhone: string | null;

  @Field(() => Date, { nullable: true })
  @Column({ type: 'datetime', nullable: true })
  expiresAt: Date | null;

  @Field(() => [OrderItem])
  @OneToMany(() => OrderItem, (item) => item.order, { cascade: ['insert'] })
  items: OrderItem[];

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
