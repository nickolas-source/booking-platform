// Vehicle Types
export enum VehicleType {
  CAR = 'car',
  SCOOTER = 'scooter',
}

// Vehicle Status
export enum VehicleStatus {
  ACTIVE = 'active',
  MAINTENANCE = 'maintenance',
  INACTIVE = 'inactive',
  RETIRED = 'retired',
}

// Booking Status
export enum BookingStatus {
  PENDING = 'pending',
  ONGOING = 'ongoing',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

// Payment Methods
export enum PaymentMethod {
  WALLET = 'wallet',
  CARD = 'card',
  UPI = 'upi',
  BANK_TRANSFER = 'bank_transfer',
}

// Payment Status
export enum PaymentStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  REFUNDED = 'refunded',
}

// User Types
export enum UserType {
  CUSTOMER = 'customer',
  ADMIN = 'admin',
  DRIVER = 'driver',
}

// Pricing Types
export enum PricingType {
  BASE = 'base',
  SURGE = 'surge',
  TIME_BASED = 'time_based',
  DISTANCE_BASED = 'distance_based',
}

// Booking Types
export enum BookingType {
  HOURLY = 'hourly',
  DAILY = 'daily',
  SUBSCRIPTION = 'subscription',
}

// Pricing Constants
export const PRICING = {
  GST_RATE: parseFloat(process.env.GST_RATE || '0.18'),
  BASE_SURGE_THRESHOLD: parseFloat(process.env.BASE_SURGE_THRESHOLD || '0.6'),
  HIGH_SURGE_THRESHOLD: parseFloat(process.env.HIGH_SURGE_THRESHOLD || '0.8'),
  BASE_SURGE_MULTIPLIER: parseFloat(process.env.BASE_SURGE_MULTIPLIER || '1.2'),
  HIGH_SURGE_MULTIPLIER: parseFloat(process.env.HIGH_SURGE_MULTIPLIER || '1.5'),
  PEAK_HOUR_MULTIPLIER: parseFloat(process.env.PEAK_HOUR_MULTIPLIER || '1.3'),
  PEAK_HOURS_START: 8,
  PEAK_HOURS_MID: 10,
  PEAK_HOURS_EVENING_START: 17,
  PEAK_HOURS_EVENING_END: 19,
};

// Validation Constraints
export const VALIDATION = {
  MIN_PASSWORD_LENGTH: 8,
  MAX_PASSWORD_LENGTH: 128,
  MIN_NAME_LENGTH: 2,
  MAX_NAME_LENGTH: 100,
  MIN_PHONE_LENGTH: 10,
  MAX_PHONE_LENGTH: 15,
};

// Error Messages
export const ERROR_MESSAGES = {
  UNAUTHORIZED: 'Unauthorized access',
  FORBIDDEN: 'Forbidden access',
  NOT_FOUND: 'Resource not found',
  INVALID_INPUT: 'Invalid input provided',
  INTERNAL_SERVER_ERROR: 'Internal server error',
  DATABASE_ERROR: 'Database error occurred',
  INVALID_TOKEN: 'Invalid or expired token',
  USER_NOT_FOUND: 'User not found',
  VEHICLE_NOT_FOUND: 'Vehicle not found',
  BOOKING_NOT_FOUND: 'Booking not found',
  INSUFFICIENT_BALANCE: 'Insufficient wallet balance',
  VEHICLE_NOT_AVAILABLE: 'Vehicle is not available for booking',
  INVALID_BOOKING_STATUS: 'Invalid booking status',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  CREATED: 'Resource created successfully',
  UPDATED: 'Resource updated successfully',
  DELETED: 'Resource deleted successfully',
  LOGIN_SUCCESS: 'Login successful',
  LOGOUT_SUCCESS: 'Logout successful',
  BOOKING_CREATED: 'Booking created successfully',
  BOOKING_COMPLETED: 'Booking completed successfully',
  PAYMENT_PROCESSED: 'Payment processed successfully',
};

// Cache Keys
export const CACHE_KEYS = {
  PRICING_RULES: (vehicleType: string) => `pricing:rules:${vehicleType}`,
  SURGE_PRICING: (vehicleType: string, hour: number) => `surge:${vehicleType}:${hour}`,
  NEARBY_VEHICLES: (lat: number, lng: number) => `vehicles:nearby:${lat}:${lng}`,
  USER_PROFILE: (userId: number) => `user:profile:${userId}`,
  VEHICLE_DETAILS: (vehicleId: number) => `vehicle:${vehicleId}`,
  BOOKING_DETAILS: (bookingId: number) => `booking:${bookingId}`,
};

// API Response Status
export const API_STATUS = {
  SUCCESS: 'success',
  ERROR: 'error',
  VALIDATION_ERROR: 'validation_error',
  NOT_FOUND: 'not_found',
};
