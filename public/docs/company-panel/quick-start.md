# Quick Start Guide

Get your Company Panel set up in just 5 minutes with this step-by-step guide.

## Prerequisites

Before you begin, make sure you have:

- A valid VRS Translink account with Company Panel access
- Admin privileges for your organization
- At least one vehicle ready to register

## Step 1: Access the Dashboard

Navigate to your Company Panel dashboard:

```
https://app.vrstranslink.com/company
```

Log in with your credentials. If you're a new user, you'll be guided through the initial setup wizard.

## Step 2: Configure Organization Settings

1. Click on **Settings** in the sidebar
2. Fill in your organization details:
   - Company name
   - Business address
   - Contact information
   - Time zone
3. Upload your company logo
4. Click **Save Changes**

## Step 3: Add Your First Vehicle

Navigate to **Fleet → Vehicles → Add Vehicle**:

```json
{
  "registrationNumber": "MH01AB1234",
  "vehicleType": "sedan",
  "model": "Toyota Camry",
  "year": 2024,
  "capacity": 4,
  "fuelType": "petrol"
}
```

### Required Information

| Field | Description | Required |
|-------|-------------|----------|
| Registration Number | Vehicle license plate | Yes |
| Vehicle Type | sedan, suv, van, bus | Yes |
| Model | Make and model | Yes |
| Capacity | Passenger capacity | Yes |
| Fuel Type | petrol, diesel, electric, hybrid | Yes |

## Step 4: Add Drivers

1. Go to **Drivers → Add Driver**
2. Enter driver details (name, phone, license)
3. Assign a vehicle to the driver
4. Send invitation email to the driver

## Step 5: Create Your First Trip

```javascript
// Example: Creating a trip via dashboard
Trip Details:
- Pickup: "Office HQ, Mumbai"
- Drop: "Airport Terminal 2"
- Date: "2026-01-15"
- Time: "09:00 AM"
- Vehicle: "MH01AB1234"
- Driver: "John Doe"
```

## What's Next?

Now that you're set up, explore these features:

- [Fleet Tracking](./fleet-management) - Monitor vehicles in real-time
- [Trip Scheduling](./trip-planning) - Plan and optimize routes
- [Analytics](./analytics) - Track performance metrics
- [Billing](./billing) - Set up automated invoicing

## Video Tutorial

Watch our 5-minute setup tutorial: [Getting Started with VRS Translink](https://youtube.com/watch?v=example)

## Common Issues

### Can't add a vehicle?
Make sure you have admin privileges and all required fields are filled.

### Driver not receiving invitation?
Check the email address and spam folder. You can resend from **Drivers → Pending Invitations**.

### GPS not updating?
Ensure the tracking device is properly installed and has network connectivity.
