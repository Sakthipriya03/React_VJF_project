# MongoDB Backend Setup

## Quick Start

1. **Install MongoDB** (local or Atlas)

2. **Backend Setup:**
   ```bash
   cd job-fair-portal-react/backend
   npm install
   ```

3. **Create .env file in backend folder:**
   ```env
   MONGODB_URI=mongodb://localhost:27017/job-fair-portal
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   PORT=3005
   NODE_ENV=development
   FRONTEND_URL=http://localhost:3000
   ```

4. **Start Backend:**
   ```bash
   npm run dev
   ```
   Should show: "API listening on 3005" and "MongoDB connected"

5. **Start Frontend:**
   ```bash
   cd ..
   npm start
   ```

## What's Changed

- **Backend**: Express + MongoDB + JWT auth
- **Frontend**: Now calls API instead of localStorage
- **Auth**: Server-side validation with JWT tokens
- **Companies**: CRUD operations via `/api/companies`
- **Apply/Favorites**: Still local (can be moved to server later)

## API Endpoints

- `GET /api/health` - Health check
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/companies` - List companies (with search/filter)
- `POST /api/companies` - Create company (Admin)
- `PUT /api/companies/:id` - Update company (Admin)
- `DELETE /api/companies/:id` - Delete company (Admin)
- `POST /api/applications/apply/:id` - Apply to job (User)

## Testing

1. Register a new user
2. Login with credentials
3. Admin: Add/edit/delete companies
4. User: Browse and apply to jobs
5. Check MongoDB for persisted data

## Troubleshooting

- **Connection refused**: Ensure MongoDB is running
- **CORS errors**: Check FRONTEND_URL in .env
- **Auth errors**: Verify JWT_SECRET is set
- **Empty companies**: Admin needs to add companies first
