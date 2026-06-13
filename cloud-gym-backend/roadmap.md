# Cloud Gym — Project Roadmap & Task Tracker
> Stack: Node.js + Express 5 + Prisma 7 + PostgreSQL + React (Vite) + Mantine UI  
> Pace: 1hr/weekday · 4hr/weekend  
> Status: ~15% complete — core session + booking backend done, basic frontend up

---

## Project Context (for AI assistants)

**What are we building?**  
Cloud Gym — a gym session management SaaS. Gym admins create sessions with capacity limits. Members browse available sessions, book slots, and manage their bookings. Eventually: auth, payments (pay-per-use), trainer profiles, attendance tracking.

**Current state (already done):**
- Express 5 app with CORS, JSON middleware
- Prisma 7 + PostgreSQL with PrismaPg adapter
- `GymSession` model: id, title, trainerName, startTime, endTime, capacity
- `Booking` model: id, userId (hardcoded "user-101"), sessionId — unique constraint
- `POST /sessions` — create session
- `GET /sessions` — list upcoming sessions with availableSlots calculated
- `POST /bookings` — book a session (capacity check + duplicate check)
- `GET /bookings?userId=` — get user's bookings
- Zod validation middleware on all routes
- Custom `ApiError` + `asyncHandler` utilities
- React + Vite frontend with Mantine UI + TanStack Query
- SessionPage — lists sessions in a grid using SessionCard
- MyBookingsPage — skeleton exists
- AppRouter — `/sessions` and `/bookings` routes

**Known issues / gaps in current code:**
- `userId` is hardcoded as `"user-101"` in booking.service.js — no real auth yet
- `PrismaClient` is instantiated separately in each service file — should be a shared singleton
- Schema missing `url` in datasource db block (probably in .env only, fine)
- No admin routes — session creation has no access control
- AppError is referenced in booking.service.js but never imported
- Frontend MyBookingsPage is likely a stub
- No cancel booking endpoint
- No delete session endpoint

**Tech stack:**
- Backend: Node.js ESM, Express 5, Prisma 7, Zod, pg adapter
- Frontend: React 18, Vite, TypeScript, Mantine v7, TanStack Query v5
- DB: PostgreSQL

**Prompt template for new AI sessions:**
```
I am building Cloud Gym — a gym session management app.
Backend: Node.js + Express 5 + Prisma 7 + PostgreSQL.
Frontend: React + Vite + TypeScript + Mantine UI + TanStack Query.

Current models: GymSession (id, title, trainerName, startTime, endTime, capacity) 
and Booking (id, userId, sessionId).

Routes done: POST /sessions, GET /sessions, POST /bookings, GET /bookings?userId=
Known issue: userId hardcoded as "user-101", no auth yet.

Current task: [DESCRIBE WHAT YOU NEED]
Relevant code: [PASTE FILE]
```

---

## What's Done ✅

### Backend
- [x] Project setup (ESM, Express 5, nodemon)
- [x] PostgreSQL connection via Prisma + PrismaPg adapter
- [x] Prisma schema: GymSession + Booking models
- [x] Migrations: init + add_booking
- [x] `createSession` service
- [x] `getSessions` service (upcoming only, with availableSlots)
- [x] `createBooking` service (capacity check + duplicate check)
- [x] `getBookings` service (by userId)
- [x] Session routes + controller
- [x] Booking routes + controller
- [x] Zod validation middleware
- [x] Error middleware
- [x] `ApiError` + `asyncHandler` utils

### Frontend
- [x] Vite + React + TypeScript setup
- [x] Mantine UI + TanStack Query configured
- [x] AppLayout with navbar
- [x] AppRouter (`/sessions`, `/bookings`)
- [x] SessionPage — lists sessions
- [x] SessionCard component
- [x] Session + Booking TypeScript types
- [x] `session.service.ts` — getSessions API call
- [x] `booking.service.ts` — skeleton
- [x] EmptyState + LoadingState common components

---

## Phase 1 — Fix Current Issues (Week 1)
**Goal:** Clean up existing code before adding features. No new features, just make what exists solid.

