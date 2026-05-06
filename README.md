# Modular Booking Platform - Cars & Scooters

A comprehensive, enterprise-grade booking platform for vehicles (cars and scooters) built with Node.js, PostgreSQL, React, and real-time tracking capabilities.

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│           User App (React Native / Web)                 │
└────────────────┬────────────────────────────────────────┘
                 │
┌─────────────────────────────────────────────────────────┐
│        API Gateway & Authentication Service              │
│              (Node.js Express/Fastify)                   │
└────────────────┬────────────────────────────────────────┘
                 │
    ┌────────────┼────────────┬──────────────┐
    │            │            │              │
┌───▼──┐  ┌─────▼────┐  ┌───▼──────┐  ┌──▼─────┐
│Users │  │ Bookings │  │ Vehicles │  │Pricing │
│API   │  │ API      │  │ API      │  │ API    │
└──┬───┘  └─┬────────┘  └────┬─────┘  └───┬────┘
   │        │                │            │
└──────────────────────────────────────────┘
           │
┌──────────────────────────────────────────┐
│      PostgreSQL Database Layer           │
│   (Schemas, Indexes, Replication)       │
└──────────────────────────────────────────┘
           │
    ┌──────┼─────────┐
    │      │         │
┌───▼──┐ ┌─▼────┐ ┌─▼─────────┐
│Redis │ │S3/   │ │GPS Tracking│
│Cache │ │Files │ │Service     │
└──────┘ └──────┘ └────────────┘
           │
