import { User } from '@prisma/client';

export interface UserWithoutPassword extends Omit<User, 'password'> {}

export interface AuthResponse {
  user: UserWithoutPassword;
  token: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface UpdateProfileInput {
  name?: string;
  avatar?: string;
}

export interface UpdatePasswordInput {
  currentPassword: string;
  newPassword: string;
}