### Backend Fixes

- [ ] **Create shared Prisma singleton** — `src/lib/prisma.js`  
  Both service files instantiate their own PrismaClient. Extract to one shared instance.
  ```js
  // src/lib/prisma.js
  import { PrismaClient } from "@prisma/client";
  import { PrismaPg } from "@prisma/adapter-pg";
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
  export const prisma = new PrismaClient({ adapter });
  ```
  Then import `{ prisma }` in both services instead of creating new instances.

- [ ] **Fix AppError import in booking.service.js**  
  `AppError` is used but never imported. Add: `import AppError from "../utils/ApiError.js";`

- [ ] **Add `DELETE /bookings/:id`** — cancel a booking  
  Check booking belongs to the requesting userId before deleting.

- [ ] **Add `DELETE /sessions/:id`** — delete a session (admin only for now, no auth check yet)

- [ ] **Add `GET /sessions/:id`** — get single session detail with booking count

### Frontend Fixes

- [ ] **Complete MyBookingsPage**  
  Currently a stub. Should call `getBookings("user-101")` via TanStack Query and display booking cards.

- [ ] **Complete booking.service.ts**  
  Add `createBooking(sessionId)` and `getBookings(userId)` API calls.

- [ ] **Wire up Book button in SessionCard**  
  SessionCard likely shows session info but the Book button (if any) isn't connected. Hook it up to `createBooking`.

- [ ] **Show success/error toast on booking**  
  Use Mantine's `notifications` package — `npm install @mantine/notifications`

- [ ] **Invalidate sessions query after booking**  
  After successful booking, call `queryClient.invalidateQueries(["sessions"])` so availableSlots updates.

---

## Phase 2 — Auth (Weeks 2–3)
**Goal:** Real users, real login. Replace hardcoded "user-101".

### Backend

- [ ] Add `User` model to Prisma schema:
  ```prisma
  model User {
    id           String    @id @default(cuid())
    email        String    @unique
    passwordHash String
    name         String?
    role         Role      @default(MEMBER)
    createdAt    DateTime  @default(now())
    bookings     Booking[]
  }
  enum Role { MEMBER ADMIN }
  ```
- [ ] Add `userId` relation to `Booking` model (replace String with User relation)
- [ ] Run `prisma migrate dev --name add_users`
- [ ] Install: `npm install bcrypt jsonwebtoken`
- [ ] `src/lib/jwt.js` — `signToken(payload)` and `verifyToken(token)`
- [ ] `POST /auth/register` — hash password, create user, return JWT
- [ ] `POST /auth/login` — verify password, return JWT
- [ ] `src/middleware/auth.middleware.js` — extract JWT from `Authorization: Bearer`, attach `req.user`
- [ ] Protect `POST /sessions` with auth middleware + ADMIN role check
- [ ] Protect `POST /bookings` — use `req.user.id` instead of hardcoded userId
- [ ] Protect `GET /bookings` — return bookings for `req.user.id`
- [ ] Protect `DELETE /bookings/:id` — verify ownership

### Frontend

- [ ] Auth context — `src/context/AuthContext.tsx` storing JWT + user info
- [ ] `POST /auth/register` and `POST /auth/login` API calls in `src/services/auth.service.ts`
- [ ] LoginPage — email + password form, store JWT in localStorage on success
- [ ] RegisterPage — name + email + password form
- [ ] Add auth routes to AppRouter: `/login`, `/register`
- [ ] Protected route wrapper — redirect to `/login` if no token
- [ ] Axios interceptor — attach JWT to every request header
- [ ] Logout button in navbar — clear localStorage, redirect to login
- [ ] Show user name in navbar after login

---

## Phase 3 — Admin Panel (Week 4)
**Goal:** Admin can create/manage sessions from the UI (currently only via Postman)

### Backend
- [ ] `GET /sessions/all` — admin route, returns ALL sessions including past ones
- [ ] `PATCH /sessions/:id` — update session details
- [ ] Verify ADMIN role on create/update/delete session routes

