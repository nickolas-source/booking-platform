import { query } from '../config/database';
import { UserType } from '../config/constants';

export interface User {
  id: number;
  email: string;
  phone: string | null;
  password_hash: string;
  first_name: string | null;
  last_name: string | null;
  profile_image_url: string | null;
  user_type: UserType;
  kyc_verified: boolean;
  kyc_document_url: string | null;
  wallet_balance: number;
  rating: number;
  total_trips: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export class UserModel {
  static async findById(id: number): Promise<User | null> {
    const result = await query('SELECT * FROM users WHERE id = $1 AND deleted_at IS NULL', [id]);
    return result.rows[0] || null;
  }

  static async findByEmail(email: string): Promise<User | null> {
    const result = await query('SELECT * FROM users WHERE email = $1 AND deleted_at IS NULL', [email]);
    return result.rows[0] || null;
  }

  static async create(userData: Partial<User>): Promise<User> {
    const result = await query(
      `INSERT INTO users (email, password_hash, first_name, last_name, phone, user_type) 
       VALUES ($1, $2, $3, $4, $5, $6) 
       RETURNING *`,
      [userData.email, userData.password_hash, userData.first_name, userData.last_name, userData.phone, userData.user_type]
    );
    return result.rows[0];
  }

  static async update(id: number, userData: Partial<User>): Promise<User | null> {
    const fields = Object.keys(userData)
      .filter(key => key !== 'id' && key !== 'created_at')
      .map((key, i) => `${key} = $${i + 1}`);
    const values = Object.values(userData).filter((_, i) => Object.keys(userData)[i] !== 'id' && Object.keys(userData)[i] !== 'created_at');
    
    if (fields.length === 0) return this.findById(id);

    const result = await query(
      `UPDATE users SET ${fields.join(', ')}, updated_at = NOW() WHERE id = $${fields.length + 1} RETURNING *`,
      [...values, id]
    );
    return result.rows[0] || null;
  }

  static async findAll(limit = 10, offset = 0): Promise<User[]> {
    const result = await query(
      'SELECT * FROM users WHERE deleted_at IS NULL ORDER BY created_at DESC LIMIT $1 OFFSET $2',
      [limit, offset]
    );
    return result.rows;
  }
}
