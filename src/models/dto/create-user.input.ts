// dto/create-user.input.ts
import { InputType, Field } from '@nestjs/graphql';
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

@InputType() // GraphQL input type
export class CreateUserInput {
  @Field()
  @IsNotEmpty({ message: 'Ism bo\'sh bo\'lmasligi kerak' })
  name: string;

  @Field()
  @IsEmail({}, { message: 'Email formati noto\'g\'ri' })
  email: string;

  @Field()
  @MinLength(6, { message: 'Parol kamida 6 ta belgi bo\'lishi kerak' })
  password: string;

  @Field(() => [String], { nullable: true })
  roles?: string[];
}