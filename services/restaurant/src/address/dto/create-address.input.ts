import { Field, Float, InputType } from '@nestjs/graphql';

@InputType()
export class CreateAddressInput {
  @Field()
  mobile: string;

  @Field()
  formattedAddress: string;

  @Field(() => Float)
  latitude: number;

  @Field(() => Float)
  longitude: number;
}
