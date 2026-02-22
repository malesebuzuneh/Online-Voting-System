# API Testing Guide

## Quick Test Commands

### 1. Health Check
```bash
curl http://localhost:8000/api/user
```

### 2. Register Admin
```bash
curl -X POST http://localhost:8000/api/auth/register -H "Content-Type: application/json" -d "{\"name\":\"Admin User\",\"email\":\"admin@test.com\",\"password\":\"admin123\",\"role\":\"admin\"}"
```

### 3. Register Voter
```bash
curl -X POST http://localhost:8000/api/auth/register -H "Content-Type: application/json" -d "{\"name\":\"Voter One\",\"email\":\"voter1@test.com\",\"password\":\"voter123\",\"role\":\"voter\"}"
```

### 4. Login as Admin
```bash
curl -X POST http://localhost:8000/api/auth/login -H "Content-Type: application/json" -d "{\"email\":\"admin@test.com\",\"password\":\"admin123\"}"
```

Save the token from the response and use it in subsequent requests.

### 5. Create Election (replace YOUR_TOKEN)
```bash
curl -X POST http://localhost:8000/api/elections -H "Authorization: Bearer YOUR_TOKEN" -H "Content-Type: application/json" -d "{\"title\":\"Test Election 2024\",\"description\":\"Test election\",\"start_date\":\"2024-01-01 00:00:00\",\"end_date\":\"2024-12-31 23:59:59\"}"
```

### 6. Add Candidates
```bash
curl -X POST http://localhost:8000/api/elections/1/candidates -H "Authorization: Bearer YOUR_TOKEN" -H "Content-Type: application/json" -d "{\"name\":\"Candidate A\",\"party\":\"Party A\"}"

curl -X POST http://localhost:8000/api/elections/1/candidates -H "Authorization: Bearer YOUR_TOKEN" -H "Content-Type: application/json" -d "{\"name\":\"Candidate B\",\"party\":\"Party B\"}"
```

### 7. Assign Voters (voter_id = 2 from step 3)
```bash
curl -X POST http://localhost:8000/api/elections/1/voters -H "Authorization: Bearer YOUR_TOKEN" -H "Content-Type: application/json" -d "{\"voter_ids\":[2]}"
```

### 8. Login as Voter
```bash
curl -X POST http://localhost:8000/api/auth/login -H "Content-Type: application/json" -d "{\"email\":\"voter1@test.com\",\"password\":\"voter123\"}"
```

### 9. Cast Vote (use voter token)
```bash
curl -X POST http://localhost:8000/api/votes -H "Authorization: Bearer VOTER_TOKEN" -H "Content-Type: application/json" -d "{\"election_id\":1,\"candidate_id\":1}"
```

### 10. View Results
```bash
curl -X GET http://localhost:8000/api/results/1 -H "Authorization: Bearer YOUR_TOKEN"
```

## Using Postman or Thunder Client

Import these as a collection:
- Base URL: `http://localhost:8000/api`
- Add `Authorization: Bearer {token}` header for protected routes
- Set `Content-Type: application/json` for POST requests
