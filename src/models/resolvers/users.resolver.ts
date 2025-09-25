// resolvers/user.resolver.ts
import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UserService } from '../users.service';
import { User } from '../users.model';
import { CreateUserInput } from '../dto/create-user.input';
import { UpdateUserInput } from '../dto/upda-user.input';

@Resolver(() => User) // Bu resolver User type uchun
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  // Query - ma'lumot olish uchun
  @Query(() => [User], { name: 'users' })
  async getAllUsers(): Promise<User[]> {
    return this.userService.findAll();
  }

  @Query(() => User, { nullable: true })
  async user(@Args('id', { type: () => ID }) id: string): Promise<User | null> {
    return this.userService.findOne(id);
  }

  // Mutation - ma'lumotlarni o'zgartirish uchun
  @Mutation(() => User)
  async createUser(
    @Args('createUserInput') createUserInput: CreateUserInput,
  ): Promise<User> {
    return this.userService.create(createUserInput);
  }

  @Mutation(() => User)
  async updateUser(
    @Args('id', { type: () => ID }) id: string,
    @Args('updateData') updateData: UpdateUserInput,
  ): Promise<User> {
    return this.userService.update(id, updateData);
  }

  @Mutation(() => Boolean)
  async deleteUser(@Args('id', { type: () => ID }) id: string): Promise<boolean> {
    return this.userService.delete(id);
  }
}