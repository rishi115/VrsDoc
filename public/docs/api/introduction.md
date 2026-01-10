# API Introduction

Welcome to the **VRS Translink API** documentation. Build powerful integrations with our transportation platform.

## Base URL

All API requests should be made to:

```
https://api.vrstranslink.com/v3
```

## Authentication

### API Keys

Authenticate using Bearer tokens:

```bash
curl -X GET "https://api.vrstranslink.com/v3/fleet" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

### Obtaining API Keys

1. Log in to your Company Panel
2. Navigate to **Settings → API Keys**
3. Click **Generate New Key**
4. Copy and store securely (shown only once)

### Key Types

| Type | Permissions | Use Case |
|------|-------------|----------|
| Read-only | GET requests only | Analytics, reporting |
| Standard | GET, POST, PUT | Trip management |
| Admin | Full access | Complete integration |

## Rate Limits

| Plan | Requests/minute | Requests/day |
|------|-----------------|--------------|
| Free | 60 | 1,000 |
| Pro | 600 | 50,000 |
| Enterprise | 6,000 | Unlimited |

### Rate Limit Headers

```http
X-RateLimit-Limit: 600
X-RateLimit-Remaining: 599
X-RateLimit-Reset: 1704067200
```

## Request Format

### Headers

```http
Content-Type: application/json
Authorization: Bearer YOUR_API_KEY
X-Request-ID: unique-request-id (optional)
```

### Request Body

```json
{
  "pickup": {
    "address": "123 Main Street, Mumbai",
    "coordinates": {
      "lat": 19.0760,
      "lng": 72.8777
    }
  },
  "dropoff": {
    "address": "Airport Terminal 2"
  },
  "scheduledAt": "2026-01-15T09:00:00+05:30"
}
```

## Response Format

### Success Response

```json
{
  "success": true,
  "data": {
    "id": "trip_abc123",
    "status": "scheduled",
    "createdAt": "2026-01-10T10:30:00Z"
  },
  "meta": {
    "requestId": "req_xyz789"
  }
}
```

### Error Response

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid pickup address",
    "details": {
      "field": "pickup.address",
      "reason": "Address could not be geocoded"
    }
  },
  "meta": {
    "requestId": "req_xyz789"
  }
}
```

## Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| UNAUTHORIZED | 401 | Invalid or missing API key |
| FORBIDDEN | 403 | Insufficient permissions |
| NOT_FOUND | 404 | Resource not found |
| VALIDATION_ERROR | 400 | Invalid request data |
| RATE_LIMITED | 429 | Too many requests |
| SERVER_ERROR | 500 | Internal server error |

## Pagination

List endpoints support pagination:

```bash
GET /v3/trips?page=2&limit=20
```

### Response

```json
{
  "success": true,
  "data": [...],
  "meta": {
    "page": 2,
    "limit": 20,
    "total": 156,
    "totalPages": 8
  }
}
```

## Webhooks

Receive real-time updates via webhooks:

```json
{
  "event": "trip.completed",
  "timestamp": "2026-01-10T15:30:00Z",
  "data": {
    "tripId": "trip_abc123",
    "status": "completed",
    "completedAt": "2026-01-10T15:28:00Z"
  }
}
```

## SDKs

Official SDKs available:

- **JavaScript/TypeScript**: `npm install @vrstranslink/sdk`
- **Python**: `pip install vrstranslink`
- **Java**: Maven/Gradle package
- **Go**: `go get github.com/vrstranslink/go-sdk`

## Quick Example

```javascript
import { VRSTranslink } from '@vrstranslink/sdk';

const client = new VRSTranslink('YOUR_API_KEY');

// Create a trip
const trip = await client.trips.create({
  pickup: {
    address: '123 Main Street, Mumbai',
    time: '2026-01-15T09:00:00+05:30'
  },
  dropoff: {
    address: 'Airport Terminal 2'
  },
  vehicleType: 'sedan'
});

console.log(`Trip created: ${trip.id}`);
```

## Next Steps

- [Authentication Guide](./authentication)
- [Fleet API](./fleet)
- [Trips API](./trips)
- [Webhooks](./webhooks)
