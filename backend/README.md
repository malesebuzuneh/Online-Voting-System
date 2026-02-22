# Online Voting System - Laravel Backend

Secure, scalable backend API for an online voting system built with Laravel 12, featuring JWT authentication via Sanctum, role-based access control, and comprehensive audit logging.

## Features

- Laravel Sanctum authentication
- Role-based access (Admin/Voter)
- Secure password hashing with bcrypt
- One vote per voter per election
- Real-time vote counting
- Audit logging
- Election time window validation
- SQL injection prevention via Eloquent ORM

## Tech Stack

- PHP 8.2+
- Laravel 12
- MySQL/SQLite
- Laravel Sanctum for API authentication

## Installation

1. Install dependencies:
```bash
composer install
```

2. Configure environment:
```bash
cp .env.example .env
php artisan key:generate
```

3. Update `.env` with your database credentials:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=voting_system
DB_USERNAME=root
DB_PASSWORD=your_password
```

4. Run migrations:
```bash
php artisan migrate
```

5. Start the development server:
```bash
php artisan serve
```

The API will be available at `http://localhost:8000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user (admin/voter)
- `POST /api/auth/login` - Login and get token
- `POST /api/auth/logout` - Logout (requires auth)
- `GET /api/user` - Get authenticated user

### Elections (Admin only for POST)
- `GET /api/elections` - List all elections
- `GET /api/elections/{id}` - Get election details
- `POST /api/elections` - Create election (Admin)
- `POST /api/elections/{id}/candidates` - Add candidate (Admin)
- `POST /api/elections/{id}/voters` - Assign eligible voters (Admin)

### Voting
- `POST /api/votes` - Cast vote
- `GET /api/votes/status/{election_id}` - Check if voted

### Results
- `GET /api/results/{election_id}` - Get election results
- `GET /api/results/{election_id}/export` - Export results as JSON

## Example Usage

### 1. Register Admin
```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "admin123",
    "role": "admin"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123"
  }'
```

Response:
```json
{
  "message": "Login successful",
  "token": "1|abc123...",
  "user": {
    "id": 1,
    "name": "Admin User",
    "email": "admin@example.com",
    "role": "admin"
  }
}
```

### 3. Create Election (use token from login)
```bash
curl -X POST http://localhost:8000/api/elections \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Presidential Election 2024",
    "description": "National presidential election",
    "start_date": "2024-11-01 00:00:00",
    "end_date": "2024-11-30 23:59:59"
  }'
```

### 4. Add Candidate
```bash
curl -X POST http://localhost:8000/api/elections/1/candidates \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "party": "Democratic Party",
    "description": "Experienced leader"
  }'
```

### 5. Assign Voters
```bash
curl -X POST http://localhost:8000/api/elections/1/voters \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "voter_ids": [2, 3, 4]
  }'
```

### 6. Cast Vote (as voter)
```bash
curl -X POST http://localhost:8000/api/votes \
  -H "Authorization: Bearer VOTER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "election_id": 1,
    "candidate_id": 1
  }'
```

### 7. Get Results
```bash
curl -X GET http://localhost:8000/api/results/1 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Database Schema

### Tables
- `users` - User accounts (admin/voter)
- `elections` - Election details
- `candidates` - Candidates per election
- `eligible_voters` - Voter eligibility per election
- `votes` - Cast votes (unique per voter per election)
- `logs` - Audit trail

## Security Features

- Password hashing with bcrypt
- Sanctum token authentication
- Role-based authorization
- SQL injection prevention via Eloquent ORM
- Election time window validation
- Duplicate vote prevention
- Comprehensive audit logging

## Testing

Run tests:
```bash
php artisan test
```

## License

MIT
