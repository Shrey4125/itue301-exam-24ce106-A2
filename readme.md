# SwiftParcel Courier Booking & Tracking System

## Run
### Backend
1. Start MongoDB locally or provide an Atlas URI.
2. Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI`, `JWT_SECRET`, and `PORT`.
3. Run `cd backend && npm install && npm run seed && npm start`.
4. The backend starts with `node server.js` or `npm start` on `http://localhost:5000`.

### Frontend
1. Copy `frontend/.env.example` to `frontend/.env`.
2. Run `cd frontend && npm install && npm run dev`.
3. New customers can create an account at `/signup`; existing customers can sign in at `/`.

Create an agent account through sign-up, then set its `role` to `"agent"` directly in MongoDB; the register endpoint always creates `customer` accounts. Agents can open `/agent` to review the parcel queue and advance each parcel one step through its delivery statuses.

The agent queue uses `GET /api/v1/parcels/agent/queue`. Status changes use `PATCH /api/v1/parcels/:id/status` with the next allowed status in the request body. Both actions require an agent JWT.

Sign-up and login validate email format and require at least one letter before `@`. Sign-up passwords must be at least 8 characters with uppercase, lowercase, a number, and a symbol. Passwords are bcrypt-hashed before storage; login checks the submitted password against the stored hash.

## MongoDB Connection and Schemas

Install and start MongoDB locally, or create an Atlas database. Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI` to the connection URI for the `swiftparcel` database. The backend loads this value with `dotenv` and connects through `mongoose.connect()` before it starts listening on `PORT`. Keep `.env` local and untracked.

The Mongoose models are in `backend/models/`:

- `Customer`: required name and phone, unique lowercase validated email, password excluded from normal queries, and a role enum.
- `Hub`: required name, city, and six-digit pincode, with an operational flag.
- `Parcel`: customer and hub references, validated weight and service/status enums, a unique tracking ID, and a non-negative charge.

All three schemas use timestamps. Parcels also have a `{ customerId: 1, createdAt: -1 }` index for a customer's newest-first parcel list. Run `npm run seed` from `backend` to add three sample hubs; the seed script replaces the existing hub records.

## Richardson Maturity Model
The API reaches Level 2: it uses resource-oriented REST endpoints and standard HTTP methods/status codes. It does not add HATEOAS links, so it remains below Level 3.

## Main JS Bundle and Lazy Loading
Run `npm run build` in `frontend`. Vite produces a separate chunk for `AgentPanel` when `/agent` is visited.

| Build | Main JS bundle |
|---|---|
| Before lazy loading | 265.07 kB |
| After lazy loading | 275.04 kB (main); 4.81 kB separate `AgentPanel` chunk |

Capture and include screenshots of the build chunk and Slow 3G DevTools Network request for submission.

## Hub Cache Measurements
Use Postman, first GET `/api/v1/hubs` for 3 MISS results, then 3 HIT results. Add `X-Cache` observations.

| Request | MISS response time (ms) | HIT response time (ms) |
|---|---:|---:|
| 1 |  |  |
| 2 |  |  |
| 3 |  |  |
| Average |  |  |

HIT responses should normally be faster because hubs are read from `node-cache` instead of MongoDB.

## Database Error Evidence
The global error handler maps duplicate email/code 11000 to HTTP 409, Mongoose validation to HTTP 400 with message lists, and CastError/invalid ObjectIds to HTTP 400.

## Scaling Analysis
With three backend instances behind a load balancer, `node-cache` is instance-local: each instance has a different cache, misses and hub invalidations are inconsistent across instances. Replace it with shared Redis for one TTL cache and cache invalidation. The in-process `EventEmitter` is also lost across processes and cannot guarantee delivery. Replace it with a durable broker such as RabbitMQ or Kafka, plus a worker or notification service. Stateless API design should keep process-local state out of backend instances and persist shared coordination externally.
