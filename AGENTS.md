# Repository guidance

## Layout
- Frontend lives in `Client/` and uses React, TypeScript, Vite, and ESLint.
- Backend Maven project lives in `Server/rail-booking/` (capitalization is intentional).
- Backend source base package is `io.github.harshnnn.rail_booking`.
- Organize the modular monolith under `server/src/main/java/<base-package>/{shared,auth,catalog,inventory,booking,payment,notification}` as modules are added.
- Keep module boundaries clear and place shared infrastructure in `shared`.

## Stack
- Java 25 and Spring Boot 4.2.1 are the target stack.
- Spring MVC, Spring Data JPA, Spring Security, Jakarta Validation, Actuator, Micrometer, and Prometheus.
- PostgreSQL 16, Flyway, and Redis 7.
- JUnit Jupiter uses the version managed by Spring Boot 4. Testcontainers uses 2.x.
- Docker Compose provides local services. GitHub Actions runs CI.

## Spring Boot 4
- Use modular starters such as `spring-boot-starter-webmvc` and `spring-boot-starter-flyway`.
- Pair Flyway with `flyway-database-postgresql`.
- Use dedicated `*-test` starters for Spring test support.
- Jackson 3 APIs use the `tools.jackson` packages.
- `@AutoConfigureMockMvc` is in `org.springframework.boot.webmvc.test.autoconfigure`.
- Use `@MockitoBean` and `@MockitoSpyBean` instead of `@MockBean` and `@SpyBean`.
- Testcontainers 2.x modules are `testcontainers-postgresql` and `testcontainers-junit-jupiter`.

## Persistence and runtime
- Flyway owns the database schema. Set `spring.jpa.hibernate.ddl-auto=validate`.
- Never edit or rewrite an existing Flyway migration. Add a new migration for schema changes.
- Keep virtual threads enabled in application configuration.
- Treat configuration and secrets as environment-specific. Never commit credentials.

## Verification
- Run backend commands from `Server/rail-booking/`.
- Compile and run all backend tests with `./mvnw verify` (PowerShell: `./mvnw.cmd verify`).
- Run one backend test class with `./mvnw -Dtest=ClassName test` (PowerShell: `./mvnw.cmd -Dtest=ClassName test`).
- Run frontend checks from `Client/` with `npm run lint` and `npm run build`.
- Run frontend checks with `npm run lint && npm run build` in a POSIX shell, or `npm run lint; npm run build` in PowerShell.

## Change rules
- Prefer minimal, focused diffs and preserve established project conventions.
- Do not add dependencies unless the user requests them.
- Cap attempts to fix a failing command at three, then report the errors concisely.
- Do not inspect unrelated source files when the task limits inspection scope.
