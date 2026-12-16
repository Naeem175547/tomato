import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class UpdateRestaurantInput {
  @Field(() => String, { nullable: true })
  name?: string;

  @Field(() => String, { nullable: true })
  phone?: string;

  @Field(() => String, { nullable: true })
  description?: string;
}
