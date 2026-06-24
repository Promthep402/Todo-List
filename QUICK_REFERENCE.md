# Quick Reference Guide

## 🚀 Start Your App (Choose One)

### Option A: Docker (Easiest)
```bash
docker-compose up --build
```
Then visit: `http://localhost:5173`

### Option B: Manual Start

**Terminal 1 - Backend:**
```bash
cd server
npm install
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm install
npm run dev
```

**Prerequisite:** PostgreSQL running on `localhost:5432`

---

## 📁 Project Files

### Frontend Components
- [AddTodoForm.tsx](client/src/components/AddTodoForm.tsx) - Form to add todos
- [TodoList.tsx](client/src/components/TodoList.tsx) - List display with progress
- [TodoItem.tsx](client/src/components/TodoItem.tsx) - Individual todo item

### Backend Files
- [index.ts](server/src/index.ts) - Express server setup
- [database.ts](server/src/database.ts) - PostgreSQL connection
- [todoController.ts](server/src/controllers/todoController.ts) - API logic
- [todoRoutes.ts](server/src/routes/todoRoutes.ts) - API endpoints

### Configuration
- [tailwind.config.js](client/tailwind.config.js) - UI theme
- [.env](server/.env) - Backend settings
- [docker-compose.yml](docker-compose.yml) - Docker setup

---

## 🎯 Common Tasks

### Build for Production
```bash
# Backend
cd server && npm run build

# Frontend
cd client && npm run build
```

### Reset Database
```bash
dropdb todolist
createdb todolist
# Restart server - tables create automatically
```

### View Logs
```bash
# Backend: npm run dev terminal shows logs
# Frontend: npm run dev terminal shows logs
# Docker: docker-compose logs -f
```

### Stop Everything
```bash
# Docker: Ctrl+C in docker-compose terminal
# Manual: Ctrl+C in each npm terminal
```

---

## 🔌 API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/todos` | Get all todos |
| POST | `/api/todos` | Create todo |
| GET | `/api/todos/:id` | Get one todo |
| PUT | `/api/todos/:id` | Update todo |
| PATCH | `/api/todos/:id/status` | Toggle complete |
| DELETE | `/api/todos/:id` | Delete todo |
| GET | `/health` | Server status |

---

## 🎨 Customize

### Change Theme Color

Edit [client/tailwind.config.js](client/tailwind.config.js):

```javascript
colors: {
  purple: {
    600: '#9333ea',  // Change this color
  }
}
```

### Modify Database Fields

See [DEVELOPMENT.md](DEVELOPMENT.md#-extending-the-application)

---

## ❌ Troubleshooting

| Problem | Solution |
|---------|----------|
| Port in use | Kill process or change `PORT` in `.env` |
| DB connection error | Verify PostgreSQL running, check `.env` |
| CORS error | Check `CORS_ORIGIN` in server `.env` |
| Module error | Run `npm install` in server and client |
| Blank screen | Check browser console (F12) for errors |

---

## 📚 Documentation

- [README.md](README.md) - Full project details
- [GETTING_STARTED.md](GETTING_STARTED.md) - Detailed setup guide
- [DEVELOPMENT.md](DEVELOPMENT.md) - How to extend the app

---

## 💡 Tips

✅ All data persists in PostgreSQL
✅ Frontend auto-refreshes on code changes (hot reload)
✅ Backend requires restart for most changes
✅ Use `npm run typecheck` to find TypeScript errors
✅ API test: `curl http://localhost:5000/api/todos`

---

## 🔗 Useful Links

- VS Code: `https://code.visualstudio.com/`
- React Docs: `https://react.dev`
- Tailwind: `https://tailwindcss.com/docs`
- PostgreSQL: `https://www.postgresql.org/docs/`
- Express: `https://expressjs.com`

---

**Ready to code? Start with Option A or B above! 🎉**