### Frontend
- [ ] `/admin` route (only accessible if `user.role === "ADMIN"`)
- [ ] Admin Sessions page — list all sessions including past
- [ ] Create Session form — title, trainerName, startTime, endTime, capacity
- [ ] Edit Session modal
- [ ] Delete Session button with confirmation dialog
- [ ] Session attendees list — who booked a specific session

---

## Phase 4 — Payments / Pay-Per-Use (Weeks 5–6)
**Goal:** Members pay per session booking. Razorpay integration.

### Schema additions
```prisma
model Payment {
  id                  String   @id @default(cuid())
  userId              String
  bookingId           String   @unique
  razorpayOrderId     String
  razorpayPaymentId   String?
  amount              Int      // in paise (₹100 = 10000)
  status              PaymentStatus @default(PENDING)
  createdAt           DateTime @default(now())
  user                User     @relation(fields: [userId], references: [id])
  booking             Booking  @relation(fields: [bookingId], references: [id])
}
enum PaymentStatus { PENDING SUCCESS FAILED REFUNDED }
```

Add `price` field to GymSession (cost per booking in paise).

### Backend
- [ ] Add `price` to GymSession schema + migration
- [ ] Install Razorpay SDK: `npm install razorpay`
- [ ] `POST /payments/create-order` — create Razorpay order, return orderId to frontend
- [ ] `POST /payments/verify` — verify payment signature (HMAC), mark booking as paid
- [ ] Booking creation flow: create order → payment → then create booking
- [ ] `GET /payments/history` — user's payment history

### Frontend
- [ ] Add Razorpay script to `index.html`
- [ ] On "Book" click: call create-order → open Razorpay checkout → on success call verify
- [ ] Show session price on SessionCard
- [ ] Payment history page

---

## Phase 5 — Polish & Deploy (Week 7)
**Goal:** Production ready, deployed

### Backend
- [ ] Rate limiting: `npm install express-rate-limit`
- [ ] Helmet for security headers: `npm install helmet`
- [ ] Request logging: `npm install morgan`
- [ ] Health check endpoint: `GET /health`
- [ ] Environment validation on startup (check required env vars exist)
- [ ] Deploy to Railway — connect GitHub, add PostgreSQL plugin, set env vars

### Frontend
- [ ] Mobile responsive pass on all pages
- [ ] Loading skeletons for session cards (Mantine Skeleton component)
- [ ] Error boundaries
- [ ] Empty states for all pages
- [ ] Deploy to Vercel — connect repo, set `VITE_API_BASE_URL`

### Testing
- [ ] Test all API endpoints with Postman collection (export and commit to repo)
- [ ] Manual E2E test: register → login → browse sessions → book → pay → view booking → cancel

---

## Phase 6 — Growth Features (Post-launch)
Nice-to-haves once the core is live. Prioritize based on user feedback.

- [ ] Email confirmation on booking (Nodemailer + Gmail SMTP)
- [ ] Waitlist for fully booked sessions
- [ ] Recurring sessions (weekly yoga every Monday)
- [ ] Trainer profiles page
- [ ] Session categories/tags (Yoga, HIIT, Strength, Cardio)
- [ ] Member attendance history + stats ("You've attended 12 sessions this month")
- [ ] QR code check-in at gym
- [ ] Admin dashboard — revenue, most popular sessions, booking trends
- [ ] Mobile app (React Native, reuse your API)

---

## Code Conventions & Examples

Any AI assistant must follow these exact patterns. Do not deviate.

### Controller Pattern
```js
import * as sessionService from "../services/session.service.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createSession = asyncHandler(async (req, res) => {
  const session = await sessionService.createSession(req.body);
  return res.status(201).json(session);
});

export const getSessions = asyncHandler(async (req, res) => {
  const sessions = await sessionService.getSessions();
  return res.status(200).json(sessions);
});
```
- Always use `asyncHandler` wrapper — no raw try/catch in controllers
- Controller calls service, returns JSON directly — no business logic in controller
- `201` for creates, `200` for reads, `204` for deletes

