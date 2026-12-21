# Karma Operations API

Spring Boot 3.4.2 backend foundation for the Karma Electrical & Lighting operations dashboard.

## Requirements
- JDK 17 or newer
- Maven 3.9+
- PostgreSQL 14+

## Local setup
1. Create a PostgreSQL database named `karma_operations`.
2. Set environment variables:
   - `DB_USERNAME`
   - `DB_PASSWORD`
   - optionally `DATABASE_URL` (JDBC URL, e.g. `jdbc:postgresql://localhost:5432/karma_operations`)
3. Run from this folder:
   ```bash
   mvn spring-boot:run
   ```
4. Verify: `GET http://localhost:8080/api/health`

## Security status
- Spring Security is enabled; routes other than health require authentication.
- BCrypt password encoder is configured for future staff-account creation.
- HTTP Basic is a temporary development gate, not the final staff login experience.
- Do not expose this API publicly until persistent staff accounts, role-based authorization, HTTPS, CORS allow-listing, rate limiting and audit logging are implemented.
- Never commit production database credentials or passwords.

## Next implementation phase
Add persistent staff accounts (ADMIN and TECHNICIAN), secure login/session or token handling, service-job APIs, inventory APIs, and a transactional stock movement ledger.