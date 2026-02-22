# Online Voting System - Frontend

Modern, responsive frontend built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- User authentication (Login/Register)
- Role-based dashboards (Admin/Voter)
- Admin: Create elections, add candidates, manage elections
- Voter: View elections, cast votes, view results
- Real-time results with visual progress bars
- Responsive design with Tailwind CSS
- Type-safe with TypeScript

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Axios for API calls
- React Context for state management

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment:
The `.env.local` file is already configured to connect to the Laravel backend at `http://localhost:8000/api`

3. Start development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Project Structure

```
frontend/
├── app/
│   ├── admin/
│   │   ├── dashboard/          # Admin dashboard
│   │   ├── create-election/    # Create new election
│   │   └── election/[id]/      # Manage election
│   ├── voter/
│   │   ├── dashboard/          # Voter dashboard
│   │   └── vote/[id]/          # Cast vote
│   ├── results/[id]/           # View results
│   ├── login/                  # Login page
│   ├── register/               # Register page
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home page (redirects)
│   └── globals.css             # Global styles
├── components/
│   └── Navbar.tsx              # Navigation bar
├── context/
│   └── AuthContext.tsx         # Authentication context
├── lib/
│   └── api.ts                  # API service layer
└── public/                     # Static assets
```

## User Flows

### Admin Flow
1. Register/Login as admin
2. Create election with title, description, dates
3. Add candidates to election
4. View results in real-time

### Voter Flow
1. Register/Login as voter
2. View available elections
3. Cast vote for a candidate
4. View election results

## API Integration

The frontend connects to the Laravel backend API:
- Base URL: `http://localhost:8000/api`
- Authentication: Bearer token (stored in localStorage)
- All API calls are in `lib/api.ts`

## Pages

### Public Pages
- `/login` - User login
- `/register` - User registration

### Admin Pages (Protected)
- `/admin/dashboard` - View all elections
- `/admin/create-election` - Create new election
- `/admin/election/[id]` - Manage election & add candidates

### Voter Pages (Protected)
- `/voter/dashboard` - View available elections
- `/voter/vote/[id]` - Cast vote

### Shared Pages (Protected)
- `/results/[id]` - View election results

## Features

### Authentication
- JWT token-based authentication
- Role-based access control
- Persistent login (localStorage)
- Auto-redirect based on role

### Admin Features
- Create elections with start/end dates
- Add multiple candidates
- View election statistics
- Real-time vote counting

### Voter Features
- View active elections
- Cast one vote per election
- Duplicate vote prevention
- View results

### Results Display
- Visual progress bars
- Percentage breakdown
- Vote counts
- Ranked by votes

## Styling

- Tailwind CSS for utility-first styling
- Responsive design (mobile-first)
- Clean, modern UI
- Consistent color scheme (blue primary)

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm build

# Start production server
npm start
```

## Environment Variables

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## Notes

- Make sure the Laravel backend is running on port 8000
- The frontend runs on port 3000
- CORS is handled by the Laravel backend
- Tokens are stored in localStorage

## License

MIT
