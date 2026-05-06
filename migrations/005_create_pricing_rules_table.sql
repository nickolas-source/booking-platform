CREATE TABLE IF NOT EXISTS pricing_rules (
  id SERIAL PRIMARY KEY,
  vehicle_type VARCHAR(50) NOT NULL,
  pricing_type VARCHAR(50) NOT NULL,
  base_rate DECIMAL(10, 2),
  hourly_rate DECIMAL(10, 2),
  daily_rate DECIMAL(10, 2),
  per_km_rate DECIMAL(10, 2),
  surge_multiplier DECIMAL(3, 2) DEFAULT 1.0,
  peak_hours_start TIME,
  peak_hours_end TIME,
  surge_threshold_bookings INTEGER,
  available_vehicles_threshold INTEGER,
  start_date TIMESTAMP,
  end_date TIMESTAMP,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_pricing_vehicle_type ON pricing_rules(vehicle_type);
CREATE INDEX idx_pricing_is_active ON pricing_rules(is_active);
