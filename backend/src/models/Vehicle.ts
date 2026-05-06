import { query } from '../config/database';
import { VehicleStatus, VehicleType } from '../config/constants';

export interface Vehicle {
  id: number;
  vehicle_code: string;
  vehicle_type: VehicleType;
  make: string | null;
  model: string | null;
  year: number | null;
  color: string | null;
  license_plate: string | null;
  registration_number: string | null;
  status: VehicleStatus;
  current_latitude: number | null;
  current_longitude: number | null;
  battery_percentage: number | null;
  fuel_level: number | null;
  mileage: number | null;
  insurance_expiry: string | null;
  registration_expiry: string | null;
  owner_id: number | null;
  created_at: string;
  updated_at: string;
}

export class VehicleModel {
  static async findById(id: number): Promise<Vehicle | null> {
    const result = await query('SELECT * FROM vehicles WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  static async findByCode(code: string): Promise<Vehicle | null> {
    const result = await query('SELECT * FROM vehicles WHERE vehicle_code = $1', [code]);
    return result.rows[0] || null;
  }

  static async findNearby(latitude: number, longitude: number, radius: number): Promise<Vehicle[]> {
    const result = await query(
      `SELECT * FROM vehicles 
       WHERE status = $1 
       AND earth_distance(ll_to_earth($2, $3), ll_to_earth(current_latitude, current_longitude)) < $4
       ORDER BY earth_distance(ll_to_earth($2, $3), ll_to_earth(current_latitude, current_longitude))`,
      [VehicleStatus.ACTIVE, latitude, longitude, radius]
    );
    return result.rows;
  }

  static async findByType(type: VehicleType, limit = 10, offset = 0): Promise<Vehicle[]> {
    const result = await query(
      'SELECT * FROM vehicles WHERE vehicle_type = $1 AND status = $2 ORDER BY created_at DESC LIMIT $3 OFFSET $4',
      [type, VehicleStatus.ACTIVE, limit, offset]
    );
    return result.rows;
  }

  static async create(vehicleData: Partial<Vehicle>): Promise<Vehicle> {
    const result = await query(
      `INSERT INTO vehicles (vehicle_code, vehicle_type, make, model, year, color, license_plate, registration_number, owner_id, status) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) 
       RETURNING *`,
      [vehicleData.vehicle_code, vehicleData.vehicle_type, vehicleData.make, vehicleData.model, vehicleData.year, vehicleData.color, vehicleData.license_plate, vehicleData.registration_number, vehicleData.owner_id, vehicleData.status]
    );
    return result.rows[0];
  }

  static async update(id: number, vehicleData: Partial<Vehicle>): Promise<Vehicle | null> {
    const fields = Object.keys(vehicleData)
      .filter(key => key !== 'id' && key !== 'created_at')
      .map((key, i) => `${key} = $${i + 1}`);
    const values = Object.values(vehicleData).filter((_, i) => Object.keys(vehicleData)[i] !== 'id' && Object.keys(vehicleData)[i] !== 'created_at');
    
    if (fields.length === 0) return this.findById(id);

    const result = await query(
      `UPDATE vehicles SET ${fields.join(', ')}, updated_at = NOW() WHERE id = $${fields.length + 1} RETURNING *`,
      [...values, id]
    );
    return result.rows[0] || null;
  }

  static async updateLocation(id: number, latitude: number, longitude: number): Promise<void> {
    await query(
      'UPDATE vehicles SET current_latitude = $1, current_longitude = $2, updated_at = NOW() WHERE id = $3',
      [latitude, longitude, id]
    );
  }
}
