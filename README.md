# TASKFLOW - Task Management Application

A full-stack MERN (MongoDB, Express.js, React, Node.js) task management application with authentication, task CRUD operations, filtering, and sorting.

## Project Structure

```
TaskFlow/
├── server/                 # Backend (Node.js + Express)
│   ├── config/
│   │   └── db.js          # MongoDB connection
│   ├── middleware/
│   │   └── auth.js        # JWT authentication middleware
│   ├── models/
│   │   ├── User.js        # User schema
│   │   └── Task.js        # Task schema
│   ├── routes/
│   │   ├── auth.js        # Authentication routes
│   │   └── tasks.js       # Task CRUD routes
│   ├── server.js          # Main server file
│   ├── package.json
│   └── .env.example       # Environment variables template
│
└── client/                 # Frontend (React + Vite)
    ├── src/
    │   ├── pages/
    │   │   ├── Login.jsx       # Login page
    │   │   ├── Signup.jsx      # Signup page
    │   │   └── Tasks.jsx       # Main tasks page
    │   ├── components/
    │   │   ├── TaskForm.jsx    # Task creation/editing form
    │   │   └── TaskCard.jsx    # Individual task card
    │   ├── context/
    │   │   └── TaskContext.jsx # Global state management
    │   ├── styles/
    │   │   ├── auth.css        # Authentication page styles
    │   │   ├── tasks.css       # Tasks page styles
    │   │   └── components.css  # Component styles
    │   └── App.jsx             # Main app with routing
    ├── .env.local              # Local environment variables
    ├── vite.config.js
    └── package.json
```

## Features

✅ User Authentication (Sign up, Login)
✅ Task CRUD Operations (Create, Read, Update, Delete)
✅ Task Status Management (Pending, In Progress, Completed)
✅ Task Priority Levels (Low, Medium, High)
✅ Deadline Management with Overdue Indicators
✅ Advanced Filtering (Status, Priority, Search)
✅ Sorting Options (Newest, Deadline, Priority)
✅ JWT Token-based Authentication
✅ Password Hashing with bcryptjs
✅ Responsive UI Design

## Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB)
- npm or yarn

## Setup Instructions

### 1. MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Create a database user with username and password
5. Add your IP to the whitelist
6. Get your connection string (URI)

### 2. Backend Setup

```bash
cd server

# Create .env file
cp .env.example .env

# Edit .env with your MongoDB URI and JWT secret
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/taskflow?retryWrites=true&w=majority
# JWT_SECRET=your_secret_key_here

# Install dependencies
npm install

# Start development server
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd client

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port if 5173 is in use)

## API Endpoints

### Authentication

- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Tasks

- `GET /api/tasks` - Get all user tasks (with filters)
  - Query params: `status`, `priority`, `search`, `sort`
- `POST /api/tasks` - Create a new task (protected)
- `GET /api/tasks/:id` - Get single task (protected)
- `PUT /api/tasks/:id` - Update task (protected)
- `DELETE /api/tasks/:id` - Delete task (protected)

## Usage

1. **Sign Up**: Create a new account with username, email, and password
2. **Login**: Login with your email and password
3. **Create Tasks**: Click "Add Task" to create a new task
4. **Manage Tasks**:
   - Edit task details by clicking "Edit"
   - Change task status using the dropdown
   - Delete tasks with the "Delete" button
5. **Filter & Sort**: Use the sidebar filters to:
   - Search by title or description
   - Filter by status or priority
   - Sort by newest, deadline, or priority

## Technologies Used

### Backend

- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin support

### Frontend

- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Vite** - Build tool
- **CSS3** - Styling

## Environment Variables

### Server (.env)

```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
NODE_ENV=development
```

### Client (.env.local)

```
VITE_API_BASE_URL=http://localhost:5000/api
```

## Notes

- Tokens are stored in localStorage for persistence
- Passwords are hashed with bcryptjs before storing
- JWT tokens expire after 7 days
- All API routes (except auth signup/login) require authentication
- Tasks are associated with user IDs for data isolation

## Next Steps for Deployment

When ready to deploy:

1. Update environment variables for production
2. Deploy backend to Render.com
3. Deploy frontend to Vercel or Render
4. Update API base URL in frontend to production backend URL

---

Happy Task Managing! 🚀
