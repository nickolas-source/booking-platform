import { query } from '../config/database';

export interface GpsTrack {
  id: number;
  vehicle_id: number;
  latitude: number;
  longitude: number;
  speed: number | null;
  heading: number | null;
  accuracy: number | null;
  recorded_at: string;
}

export class GpsTrackingModel {
  static async create(trackingData: Partial<GpsTrack>): Promise<GpsTrack> {
    const result = await query(
      `INSERT INTO gps_tracking (vehicle_id, latitude, longitude, speed, heading, accuracy) 
       VALUES ($1, $2, $3, $4, $5, $6) 
       RETURNING *`,
      [trackingData.vehicle_id, trackingData.latitude, trackingData.longitude, trackingData.speed, trackingData.heading, trackingData.accuracy]
    );
    return result.rows[0];
  }

  static async findByVehicleId(vehicleId: number, minutes = 60, limit = 100): Promise<GpsTrack[]> {
    const result = await query(
      `SELECT * FROM gps_tracking 
       WHERE vehicle_id = $1 AND recorded_at > NOW() - INTERVAL '${minutes} minutes'
       ORDER BY recorded_at DESC
       LIMIT $2`,
      [vehicleId, limit]
    );
    return result.rows;
  }

  static async getLatest(vehicleId: number): Promise<GpsTrack | null> {
    const result = await query(
      `SELECT * FROM gps_tracking 
       WHERE vehicle_id = $1 
       ORDER BY recorded_at DESC 
       LIMIT 1`,
      [vehicleId]
    );
    return result.rows[0] || null;
  }

  static async cleanup(daysOld: number): Promise<number> {
    const result = await query(
      `DELETE FROM gps_tracking 
       WHERE recorded_at < NOW() - INTERVAL '${daysOld} days'`
    );
    return result.rowCount || 0;
  }
}
