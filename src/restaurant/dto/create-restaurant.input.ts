import { Field, Float, InputType } from '@nestjs/graphql';

@InputType()
export class CreateRestaurantInput {
  @Field()
  name: string;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field()
  phone: string;

  @Field(() => Float)
  latitude: number;

  @Field(() => Float)
  longitude: number;

  @Field(() => String, { nullable: true })
  formattedAddress?: string;

  @Field(() => String, { nullable: true })
  image?: string;
}
