# Getting Started Guide

This guide will help you get the Todo List application up and running on your local machine.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** (comes with Node.js)
- **PostgreSQL** (v14 or higher) - [Download](https://www.postgresql.org/download/)
- **Docker** (Optional, for containerized setup) - [Download](https://www.docker.com/products/docker-desktop)

## 🚀 Option 1: Quick Start with Docker (Recommended)

The easiest way to run the entire application stack:

```bash
# 1. Clone the repository
git clone <repository-url>
cd Todo-List

# 2. Build and start all services
docker-compose up --build

# 3. Wait for all services to be ready (1-2 minutes)
# Look for messages indicating successful startup

# 4. Open your browser and navigate to:
#    Frontend: http://localhost:5173
#    API Health: http://localhost:5000/health
```

**Services running:**
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000/api`
- PostgreSQL Database: `localhost:5432`

To stop the services:
```bash
docker-compose down
```

To view logs:
```bash
docker-compose logs -f
```

## 💻 Option 2: Manual Setup (Development)

### Step 1: Setup PostgreSQL Database

```bash
# Create a new database
createdb todolist

# Or if using PostgreSQL UI (pgAdmin):
# 1. Open pgAdmin
# 2. Right-click on Databases > Create > Database
# 3. Enter "todolist" as the database name
```

### Step 2: Setup Backend Server

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file (if not already present)
# The .env file should contain:
# PORT=5000
# NODE_ENV=development
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=todolist
# DB_USER=postgres
# DB_PASSWORD=postgres  # Or your PostgreSQL password
# CORS_ORIGIN=http://localhost:5173

# Start the server in development mode
npm run dev

# Server will start on http://localhost:5000
# You should see: ✓ Server is running on http://localhost:5000
```

### Step 3: Setup Frontend Application

Open a **new terminal** and:

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Create .env file (if not already present)
# The .env file should contain:
# VITE_API_URL=http://localhost:5000/api

# Start the development server
npm run dev

# The app will automatically open at http://localhost:5173
```

## ✅ Verification

After starting both services, verify everything is working:

1. **Frontend loads**: Visit `http://localhost:5173` - You should see the Todo List app
2. **API responds**: Visit `http://localhost:5000/health` - Should show JSON with status "ok"
3. **Database connects**: The app should load without database errors

## 📝 Common Tasks

### View Backend Logs
```bash
cd server
npm run dev

# Logs will show:
# ✓ Server is running on http://localhost:5000
# ✓ CORS enabled for: http://localhost:5173
```

### View Frontend Logs
```bash
cd client
npm run dev

# Logs will show the Vite dev server information
```

### Stop All Services
- **Docker**: Press `Ctrl+C` in terminal running `docker-compose up`
- **Manual**: Press `Ctrl+C` in each terminal running npm commands

### Rebuild Dependencies
```bash
# Backend
cd server
rm -rf node_modules package-lock.json
npm install

# Frontend
cd client
rm -rf node_modules package-lock.json
npm install
```

### Reset Database
```bash
# Drop and recreate database (tables are created automatically on server start)
dropdb todolist
createdb todolist

# Then restart the server
# It will automatically create the tables
```

## 🆘 Troubleshooting

### Port 5000 or 5173 Already in Use

```bash
# On Windows (PowerShell):
Get-Process | Where-Object { $_.Port -eq 5000 }

# On Mac/Linux:
lsof -i :5000

# Kill the process or change the port in .env
```

### Database Connection Failed

```bash
# Check PostgreSQL is running:
# Windows: Services > PostgreSQL
# Mac: System Preferences > PostgreSQL
# Linux: sudo systemctl status postgresql

# Test connection:
psql -U postgres -h localhost

# If password required and not set:
ALTER USER postgres WITH PASSWORD 'postgres';
```

### Module Not Found Error

```bash
# Clear node_modules and reinstall
cd server  # or client
rm -rf node_modules package-lock.json
npm install
```

### CORS Error in Browser Console

The backend must have the correct `CORS_ORIGIN` set in `.env`:
```bash
CORS_ORIGIN=http://localhost:5173
```

Restart the backend after changing .env:
```bash
npm run dev
```

## 🛠️ Development Commands

### Backend Commands
```bash
cd server

npm run dev       # Start development server with hot reload
npm run build     # Build TypeScript to JavaScript
npm run start     # Run built application
npm run typecheck # Check TypeScript types
```

### Frontend Commands
```bash
cd client

npm run dev       # Start Vite dev server with HMR
npm run build     # Build for production
npm run preview   # Preview production build
npm run typecheck # Check TypeScript types
```

## 📚 API Quick Test

Once the server is running, test the API:

```bash
# Get all todos (should be empty initially)
curl http://localhost:5000/api/todos

# Create a todo
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"First Todo","description":"Test"}'

# Get all todos again
curl http://localhost:5000/api/todos
```

## 🎯 Next Steps

1. **Explore the App**: Try adding, completing, and deleting todos
2. **Check the Code**: Review the structure in `client/src` and `server/src`
3. **Customize**: Modify colors, add features, or change the UI
4. **Deploy**: Follow the production deployment guide

## 📖 Project Documentation

- [README.md](./README.md) - Full project overview
- [API Documentation](./README.md#-api-documentation) - All API endpoints
- [Customization Guide](./README.md#-customization) - How to customize the app

## 💡 Tips

- **Hot Module Replacement**: Changes to code are automatically reflected in the browser
- **API Changes**: Backend requires restart for most changes (except database queries)
- **Database**: Automatically creates tables on first run
- **Data Persistence**: All data is saved to PostgreSQL and persists across restarts

## 🎉 Ready to Go!

Your Todo List application should now be running! Start by:

1. Opening `http://localhost:5173` in your browser
2. Adding your first todo
3. Marking it as complete
4. Checking the database to see your data persisted

Happy coding! 🚀
