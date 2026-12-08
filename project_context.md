# Project Context

## Project
SwiftParcel Courier Booking & Tracking System (ITUE301 Set A)

## Workspace
- Frontend: `C:\Exam\frontend`
- Backend: `C:\Exam\backend`

## Implemented
- Vite/React frontend with login/sign-up, protected book and parcel pages, role-protected lazy AgentPanel, reusable ParcelCard, AuthContext, and API loading/filter/cancel behavior.
- Express/JWT/bcrypt backend with required REST resources and middleware.
- Mongoose Customer, Hub, and Parcel schemas; customer phone is required at sign-up and schema level.
- 60-second NodeCache for hubs with invalidation and `X-Cache`.
- Shared custom EventEmitter parcel-booked event and asynchronous notification listener.
- Seed script for three hubs.
- Refined the frontend visual system: responsive login landing/sign-in layout, branded active navigation, structured booking and pricing panels, parcel status cards, and loading/empty states.
- Added a public sign-up page connected to `POST /api/v1/auth/register`; it validates matching passwords and sends new customers to sign-in after registration.
- Added matching client/server email validation requiring a letter before `@`, plus a server-enforced sign-up password policy (8+ characters with uppercase, lowercase, a number, and a symbol); login continues to accept existing passwords.
- Added a guest-only route guard so authenticated users are redirected from sign-in/sign-up to the correct role landing page.
- Added an agent-only parcel queue and sequential status controls backed by `GET /api/v1/parcels/agent/queue` and `PATCH /api/v1/parcels/:id/status`.
- Verified the agent queue API access rules (401 unauthenticated, 403 customer, 200 agent), invalid status advances return 400, and the UI updates status from the API response.
- Verified the redesigned frontend production build and checked the booking page at mobile width without horizontal overflow.

## Environment
- Backend: `MONGO_URI`, `JWT_SECRET`, `PORT`
- Frontend: `VITE_API_URL`

## Repository Intent
The existing GitHub repository should be used if it already exists. Repository name intent: `itue301-exam-[roll-number]-[batch]`; batch supplied for this workspace: `a2`.
