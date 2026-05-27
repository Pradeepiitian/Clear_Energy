# Clear Energy — React Native (3 screens)

Expo app with **Admin Pending**, **Customer Orders**, and **Driver Trip** screens. UI follows the take-home HTML mockups; data comes from **`mock-api.json`** (bundled fallback) or **`json-server`** per **`openapi.yaml`**.

## Support materials (in this repo)

| File | Purpose |
| --- | --- |
| `mockups/customer_orders.html` | Visual reference — Customer "My Orders" |
| `mockups/driver_trip.html` | Visual reference — Driver "Today's route" |
| `mockups/admin_pending.html` | Visual reference — Admin "Pending Actions" |
| `openapi.yaml` | API shape: `GET /orders`, `GET /trips`, `GET /pending-actions` |
| `mock-api.json` | Mock backend data |
| `assets/clear_energy_logo.png` | Brand logo |

## Quick start

### 1. App

```bash
npm install
npx expo start
```

Open the home screen → pick Admin, Customer, or Driver.

### 2. Mock backend (optional)

```bash
npm run mock-api
```

Endpoints (see `openapi.yaml`):

- `GET http://localhost:4000/orders?customerId=c-001`
- `GET http://localhost:4000/trips?driverId=d-101`
- `GET http://localhost:4000/pending-actions?adminId=a-201`

The app tries `http://localhost:4000` first, then falls back to bundled `mock-api.json`.

**Physical device:** set your machine IP:

```bash
# Windows PowerShell
$env:EXPO_PUBLIC_API_URL="http://192.168.x.x:4000"
npx expo start
```

### 3. Design reference

Open `mockups/*.html` in a browser to compare layout and colors.

## API mapping

| Screen | Endpoint | IDs |
| --- | --- | --- |
| Customer Orders | `/orders?customerId=` | `c-001` |
| Driver Trip | `/trips?driverId=` | `d-101` |
| Admin Pending | `/pending-actions?adminId=` | `a-201` |

## Project structure

- `src/api/client.ts` — fetch + bundled fallback
- `src/data/transforms.ts` — API → UI (labels, grouping, SLA)
- `src/screens/` — screen components
- `mock-api.json` — source of truth for mock data
