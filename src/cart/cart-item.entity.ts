import { Field, Int, ObjectType } from '@nestjs/graphql';
import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';

@ObjectType()
@Entity('cart_items')
@Unique('uq_cart_items_user_item', ['userId', 'menuItemId'])
export class CartItem {
  @Field(() => Int)
  @PrimaryGeneratedColumn()
  id: number;

  @Field(() => Int)
  @Index('idx_cart_items_user')
  @Column()
  userId: number;

  @Field(() => Int)
  @Column()
  restaurantId: number;

  @Field(() => Int)
  @Column()
  menuItemId: number;

  @Field(() => Int)
  @Column({ default: 1 })
  quantity: number;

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
