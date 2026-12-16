import { AppError } from '../../../plugins/error-handler.plugin';
import { UserRecord, usersRepository } from '../repositories/users.repository';
import { LoginUserInput, RegisterUserInput } from '../schemas/users.schema';
import { signAuthToken } from '../utils/jwt.util';
import { hashPassword, verifyPassword } from '../utils/password.util';

export interface AuthResponse {
  token: string;
  user: UserRecord;
}

export class UsersService {
  async register(input: RegisterUserInput): Promise<AuthResponse> {
    const existing = await usersRepository.findByEmail(input.email);
    if (existing) {
      throw new AppError('E-mail já cadastrado.', 409, 'USER_ALREADY_EXISTS');
    }

    const passwordHash = await hashPassword(input.password);
    const user = await usersRepository.create({
      name: input.name,
      email: input.email,
      passwordHash,
      role: input.role,
    });

    const token = signAuthToken({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    return { token, user };
  }

  async login(input: LoginUserInput): Promise<AuthResponse> {
    const existing = await usersRepository.findByEmail(input.email);
    if (!existing) {
      throw new AppError('Credenciais inválidas.', 401, 'INVALID_CREDENTIALS');
    }

    const isValid = await verifyPassword(input.password, existing.password_hash);
    if (!isValid) {
      throw new AppError('Credenciais inválidas.', 401, 'INVALID_CREDENTIALS');
    }

    const user: UserRecord = {
      id: existing.id,
      name: existing.name,
      email: existing.email,
      role: existing.role,
      created_at: existing.created_at,
      updated_at: existing.updated_at,
    };

    const token = signAuthToken({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    return { token, user };
  }

  async getProfile(userId: string): Promise<UserRecord> {
    const user = await usersRepository.findById(userId);
    if (!user) {
      throw new AppError('Usuário não encontrado.', 404, 'USER_NOT_FOUND');
    }
    return user;
  }
}

export const usersService = new UsersService();
