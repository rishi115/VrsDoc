# Fleet Management

Comprehensive guide to managing your vehicle fleet with VRS Translink.

## Overview

The Fleet Management module provides real-time visibility and control over your entire vehicle fleet. Track locations, monitor status, and manage maintenance schedules all from one dashboard.

## Features

### Real-time GPS Tracking

Track all vehicles on an interactive map with:

- **Live location updates** every 10 seconds
- **Historical route playback** for any date range
- **Geofencing alerts** when vehicles enter/exit zones
- **Speed monitoring** with violation alerts

### Vehicle Status Dashboard

| Status | Icon | Description |
|--------|------|-------------|
| Active | 🟢 | Vehicle is currently on a trip |
| Idle | 🟡 | Vehicle is available and stationary |
| In Transit | 🔵 | Vehicle is moving without a trip |
| Maintenance | 🟠 | Vehicle is under scheduled maintenance |
| Offline | ⚫ | No GPS signal detected |

## Adding Vehicles

### Via Dashboard

1. Navigate to **Fleet → Vehicles**
2. Click **Add Vehicle**
3. Fill in the vehicle details
4. Click **Save**

### Via API

```bash
curl -X POST https://api.vrstranslink.com/v3/vehicles \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "registrationNumber": "MH01AB1234",
    "model": "Toyota Innova",
    "vehicleType": "suv",
    "capacity": 7,
    "fuelType": "diesel",
    "year": 2024
  }'
```

### Vehicle Types

```typescript
type VehicleType = 
  | 'sedan'      // 4-seater cars
  | 'suv'        // SUVs and crossovers
  | 'van'        // Passenger vans
  | 'minibus'    // 12-20 seaters
  | 'bus'        // 20+ seaters
  | 'luxury'     // Premium vehicles
```

## GPS Tracking Setup

### Hardware Requirements

VRS Translink supports these GPS devices:

- **VRS Tracker Pro** (recommended)
- Teltonika FMB920
- Queclink GV300
- CalAmp LMU-3030

### Installation Steps

1. Connect the GPS device to the vehicle's OBD-II port
2. Power on and wait for GPS lock (green LED)
3. Register device in dashboard: **Fleet → Devices → Add Device**
4. Link device to vehicle

## Geofencing

Create virtual boundaries and get alerts when vehicles enter or exit.

### Creating a Geofence

```json
{
  "name": "Company HQ",
  "type": "circle",
  "center": {
    "lat": 19.0760,
    "lng": 72.8777
  },
  "radius": 500,
  "alerts": {
    "onEnter": true,
    "onExit": true,
    "notifyEmail": ["admin@company.com"],
    "notifyApp": true
  }
}
```

### Geofence Types

- **Circle** - Radius-based boundary
- **Polygon** - Custom shaped boundary
- **Route Corridor** - Buffer around a route

## Maintenance Scheduling

### Automatic Reminders

Set up maintenance reminders based on:

- **Odometer reading** (e.g., every 10,000 km)
- **Time interval** (e.g., every 3 months)
- **Engine hours** (for specialized vehicles)

### Maintenance Log

Track all maintenance activities:

```markdown
| Date | Vehicle | Type | Description | Cost | Next Due |
|------|---------|------|-------------|------|----------|
| 2026-01-10 | MH01AB1234 | Oil Change | Full synthetic oil | ₹2,500 | 15,000 km |
| 2026-01-08 | MH01CD5678 | Tire Rotation | All 4 tires | ₹800 | 10,000 km |
```

## Reports

### Available Reports

1. **Fleet Utilization** - How effectively vehicles are being used
2. **Distance Report** - Total distance covered per vehicle
3. **Idle Time Report** - Time vehicles spent stationary
4. **Fuel Consumption** - Fuel usage and efficiency metrics
5. **Maintenance History** - Complete service records

### Exporting Data

Reports can be exported in:
- PDF (formatted report)
- Excel (.xlsx)
- CSV (raw data)

## Best Practices

1. **Regular Updates** - Keep vehicle information current
2. **Driver Assignment** - Assign dedicated drivers to vehicles
3. **Maintenance Schedules** - Never skip scheduled maintenance
4. **Device Checks** - Verify GPS devices monthly
5. **Data Review** - Review reports weekly for insights
