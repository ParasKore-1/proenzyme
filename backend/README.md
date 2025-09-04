# Proenzyme Backend

A Node.js backend for the Proenzyme website with authentication, form handling, and admin panel functionality.

## Features

- User authentication (login/register)
- Form submission handling
- Admin panel for managing submissions
- JWT-based authentication
- MongoDB integration
- RESTful API endpoints

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `env.example`:
```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/proenzyme
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

3. Make sure MongoDB is running locally

4. Start the server:
```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user (protected)

### Forms
- `POST /api/forms/submit` - Submit form data

### Admin (Protected)
- `GET /api/admin/submissions` - Get all form submissions
- `GET /api/admin/submissions/:id` - Get specific submission
- `PATCH /api/admin/submissions/:id/status` - Update submission status
- `DELETE /api/admin/submissions/:id` - Delete submission
- `GET /api/admin/statistics` - Get form statistics

## Database Models

- **User**: Authentication and user management
- **FormSubmission**: Stores all form submissions with status tracking

## Middleware

- **auth**: JWT token verification
- **adminAuth**: Admin role verification


