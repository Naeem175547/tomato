import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class CreateMenuItemInput {
  @Field(() => Int)
  restaurantId: number;

  @Field()
  name: string;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => Int)
  price: number;

  @Field(() => String, { nullable: true })
  image?: string;
}
