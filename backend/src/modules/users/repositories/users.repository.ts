import { query } from '../../../config/database';
import { loadSql } from '../../portfolio_hub/utils/sql-loader.util';

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: string;
  created_at: string;
  updated_at: string;
}

export interface UserWithPasswordRecord extends UserRecord {
  password_hash: string;
}

export class UsersRepository {
  async findByEmail(email: string): Promise<UserWithPasswordRecord | null> {
    const sql = loadSql('modules/users/sql/users/get_user_by_email.sql');
    const result = await query<UserWithPasswordRecord>(sql, [email]);
    return result.rows[0] ?? null;
  }

  async findById(id: string): Promise<UserRecord | null> {
    const sql = loadSql('modules/users/sql/users/get_user_by_id.sql');
    const result = await query<UserRecord>(sql, [id]);
    return result.rows[0] ?? null;
  }

  async create(params: {
    name: string;
    email: string;
    passwordHash: string;
    role: string;
  }): Promise<UserRecord> {
    const sql = loadSql('modules/users/sql/users/create_user.sql');
    const result = await query<UserRecord>(sql, [
      params.name,
      params.email,
      params.passwordHash,
      params.role,
    ]);
    return result.rows[0];
  }
}

export const usersRepository = new UsersRepository();
