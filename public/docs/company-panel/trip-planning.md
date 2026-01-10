# Trip Planning

Plan, schedule, and optimize trips with intelligent routing and automated driver assignment.

## Overview

The Trip Planning module helps you:

- Create one-time or recurring trips
- Optimize routes for fuel efficiency
- Auto-assign drivers based on availability
- Track trips in real-time
- Handle last-minute changes

## Creating a Trip

### Basic Trip

1. Go to **Trips → Create New**
2. Enter pickup and drop-off locations
3. Select date and time
4. Choose vehicle type
5. Click **Create Trip**

### Trip Details

```typescript
interface Trip {
  id: string;
  pickup: {
    address: string;
    coordinates: { lat: number; lng: number };
    time: string; // ISO 8601
  };
  dropoff: {
    address: string;
    coordinates: { lat: number; lng: number };
    estimatedTime: string;
  };
  passengers: number;
  vehicleType: 'sedan' | 'suv' | 'van' | 'bus';
  status: 'scheduled' | 'assigned' | 'in-progress' | 'completed' | 'cancelled';
  driver?: Driver;
  vehicle?: Vehicle;
  notes?: string;
}
```

## Multi-Stop Trips

Create trips with multiple pickup or drop-off points:

```json
{
  "tripType": "multi-stop",
  "stops": [
    {
      "type": "pickup",
      "address": "Office A, Andheri",
      "time": "08:00",
      "passengers": ["emp_001", "emp_002"]
    },
    {
      "type": "pickup", 
      "address": "Office B, Bandra",
      "time": "08:30",
      "passengers": ["emp_003"]
    },
    {
      "type": "dropoff",
      "address": "Head Office, BKC",
      "time": "09:15",
      "passengers": ["emp_001", "emp_002", "emp_003"]
    }
  ]
}
```

## Route Optimization

### Automatic Optimization

Enable route optimization to:

- **Reduce travel time** by 20-30%
- **Lower fuel costs** with efficient routes
- **Consider traffic** patterns and real-time data
- **Balance driver workload** across the fleet

### Optimization Settings

```yaml
optimization:
  enabled: true
  priority: "time"  # or "distance" or "balanced"
  constraints:
    maxTripDuration: 120  # minutes
    maxStopsPerTrip: 8
    avoidTolls: false
    avoidHighways: false
  trafficData:
    useRealtime: true
    usePredictive: true
```

## Driver Assignment

### Automatic Assignment

The system automatically assigns drivers based on:

1. **Availability** - Driver's scheduled working hours
2. **Proximity** - Closest driver to pickup location
3. **Vehicle Match** - Driver's assigned vehicle type
4. **Workload** - Fair distribution of trips
5. **Ratings** - Higher-rated drivers for premium trips

### Manual Override

```markdown
To manually assign a driver:
1. Open the trip details
2. Click "Change Driver"
3. Select from available drivers
4. Confirm assignment
```

## Recurring Trips

Set up daily, weekly, or monthly recurring trips:

### Configuration

```json
{
  "tripTemplate": "office_shuttle",
  "recurrence": {
    "type": "weekly",
    "days": ["monday", "tuesday", "wednesday", "thursday", "friday"],
    "startDate": "2026-01-13",
    "endDate": "2026-03-31"
  },
  "pickup": {
    "address": "Residential Complex, Powai",
    "time": "08:00"
  },
  "dropoff": {
    "address": "Tech Park, Vikhroli",
    "time": "09:00"
  }
}
```

### Managing Exceptions

- **Skip specific dates** (holidays, events)
- **Modify individual occurrences** without affecting the series
- **Pause and resume** recurring trips

## Real-time Tracking

### Trip Status Flow

```
Scheduled → Assigned → Driver En Route → Arrived at Pickup 
→ Trip Started → In Transit → Arrived at Dropoff → Completed
```

### Live Updates

Track in real-time:
- Driver's current location
- ETA to pickup/dropoff
- Route progress
- Any delays or deviations

## Notifications

### Automated Alerts

| Event | Driver | Passenger | Admin |
|-------|--------|-----------|-------|
| Trip Assigned | ✅ | ❌ | ✅ |
| Driver En Route | ❌ | ✅ | ❌ |
| Arrived at Pickup | ❌ | ✅ | ❌ |
| Trip Started | ❌ | ❌ | ✅ |
| Trip Completed | ✅ | ✅ | ✅ |
| Trip Cancelled | ✅ | ✅ | ✅ |

### Notification Channels

- **Push Notifications** - Mobile app
- **SMS** - Critical updates
- **Email** - Trip summaries
- **Webhook** - Integration with other systems

## API Integration

### Create Trip via API

```bash
curl -X POST https://api.vrstranslink.com/v3/trips \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "pickup": {
      "address": "123 Main St, Mumbai",
      "time": "2026-01-15T09:00:00+05:30"
    },
    "dropoff": {
      "address": "Airport Terminal 2, Mumbai"
    },
    "passengers": 2,
    "vehicleType": "sedan"
  }'
```

### Webhook Events

Subscribe to trip events:

```json
{
  "webhookUrl": "https://your-app.com/webhooks/vrs",
  "events": [
    "trip.created",
    "trip.assigned",
    "trip.started",
    "trip.completed",
    "trip.cancelled"
  ]
}
```

## Best Practices

1. **Book in advance** - 24-hour notice for optimal assignment
2. **Accurate addresses** - Use precise locations with landmarks
3. **Buffer time** - Add 10-15 min buffer for traffic
4. **Communicate changes** - Update trips as soon as changes occur
5. **Review analytics** - Use trip data to optimize operations
