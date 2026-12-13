import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CartItem } from '../cart-item.entity.js';

@ObjectType()
export class MyCart {
  @Field(() => [CartItem])
  items: CartItem[];

  @Field(() => Int)
  subtotal: number;

  @Field(() => Int)
  cartLength: number;
}
