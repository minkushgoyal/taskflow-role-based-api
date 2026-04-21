# TaskFlow - MERN Task Manager with Auth

TaskFlow is a full-stack MERN task management application built for a Backend Developer Internship assignment. It includes secure authentication, role-based access control, task CRUD APIs, Swagger documentation, and a polished React dashboard UI.

## Features

- User registration and login
- Password hashing with bcrypt
- JWT authentication
- Role-based access for `user` and `admin`
- Task CRUD with ownership protection
- Admin-only bulk delete routes
- Task status: `pending`, `in-progress`, `completed`
- Task priority: `low`, `medium`, `high`
- Due dates with overdue and due-today UI states
- Search, filter, sort, list view, and kanban board view
- Mark task as completed
- Delete confirmation modal
- Swagger API documentation
- Global error handling, validation, logging, Helmet, CORS, and rate limiting

## Tech Stack

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- express-validator
- Swagger UI

**Frontend**
- React
- Vite
- Axios
- Lucide React
- CSS

## Project Structure

```text
task-manager-auth-api/
  backend/
    config/
    controllers/
    middleware/
    models/
    routes/
    utils/
    app.js
    server.js
    package.json
    .env.example
  frontend/
    src/
      components/
      pages/
      services/
      App.js
      index.js
    index.html
    vite.config.js
    package.json
    .env.example
  README.md
  .gitignore
```

## API Endpoints

### Auth

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/v1/auth/register` | Register user |
| POST | `/api/v1/auth/login` | Login user |
| GET | `/api/v1/auth/me` | Get current user |

### Tasks

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/v1/tasks` | Get tasks |
| POST | `/api/v1/tasks` | Create task |
| PUT | `/api/v1/tasks/:id` | Update task |
| DELETE | `/api/v1/tasks/:id` | Delete task |

### Admin

| Method | Endpoint | Description |
| --- | --- | --- |
| DELETE | `/api/v1/admin/tasks` | Delete all tasks, admin only |
| DELETE | `/api/v1/admin/users` | Delete all users except current admin, admin only |

## Environment Variables

Create `backend/.env` from `backend/.env.example`:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Create `frontend/.env` from `frontend/.env.example`:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

Do not commit real `.env` files to GitHub.

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-username/task-manager-auth-api.git
cd task-manager-auth-api
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure backend environment

```bash
copy .env.example .env
```

Update `backend/.env` with your MongoDB connection string and JWT secret.

### 4. Run backend

```bash
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

Swagger docs:

```text
http://localhost:5000/api-docs
```

### 5. Install frontend dependencies

Open a new terminal:

```bash
cd frontend
npm install
```

### 6. Configure frontend environment

```bash
copy .env.example .env
```

### 7. Run frontend

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## Authentication Usage

After register/login, the API returns a JWT token. Protected routes require:

```text
Authorization: Bearer <token>
```

## Task Schema

```js
{
  title: String,
  description: String,
  status: "pending" | "in-progress" | "completed",
  priority: "low" | "medium" | "high",
  dueDate: Date,
  createdBy: ObjectId
}
```

## Build Frontend

```bash
cd frontend
npm run build
```

## Deployment Notes

Recommended deployment:

- Backend: Render, Railway, or Cyclic
- Frontend: Vercel or Netlify
- Database: MongoDB Atlas

Set production environment variables on your hosting provider.

For frontend deployment, set:

```env
VITE_API_URL=https://your-backend-url.com/api/v1
```

For backend deployment, set:

```env
CLIENT_URL=https://your-frontend-url.com
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_production_secret
```

## GitHub Checklist

Before pushing:

- Make sure `.env` files are not committed
- Make sure `node_modules` is not committed
- Make sure logs and build folders are not committed
- Keep `.env.example` files committed
- Rotate any database password that was shared publicly

## Author

Minkush Goyal
