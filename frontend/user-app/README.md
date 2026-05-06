# Booking Platform - User App

Mobile and web application for users to book vehicles (cars and scooters).

## 🏗️ Architecture

```
user-app/
├── src/
│   ├── screens/
│   │   ├── auth/
│   │   │   ├── LoginScreen.tsx
│   │   │   └── SignupScreen.tsx
│   │   ├── home/
│   │   │   ├── HomeScreen.tsx
│   │   │   └── MapScreen.tsx
│   │   ├── booking/
│   │   │   ├── BookingScreen.tsx
│   │   │   ├── ConfirmationScreen.tsx
│   │   │   └── RideTrackingScreen.tsx
│   │   ├── profile/
│   │   │   ├── ProfileScreen.tsx
│   │   │   └── WalletScreen.tsx
│   │   └── trips/
│   │       ├── TripsScreen.tsx
│   │       └── TripDetailsScreen.tsx
│   ├── components/
│   │   ├── VehicleCard.tsx
│   │   ├── PriceEstimate.tsx
│   │   ├── RealTimeMap.tsx
│   │   ├── PaymentModal.tsx
│   │   └── RatingModal.tsx
│   ├── services/
│   │   ├── api.ts
│   │   ├── auth.ts
│   │   ├── booking.ts
│   │   ├── gps.ts
│   │   └── socket.ts
│   ├── redux/
│   │   ├── slices/
│   │   │   ├── authSlice.ts
│   │   │   ├── bookingSlice.ts
│   │   │   └── vehicleSlice.ts
│   │   └── store.ts
│   └── App.tsx
├── package.json
└── tsconfig.json
```

## 🚀 Features

- 🔐 User Authentication (JWT)
- 📍 Real-time vehicle location tracking
- 💳 Multiple payment methods
- 💰 Dynamic pricing display
- 📊 Trip history and analytics
- ⭐ Rating system
- 🔔 Push notifications
- 🗺️ Interactive map interface

## 🛠️ Tech Stack

- React Native / React Web
- Redux for state management
- TypeScript for type safety
- Axios for API calls
- Socket.io for real-time updates
- React Navigation for routing

## 📦 Installation

```bash
cd frontend/user-app
npm install
```

## 🚀 Running the App

### Web
```bash
npm start
```

### iOS
```bash
npm run ios
```

### Android
```bash
npm run android
```
