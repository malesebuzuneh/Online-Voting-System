# 🗳️ Online Voting System

A secure, full-stack online voting system built with Laravel (Backend) and Next.js (Frontend).

## 🚀 Features

### Core Functionality
- ✅ User authentication (JWT-based with Laravel Sanctum)
- ✅ Role-based access control (Admin/Voter)
- ✅ Election management (Create, manage, monitor)
- ✅ Candidate management
- ✅ Secure voting system (one vote per voter per election)
- ✅ Real-time results with visual analytics
- ✅ Comprehensive audit logging
- ✅ User management

### Admin Features
- Create and manage elections
- Add candidates to elections
- Assign eligible voters
- View real-time statistics
- Monitor vote counts
- User management dashboard
- Export results

### Voter Features
- View available elections
- Cast votes securely
- View election results
- Check voting status

## 🛠️ Tech Stack

### Backend
- **Framework:** Laravel 12
- **Database:** MySQL/SQLite
- **Authentication:** Laravel Sanctum (JWT)
- **Language:** PHP 8.2+

### Frontend
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **HTTP Client:** Axios
- **State Management:** React Context

## 📋 Prerequisites

- PHP 8.2 or higher
- Composer
- Node.js 18+ and npm
- MySQL (or SQLite for development)
- Git

## 🔧 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/malesebuzuneh/Online-Voting-System.git
cd Online-Voting-System
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
composer install

# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Configure database in .env file
# DB_CONNECTION=mysql
# DB_HOST=127.0.0.1
# DB_PORT=3306
# DB_DATABASE=voting_system
# DB_USERNAME=root
# DB_PASSWORD=your_password

# Run migrations
php artisan migrate

# Publish Sanctum configuration
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"

# Start the server
php artisan serve
```

Backend will run on: http://localhost:8000

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Environment is already configured in .env.local
# NEXT_PUBLIC_API_URL=http://localhost:8000/api

# Start development server
npm run dev
```

Frontend will run on: http://localhost:3000

## 👥 Default Accounts

### Admin Account
```
Email: melese@gmail.com
Password: 12345678
```

### Voter Account
```
Email: voter@gmail.com
Password: 12345678
```

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Election Endpoints
- `GET /api/elections` - Get all elections
- `GET /api/elections/{id}` - Get election details
- `POST /api/elections` - Create election (Admin)
- `POST /api/elections/{id}/candidates` - Add candidate (Admin)
- `POST /api/elections/{id}/voters` - Assign voters (Admin)

### Voting Endpoints
- `POST /api/votes` - Cast vote
- `GET /api/votes/status/{election_id}` - Check vote status

### Results Endpoints
- `GET /api/results/{election_id}` - Get election results
- `GET /api/results/{election_id}/export` - Export results

### User Management Endpoints
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/voters` - Get all voters (Admin)

## 🗄️ Database Schema

### Tables
- `users` - User accounts (admin/voter)
- `elections` - Election details
- `candidates` - Candidates per election
- `votes` - Cast votes (unique constraint)
- `eligible_voters` - Voter eligibility
- `logs` - Audit trail
- `personal_access_tokens` - Sanctum tokens

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication (Laravel Sanctum)
- Role-based access control
- SQL injection prevention (Eloquent ORM)
- CORS protection
- Duplicate vote prevention (database constraints)
- Election time window validation
- Comprehensive audit logging

## 📱 Pages

### Public Pages
- `/login` - User login
- `/register` - User registration

### Admin Pages
- `/admin/dashboard` - Admin dashboard with statistics
- `/admin/create-election` - Create new election
- `/admin/election/[id]` - Manage election and candidates

### Voter Pages
- `/voter/dashboard` - View available elections
- `/voter/vote/[id]` - Cast vote

### Shared Pages
- `/results/[id]` - View election results

## 🧪 Testing

### Backend Tests
```bash
cd backend
php artisan test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 📦 Production Deployment

### Backend
1. Set `APP_ENV=production` in `.env`
2. Set `APP_DEBUG=false`
3. Configure production database
4. Run `php artisan config:cache`
5. Run `php artisan route:cache`
6. Set up proper web server (Apache/Nginx)

### Frontend
```bash
cd frontend
npm run build
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Melese Buzuneh**
- GitHub: [@malesebuzuneh](https://github.com/malesebuzuneh)

## 🙏 Acknowledgments

- Laravel Framework
- Next.js Framework
- Tailwind CSS
- All contributors and supporters

## 📞 Support

For issues and questions:
- Open an issue on GitHub
- Check the documentation in `/backend/README.md` and `/frontend/README.md`

---

**Built with ❤️ using Laravel and Next.js**
