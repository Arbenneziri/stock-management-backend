import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserRole } from '@prisma/client';

export interface User {
  id: number;
  username: string;
  password: string;
  role: UserRole;
}

@Injectable()
export class AuthService {
  private readonly users: User[] = [
    {
      id: 1,
      username: 'admin',
      password: 'admin123',
      role: UserRole.ADMIN,
    },
    {
      id: 2,
      username: 'worker',
      password: 'worker123',
      role: UserRole.WORKER,
    },
  ];

  async validateUser(username: string, password: string): Promise<User | null> {
    const user = this.users.find(
      (u) => u.username === username && u.password === password,
    );
    return user || null;
  }

  async findUserById(id: number): Promise<User | null> {
    return this.users.find((u) => u.id === id) || null;
  }

  async findUserByUsername(username: string): Promise<User | null> {
    return this.users.find((u) => u.username === username) || null;
  }
}