┌──────────────────────────────────┐
│  Fleet Manager Dashboard (Web)   │
│  (React / Vue / Admin Panel)     │
└──────────────────────────────────┘
```

## ✨ Features

### Core Features
- 🔐 **User Authentication** - JWT-based with role-based access control
- 🚗 **Vehicle Management** - Cars and scooters with real-time status tracking
- 📍 **GPS Tracking** - Real-time vehicle location and trail history
- 💳 **Dynamic Pricing** - Surge pricing, time-based, and distance-based rates
- 📱 **Responsive UI** - Mobile app and web dashboard
- 🛡️ **Security** - bcrypt hashing, JWT tokens, input validation
- 💰 **Payment Processing** - Wallet management, Stripe integration
- 📊 **Analytics** - Revenue tracking, vehicle utilization metrics
- 🔔 **Real-time Notifications** - WebSocket-based updates

## 📁 Project Structure

```
booking-platform/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.ts
│   │   │   ├── redis.ts
│   │   │   ├── aws-s3.ts
│   │   │   └── constants.ts
│   │   ├── models/
│   │   │   ├── User.ts
│   │   │   ├── Vehicle.ts
│   │   │   ├── Booking.ts
│   │   │   ├── GpsTracking.ts
│   │   │   └── PricingRule.ts
│   │   ├── services/
│   │   │   ├── auth/
│   │   │   ├── booking/
│   │   │   ├── vehicle/
│   │   │   ├── pricing/
│   │   │   └── payment/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── websockets/
│   │   ├── utils/
│   │   └── app.ts
│   ├── migrations/
│   ├── tests/
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
├── frontend/
│   ├── user-app/
│   └── fleet-dashboard/
└── docker-compose.yml
```

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  user_type ENUM('customer', 'admin', 'driver') DEFAULT 'customer',
  kyc_verified BOOLEAN DEFAULT FALSE,
  wallet_balance DECIMAL(10, 2) DEFAULT 0,
  rating DECIMAL(3, 2) DEFAULT 5.0,
  total_trips INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Vehicles Table
```sql
CREATE TABLE vehicles (
  id SERIAL PRIMARY KEY,
  vehicle_code VARCHAR(50) UNIQUE NOT NULL,
  vehicle_type ENUM('car', 'scooter') NOT NULL,
  status ENUM('active', 'maintenance', 'inactive', 'retired') DEFAULT 'active',
  current_latitude DECIMAL(10, 8),
  current_longitude DECIMAL(11, 8),
  battery_percentage DECIMAL(3, 2),
  fuel_level DECIMAL(3, 2),
  mileage INTEGER,
  insurance_expiry DATE,
  registration_expiry DATE,
  owner_id INTEGER REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Bookings Table
```sql
CREATE TABLE bookings (
  id SERIAL PRIMARY KEY,
  booking_code VARCHAR(50) UNIQUE NOT NULL,
  user_id INTEGER NOT NULL REFERENCES users(id),
  vehicle_id INTEGER NOT NULL REFERENCES vehicles(id),
  start_time TIMESTAMP NOT NULL,
  end_time TIMESTAMP,
  status ENUM('pending', 'ongoing', 'completed', 'cancelled') DEFAULT 'pending',
  total_amount DECIMAL(10, 2),
  payment_status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### GPS Tracking Table
```sql
CREATE TABLE gps_tracking (
  id BIGSERIAL PRIMARY KEY,
  vehicle_id INTEGER NOT NULL REFERENCES vehicles(id),
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  speed DECIMAL(5, 2),
  heading DECIMAL(5, 2),
  accuracy DECIMAL(5, 2),
  recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Pricing Rules Table
```sql
CREATE TABLE pricing_rules (
  id SERIAL PRIMARY KEY,
  vehicle_type ENUM('car', 'scooter') NOT NULL,
  pricing_type ENUM('base', 'surge', 'time_based', 'distance_based') NOT NULL,
  base_rate DECIMAL(10, 2),
  hourly_rate DECIMAL(10, 2),
  daily_rate DECIMAL(10, 2),
  per_km_rate DECIMAL(10, 2),
  surge_multiplier DECIMAL(3, 2) DEFAULT 1.0,
  peak_hours_start TIME,
  peak_hours_end TIME,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Redis 7+
- Docker & Docker Compose (optional)

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env with your database and service credentials

# Run database migrations
npm run migrate

# Start development server
npm run dev
```

### Environment Variables (.env)

```
# Server
NODE_ENV=development
PORT=5000

# Database
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password
DB_NAME=booking_platform

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# JWT
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=24h

# AWS S3
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_S3_BUCKET=your_bucket_name
AWS_REGION=us-east-1

# Stripe
STRIPE_SECRET_KEY=your_stripe_key
STRIPE_PUBLISHABLE_KEY=your_publishable_key

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh JWT token
- `POST /api/auth/logout` - Logout user

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/wallet` - Get wallet balance
- `POST /api/users/wallet/recharge` - Recharge wallet

### Vehicles
- `GET /api/vehicles/nearby` - Get nearby vehicles
- `GET /api/vehicles/:id` - Get vehicle details
- `GET /api/vehicles/:id/trail` - Get GPS trail
- `PUT /api/vehicles/:id/status` - Update vehicle status (admin)

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/:id` - Get booking details
- `GET /api/bookings/user/history` - Get user's booking history
- `POST /api/bookings/:id/complete` - Complete booking
- `POST /api/bookings/:id/cancel` - Cancel booking

### Pricing
- `POST /api/pricing/estimate` - Get price estimate
- `GET /api/pricing/rules` - Get active pricing rules (admin)
- `POST /api/pricing/rules` - Create pricing rule (admin)

### Admin Dashboard
- `GET /api/admin/metrics` - Get dashboard metrics
- `GET /api/admin/vehicles/status` - Get all vehicle status
- `GET /api/admin/bookings/analytics` - Get booking analytics
- `GET /api/admin/revenue` - Get revenue report

## 🔐 Security Features

- ✅ JWT Authentication with refresh tokens
- ✅ bcrypt password hashing (rounds: 10)
- ✅ Input validation using Joi
- ✅ Rate limiting on API endpoints
- ✅ CORS configuration
- ✅ SQL injection prevention via parameterized queries
- ✅ Role-based access control (RBAC)
- ✅ Request logging and monitoring

## 💰 Dynamic Pricing Engine

The pricing system considers:

1. **Base Rate** - Per hour/km for vehicle type
2. **Surge Multiplier** - Based on demand (0.6x - 2.0x)
   - Calculated from active bookings vs available vehicles
   - Threshold: 80% occupancy = 1.5x, 60% = 1.2x
3. **Time Multiplier** - Peak hours (8-10 AM, 5-7 PM) = 1.3x
4. **Distance Charge** - Per km rate applied to distance traveled
5. **Taxes** - 18% GST on total

**Example Calculation:**
```
Base Rate: $50/hour
Duration: 1 hour
Surge: 1.2x (60% occupancy)
Time: 1.3x (peak hours)
Distance: 5km @ $10/km = $50

Subtotal = (50 × 1.2 × 1.3) + 50 = $128
Tax (18%) = $23.04
Total = $151.04
```

## 📊 Real-time Features

### WebSocket Events

**Client → Server:**
- `subscribe_vehicle_tracking` - Subscribe to vehicle GPS updates
- `subscribe_booking_updates` - Subscribe to booking status changes
- `subscribe_notifications` - Subscribe to user notifications

**Server → Client:**
- `GPS_UPDATE` - Real-time GPS position and speed
- `BOOKING_STATUS_CHANGE` - Booking status updates
- `NOTIFICATION` - Push notifications
- `VEHICLE_AVAILABLE` - New vehicle available in area

## 🧪 Testing

```bash
# Unit tests
npm run test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage

# Integration tests
npm run test:integration
```

## 📦 Deployment

### Docker Deployment

```bash
# Build and run with Docker Compose
docker-compose up -d

# View logs
docker-compose logs -f backend

# Stop services
docker-compose down
```

### Production Deployment

```bash
# Build TypeScript
npm run build

# Start production server
NODE_ENV=production npm start
```

## 📈 Performance Optimizations

- Connection pooling (20 max connections)
- Redis caching for pricing rules (5-min TTL)
- Database query indexing on frequently queried fields
- Pagination on list endpoints (default: 20 per page)
- Gzip compression on API responses
- CDN for vehicle images and documents

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## 📝 License

MIT License - see LICENSE file for details

## 📞 Support

For support, email support@bookingplatform.dev or create an issue on GitHub.
