# Booking Platform - Fleet Manager Dashboard

Admin dashboard for fleet managers to manage vehicles, bookings, and analytics.

## 🏗️ Architecture

```
fleet-dashboard/
├── src/
│   ├── pages/
│   │   ├── Dashboard/
│   │   ├── Vehicles/
│   │   ├── Bookings/
│   │   ├── Pricing/
│   │   ├── Analytics/
│   │   ├── Users/
│   │   └── Settings/
│   ├── components/
│   │   ├── Header/
│   │   ├── Sidebar/
│   │   ├── VehicleTable/
│   │   ├── Charts/
│   │   └── Forms/
│   ├── services/
│   │   ├── api.ts
│   │   ├── auth.ts
│   │   └── analytics.ts
│   ├── redux/
│   │   ├── slices/
│   │   └── store.ts
│   └── App.tsx
├── package.json
└── tsconfig.json
```

## 🚀 Features

- 📊 Real-time dashboard metrics
- 🚗 Vehicle management and tracking
- 📅 Booking management and history
- 💰 Dynamic pricing configuration
- 📈 Revenue and utilization analytics
- 👥 User management
- 🔧 System settings and configuration
- 📱 Responsive design

## 🛠️ Tech Stack

- React for UI
- Redux for state management
- TypeScript for type safety
- Chart.js for analytics
- Axios for API calls
- Material-UI or Tailwind CSS for styling

## 📦 Installation

```bash
cd frontend/fleet-dashboard
npm install
```

## 🚀 Running the Dashboard

```bash
npm start
```

Dashboard will be available at `http://localhost:3001`
