// services/user.service.ts
import { Injectable } from '@nestjs/common';
import { User } from './users.model';
import { CreateUserInput } from './dto/create-user.input';

@Injectable()
export class UserService {
  private users: User[] = []; 

  async findAll(): Promise<User[]> {
    return this.users;
  }

  async findOne(id: string): Promise<User | null> {
    return this.users.find(user => user.id === id) || null;
  }

  async create(createUserInput: CreateUserInput): Promise<User> {
    const newUser: User = {
      id: Date.now().toString(), 
      ...createUserInput,
      roles: createUserInput.roles || ['USER'],
    };
    this.users.push(newUser);
    return newUser;
  }

  async update(id: string, updateData: Partial<CreateUserInput>): Promise<User> {
    const userIndex = this.users.findIndex(user => user.id === id);
    if (userIndex === -1) {
      throw new Error('Foydalanuvchi topilmadi');
    }
    
    this.users[userIndex] = { ...this.users[userIndex], ...updateData };
    return this.users[userIndex];
  }

  async delete(id: string): Promise<boolean> {
    const userIndex = this.users.findIndex(user => user.id === id);
    if (userIndex === -1) {
      return false;
    }
    
    this.users.splice(userIndex, 1);
    return true;
  }
}