# Rail Booking

Phase 1 is a narrow booking vertical slice. It provides Redis Lua segment holds with TTL, a PostgreSQL `run_berth_inventory` bitmask guard, idempotent booking confirmation with JSONB response replay, and a transactional outbox. Testcontainers integration coverage exercises the hold contention path with PostgreSQL 16 and Redis 7. Broader booking concurrency and authentication flows remain future work.

## Local development

Start PostgreSQL and Redis from the repository root:

```sh
docker compose up -d
```

Run the backend from its Maven project directory:

```sh
cd Server/rail-booking
./mvnw spring-boot:run
```

In another terminal, run the frontend from the repository root:

```sh
cd Client
npm ci
npm run dev
```

Run backend tests, including the explicitly named integration test:

```sh
cd Server/rail-booking
./mvnw -Dtest=SegmentBitmaskTest,BookingConcurrencyIT test
```

Run frontend checks:

```sh
cd Client
npm run lint
npm run build
```

Flyway applies the V1–V3 migrations automatically at startup. Maven Surefire sets `user.timezone=UTC` for PostgreSQL compatibility. `/api/v1/holds/**` and `/api/v1/bookings/**` are temporarily open while Phase 2 authentication login is pending.