### Error Handling
```js
// middleware/error.middleware.js
const errorMiddleware = (error, req, res, next) => {
  console.error(error);
  const statusCode = error.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: error.message || "Internal Server Error",
  });
};
export default errorMiddleware;
```
Error response shape is always:
```json
{ "success": false, "message": "..." }
```
Throw errors in services like:
```js
throw new AppError("Session not found", 404);
throw new AppError("Session is fully booked", 409);
```

### Validation Pattern (Zod)
```js
import { z } from "zod";

export const createSessionSchema = z.object({
  title: z.string().min(1, "Title is required"),
  trainerName: z.string().optional(),
  startTime: z.string().datetime(),
  endTime: z.string().datetime(),
  capacity: z.number().positive("Capacity must be greater than 0"),
});
```
- One schema file per domain: `session.validation.js`, `booking.validation.js`, `auth.validation.js`
- Schemas are named `create{Entity}Schema`, `update{Entity}Schema`
- Validation middleware sits before controller in route definition

### AppError
```js
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}
export default AppError;
```

### Folder Structure Convention
```
src/
  controllers/     one file per domain (session, booking, auth, payment)
  services/        one file per domain — all business logic lives here
  routes/          one file per domain
  middleware/      auth.middleware.js, validate.middleware.js, error.middleware.js
  validations/     one file per domain
  lib/             shared singletons (prisma.js, jwt.js, razorpay.js)
  utils/           ApiError.js, asyncHandler.js
```
New feature = new files in each layer. Never put logic in routes or controllers.

### Prisma Singleton (to be added — Phase 1 fix)
```js
// src/lib/prisma.js
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
export const prisma = new PrismaClient({ adapter });
```
Import as: `import { prisma } from "../lib/prisma.js";`
Never instantiate `new PrismaClient()` anywhere else.

---

## API Reference

```
POST   /auth/register
POST   /auth/login

GET    /sessions                  upcoming sessions with availableSlots
GET    /sessions/:id              single session detail
POST   /sessions                  (ADMIN) create session
PATCH  /sessions/:id              (ADMIN) update session
DELETE /sessions/:id              (ADMIN) delete session
GET    /sessions/all              (ADMIN) all sessions including past

POST   /bookings                  book a session (auth required)
GET    /bookings                  my bookings (auth required)
DELETE /bookings/:id              cancel booking (auth required, own booking only)

POST   /payments/create-order     create Razorpay order
POST   /payments/verify           verify payment + confirm booking
GET    /payments/history          my payment history

GET    /health
```

---

## DB Schema (current + planned)

```prisma
model User {
  id           String    @id @default(cuid())
  email        String    @unique
  passwordHash String
  name         String?
  role         Role      @default(MEMBER)
  createdAt    DateTime  @default(now())
  bookings     Booking[]
  payments     Payment[]
}

model GymSession {
  id          String    @id @default(cuid())
  title       String
  trainerName String?
  startTime   DateTime
  endTime     DateTime
  capacity    Int
  price       Int       @default(0)  // in paise
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
  bookings    Booking[]
}

model Booking {
  id        String   @id @default(cuid())
  userId    String
  sessionId String
  createdAt DateTime @default(now())
  user      User       @relation(fields: [userId], references: [id])
  session   GymSession @relation(fields: [sessionId], references: [id])
  payment   Payment?
  @@unique([userId, sessionId])
}

model Payment {
  id                String        @id @default(cuid())
  userId            String
  bookingId         String        @unique
  razorpayOrderId   String
  razorpayPaymentId String?
  amount            Int
  status            PaymentStatus @default(PENDING)
  createdAt         DateTime      @default(now())
  user              User          @relation(fields: [userId], references: [id])
  booking           Booking       @relation(fields: [bookingId], references: [id])
}

enum Role          { MEMBER ADMIN }
enum PaymentStatus { PENDING SUCCESS FAILED REFUNDED }
```

---

*Generated for Alay Shah — Mumbai | June 2026*
*Cloud Gym codebase reviewed: session.service.js, booking.service.js, schema.prisma, app.js, SessionPage.tsx, AppRouter.tsx*