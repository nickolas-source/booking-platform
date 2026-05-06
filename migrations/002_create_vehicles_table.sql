CREATE TABLE IF NOT EXISTS vehicles (
  id SERIAL PRIMARY KEY,
  vehicle_code VARCHAR(50) UNIQUE NOT NULL,
  vehicle_type VARCHAR(50) NOT NULL,
  make VARCHAR(100),
  model VARCHAR(100),
  year INTEGER,
  color VARCHAR(50),
  license_plate VARCHAR(20) UNIQUE,
  registration_number VARCHAR(100),
  status VARCHAR(50) NOT NULL DEFAULT 'active',
  current_latitude DECIMAL(10, 8),
  current_longitude DECIMAL(11, 8),
  battery_percentage DECIMAL(3, 2),
  fuel_level DECIMAL(3, 2),
  mileage INTEGER,
  insurance_expiry DATE,
  registration_expiry DATE,
  owner_id INTEGER REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_vehicles_vehicle_type ON vehicles(vehicle_type);
CREATE INDEX idx_vehicles_status ON vehicles(status);
CREATE INDEX idx_vehicles_location ON vehicles(current_latitude, current_longitude);
