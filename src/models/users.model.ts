// models/user.model.ts
import { ObjectType, Field, ID } from '@nestjs/graphql';

@ObjectType() // GraphQL object type ekanligini bildiradi
export class User {
  @Field(() => ID) // GraphQL field sifatida belgilash
  id: string;

  @Field() // String tur avtomatik aniqladi
  name: string;

  @Field()
  email: string;

  @Field({ nullable: true }) // Ixtiyoriy field
  avatar?: string;

  @Field(() => [String]) // Array type
  roles: string[];

  // Bu field GraphQL schemada ko'rsatilmaydi
  password: string;
}