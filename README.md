# Rail Booking

A full-stack railway reservation platform focused on reliable booking workflows,
real-time availability, and high-concurrency ticket operations.

> **Status:** The Spring Boot backend foundation is currently under active development.
> The React frontend and most booking features have not yet been implemented.

## Overview

Rail Booking is being designed as a modular reservation system that includes train
search, seat inventory, passenger management, booking holds, PNR lookup,
cancellation, payment processing, and notifications.

The backend is built with Java 25 and Spring Boot, with PostgreSQL for persistent
data, Redis for fast and concurrent operations, and Flyway for database migrations.

## Current Technology Stack

| Area | Technology |
| --- | --- |
| Language | Java 25 |
| Backend | Spring Boot 4.2 |
| Database | PostgreSQL |
| Cache | Redis |
| ORM | Spring Data JPA |
| Database migrations | Flyway |
| Security | Spring Security |
| Validation | Spring Validation |
| Monitoring | Spring Actuator, Micrometer, Prometheus |
| Build tool | Maven |
| Testing | JUnit, Spring Test, Testcontainers |

## Project Structure

```text
Harsh/
├── Client/                    # Planned React + TypeScript frontend
├── Server/
│   └── rail-booking/
│       ├── src/
│       │   ├── main/
│       │   │   ├── java/      # Application source code
│       │   │   └── resources/ # Configuration and database migrations
│       │   └── test/
│       │       └── java/      # Unit and integration tests
│       ├── mvnw
│       ├── mvnw.cmd
│       └── pom.xml
├── code.txt                   # Initial project structure reference
└── README.md
```

## Planned Features

- Train and station search
- Route and schedule discovery
- Coach and seat availability
- Passenger and berth preferences
- Temporary booking holds
- RAC and waitlist handling
- PNR lookup
- Booking cancellation and refunds
- Payment processing
- Email and SMS notifications
- Authentication and role-based authorization
- Redis-backed concurrency control
- Prometheus metrics and health monitoring

## Prerequisites

Install the following tools before running the project:

- Java 25 or newer
- Maven 3.9+, or use the included Maven Wrapper
- PostgreSQL
- Redis
- Docker Desktop for Testcontainers
- Node.js 20+ and npm, for future frontend development

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Harsh
```

### 2. Start PostgreSQL and Redis

Create a PostgreSQL database, then make sure Redis is running locally.

Example local services:

```text
PostgreSQL: localhost:5432
Redis:      localhost:6379
```

### 3. Configure the Backend

Update [application.yaml](/Server/rail-booking/src/main/resources/application.yaml)
with your local database and Redis settings.

```yaml
spring:
  application:
    name: rail-booking

  datasource:
    url: jdbc:postgresql://localhost:5432/rail_booking
    username: rail_booking
    password: change-me

  data:
    redis:
      host: localhost
      port: 6379
```

Do not commit real passwords or production credentials.

### 4. Run the Backend

On Windows:

```powershell
cd Server\rail-booking
.\mvnw.cmd spring-boot:run
```

On macOS or Linux:

```bash
cd Server/rail-booking
./mvnw spring-boot:run
```

By default, Spring Boot will start on:

```text
http://localhost:8080
```

## Running Tests

On Windows:

```powershell
cd Server\rail-booking
.\mvnw.cmd test
```

On macOS or Linux:

```bash
cd Server/rail-booking
./mvnw test
```

Docker Desktop must be running for tests that use Testcontainers.

## Development Roadmap

- [ ] Create the PostgreSQL database schema and Flyway migrations
- [ ] Implement authentication and authorization
- [ ] Add train, station, route, and schedule APIs
- [ ] Build segment-based seat inventory
- [ ] Add Redis locking and booking hold operations
- [ ] Implement booking state transitions and PNR generation
- [ ] Add RAC and waitlist behavior
- [ ] Integrate payment and refund workflows
- [ ] Add notification services
- [ ] Build the React and TypeScript frontend
- [ ] Add Docker Compose support
- [ ] Configure CI/CD
- [ ] Add load and concurrency tests
- [ ] Prepare production deployment

## API Configuration

The backend is configured through Spring configuration properties. Common settings
include:

| Property | Description |
| --- | --- |
| `spring.application.name` | Application name |
| `spring.datasource.url` | PostgreSQL connection URL |
| `spring.datasource.username` | Database username |
| `spring.datasource.password` | Database password |
| `spring.data.redis.host` | Redis host |
| `spring.data.redis.port` | Redis port |

Environment-specific values should be supplied through environment variables or
Spring profiles instead of being written directly into source configuration.

## Contributing

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature
   ```

3. Make and test your changes.
4. Commit the changes:

   ```bash
   git commit -m "Add your feature"
   ```

5. Push the branch and open a pull request:

   ```bash
   git push origin feature/your-feature
   ```

## Author

**Harsh**

- GitHub: [@harshnnn](https://github.com/harshnnn)

## License

No license has been added yet. Add an appropriate license before publishing or
sharing the project publicly.
