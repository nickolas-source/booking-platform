CREATE TABLE IF NOT EXISTS gps_tracking (
  id BIGSERIAL PRIMARY KEY,
  vehicle_id INTEGER NOT NULL REFERENCES vehicles(id),
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  speed DECIMAL(5, 2),
  heading DECIMAL(5, 2),
  accuracy DECIMAL(5, 2),
  recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_gps_tracking_vehicle_id ON gps_tracking(vehicle_id);
CREATE INDEX idx_gps_tracking_recorded_at ON gps_tracking(recorded_at);
