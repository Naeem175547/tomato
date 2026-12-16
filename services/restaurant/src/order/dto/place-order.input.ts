import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class PlaceOrderInput {
  @Field(() => Int)
  addressId: number;

  @Field()
  paymentMethod: string;
}
