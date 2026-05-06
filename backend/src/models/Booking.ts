import { query } from '../config/database';
import { BookingStatus, BookingType, PaymentStatus, PaymentMethod } from '../config/constants';

export interface Booking {
  id: number;
  booking_code: string;
  user_id: number;
  vehicle_id: number;
  booking_type: BookingType;
  start_time: string;
  end_time: string | null;
  start_location: any;
  end_location: any | null;
  start_mileage: number | null;
  end_mileage: number | null;
  status: BookingStatus;
  total_amount: number | null;
  discount_applied: number;
  tax: number | null;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  created_at: string;
  updated_at: string;
}

export class BookingModel {
  static async findById(id: number): Promise<Booking | null> {
    const result = await query('SELECT * FROM bookings WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  static async findByCode(code: string): Promise<Booking | null> {
    const result = await query('SELECT * FROM bookings WHERE booking_code = $1', [code]);
    return result.rows[0] || null;
  }

  static async findByUserId(userId: number, limit = 20, offset = 0): Promise<Booking[]> {
    const result = await query(
      'SELECT * FROM bookings WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3',
      [userId, limit, offset]
    );
    return result.rows;
  }

  static async findByVehicleId(vehicleId: number): Promise<Booking[]> {
    const result = await query(
      'SELECT * FROM bookings WHERE vehicle_id = $1 AND status != $2 ORDER BY created_at DESC',
      [vehicleId, BookingStatus.COMPLETED]
    );
    return result.rows;
  }

  static async create(bookingData: Partial<Booking>): Promise<Booking> {
    const result = await query(
      `INSERT INTO bookings (booking_code, user_id, vehicle_id, booking_type, start_time, start_location, payment_method, status) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) 
       RETURNING *`,
      [bookingData.booking_code, bookingData.user_id, bookingData.vehicle_id, bookingData.booking_type, bookingData.start_time, JSON.stringify(bookingData.start_location), bookingData.payment_method, bookingData.status]
    );
    return result.rows[0];
  }

  static async update(id: number, bookingData: Partial<Booking>): Promise<Booking | null> {
    const fields = Object.keys(bookingData)
      .filter(key => key !== 'id' && key !== 'created_at')
      .map((key, i) => `${key} = $${i + 1}`);
    const values = Object.values(bookingData).filter((_, i) => Object.keys(bookingData)[i] !== 'id' && Object.keys(bookingData)[i] !== 'created_at');
    
    if (fields.length === 0) return this.findById(id);

    const result = await query(
      `UPDATE bookings SET ${fields.join(', ')}, updated_at = NOW() WHERE id = $${fields.length + 1} RETURNING *`,
      [...values, id]
    );
    return result.rows[0] || null;
  }
}
