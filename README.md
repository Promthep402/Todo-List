# Todo List Application

A full-stack Todo List application built with **React**, **TypeScript**, **Express.js**, and **PostgreSQL** with a beautiful purple theme and responsive design.

## 🎨 Features

✅ **Full CRUD Operations** - Create, Read, Update, and Delete todos
✅ **Mark as Complete** - Track todo completion status
✅ **Responsive Design** - Works perfectly on mobile and desktop
✅ **Purple Theme** - Beautiful, modern UI with Tailwind CSS
✅ **Real-time Updates** - Instant feedback for user actions
✅ **Data Persistence** - All todos saved in PostgreSQL database
✅ **RESTful API** - Complete REST API endpoints for todo management
✅ **Type Safety** - Full TypeScript support for both frontend and backend
✅ **Progress Tracking** - Visual progress indicator for completed todos
✅ **User-Friendly** - Clean and intuitive interface

## 🏗️ Project Structure

```
Todo-List/
├── client/                  # React Frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API service layer
│   │   ├── types/           # TypeScript types
│   │   ├── App.tsx          # Main app component
│   │   ├── main.tsx         # Entry point
│   │   └── index.css        # Tailwind styles
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── Dockerfile
│
├── server/                  # Express.js Backend
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── models/          # Data models
│   │   ├── routes/          # API routes
│   │   ├── database.ts      # Database connection
│   │   └── index.ts         # Server entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── Dockerfile
│
├── docker-compose.yml       # Docker composition for full stack
├── .gitignore
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ or Docker
- npm or yarn

### Setup with Docker (Recommended)

```bash
# Clone the repository
git clone <repository-url>
cd Todo-List

# Start all services
docker-compose up --build

# Application will be available at:
# Frontend: http://localhost:5173
# Backend API: http://localhost:5000/api
# Database: localhost:5432
```

### Manual Setup

#### Backend Setup

```bash
cd server

# Copy environment file
cp .env.example .env

# Install dependencies
npm install

# Start the server
npm run dev

# Server runs on http://localhost:5000
```

#### Frontend Setup (in a new terminal)

```bash
cd client

# Install dependencies
npm install

# Start the development server
npm run dev

# App opens at http://localhost:5173
```

#### Database Setup

Make sure PostgreSQL is running on `localhost:5432` with:
- Username: `postgres`
- Password: `postgres`
- Database: `todolist`

Or update the `.env` file in the server folder with your database credentials.

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### Create a Todo
```http
POST /todos
Content-Type: application/json

{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread"
}
```

#### Get All Todos
```http
GET /todos
```

#### Get Todo by ID
```http
GET /todos/{id}
```

#### Update Todo
```http
PUT /todos/{id}
Content-Type: application/json

{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread, butter",
  "completed": false
}
```

#### Update Todo Status
```http
PATCH /todos/{id}/status
Content-Type: application/json

{
  "completed": true
}
```

#### Delete Todo
```http
DELETE /todos/{id}
```

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Axios** - HTTP client

### Backend
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **PostgreSQL** - Database
- **Node.js** - Runtime

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

## 🎯 Key Features Explained

### Purple Theme
The entire application uses a beautiful purple color scheme:
- Primary: `#9333ea` (Purple-600)
- Gradients and subtle shadows for depth
- Responsive and accessible color contrasts

### Responsive Design
- Mobile-first approach
- Adapts from small phones to large desktop screens
- Touch-friendly buttons and interactions
- Flexible grid layouts

### Data Persistence
- All todos automatically saved to PostgreSQL
- Page refresh maintains all data
- Automatic timestamps for creation and updates

### Real-time Feedback
- Instant visual updates for all actions
- Loading states during API calls
- Error messages for failed operations
- Success indicators for completed todos

## 🔧 Configuration

### Environment Variables

**Server (.env)**
```
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=todolist
DB_USER=postgres
DB_PASSWORD=postgres
CORS_ORIGIN=http://localhost:5173
```

**Client (.env)**
```
VITE_API_URL=http://localhost:5000/api
```

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🎨 Customization

### Change Theme Color

Edit `client/tailwind.config.js` to modify the color scheme:

```javascript
colors: {
  // Change purple to another color
  primary: {
    // Your custom colors
  }
}
```

### Add More Fields to Todos

1. Update the database schema in `server/src/database.ts`
2. Update the `Todo` interface in `client/src/types/Todo.ts`
3. Update the API controller in `server/src/controllers/todoController.ts`
4. Update the React components accordingly

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Change ports in:
# - docker-compose.yml
# - server/.env
# - client/vite.config.ts
```

### Database Connection Error
```bash
# Ensure PostgreSQL is running:
# - Check if port 5432 is accessible
# - Verify credentials in .env
# - Create database if needed
```

### CORS Errors
```bash
# Update CORS_ORIGIN in server/.env to match frontend URL
CORS_ORIGIN=http://localhost:5173
```

## 📝 Building for Production

### Build Backend
```bash
cd server
npm run build
npm start
```

### Build Frontend
```bash
cd client
npm run build
# Output in dist/ directory
```

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

Created with ❤️ for productive task management.

---

**Happy Todo'ing! 📋✨**