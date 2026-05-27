# Clear Energy Multi-App Take-Home

This repository is organized as a multi-app React Native workspace:

- `apps/customer` - Customer app (`My Orders`)
- `apps/driver` - Driver app (`Today's route`)
- `apps/admin` - Admin mobile app (`Pending Actions`)
- `packages/shared` - Shared code (types, API client, tokens, transforms, hooks, and screen UIs)

Support files from the brief:

- `mockups/customer_orders.html`
- `mockups/driver_trip.html`
- `mockups/admin_pending.html`
- `openapi.yaml`
- `mock-api.json`
- `assets/clear_energy_logo.png`

## Install

```bash
npm install
```

## Run each app

```bash
npm run start:customer
npm run start:driver
npm run start:admin
```

## Run mock backend

```bash
npm run mock-api
```

By default apps use `http://localhost:4000` and fall back to bundled `mock-api.json`.

To use another host on device:

```bash
$env:EXPO_PUBLIC_API_URL="http://192.168.x.x:4000"
```
