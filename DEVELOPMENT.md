# Development Guide

This guide explains the project structure and how to extend the Todo List application.

## 🏗️ Project Architecture

### Frontend Architecture (React + TypeScript)

```
client/src/
├── components/          # Reusable React components
│   ├── TodoItem.tsx    # Individual todo item component
│   ├── TodoList.tsx    # List container component
│   └── AddTodoForm.tsx # Form for adding todos
├── services/           # API communication layer
│   └── todoService.ts  # Todo API client
├── types/              # TypeScript type definitions
│   └── Todo.ts         # Todo interface
├── App.tsx             # Main application component
├── main.tsx            # React entry point
└── index.css           # Tailwind CSS styles
```

**Key Concepts:**
- **Services**: All API calls are centralized in `todoService.ts` for easy maintenance
- **Types**: Strong typing prevents runtime errors
- **Components**: Each component has a single responsibility
- **State Management**: Uses React hooks (useState, useEffect)

### Backend Architecture (Express + TypeScript)

```
server/src/
├── controllers/        # Business logic handlers
│   └── todoController.ts # Todo request handlers
├── models/             # Database models
│   └── Todo.ts         # Todo data model
├── routes/             # API endpoint definitions
│   └── todoRoutes.ts   # Todo routes
├── database.ts         # Database connection and setup
└── index.ts            # Express server setup
```

**Key Concepts:**
- **MVC Pattern**: Models handle data, Controllers handle logic, Routes define endpoints
- **Database**: PostgreSQL with node-postgres (pg) driver
- **CORS**: Enabled for frontend communication
- **Error Handling**: Try-catch blocks in controllers

## 🔄 Data Flow

### Creating a Todo

```
User Input (Frontend)
    ↓
AddTodoForm Component
    ↓
handleAddTodo() function
    ↓
todoService.createTodo()
    ↓
POST /api/todos (Express)
    ↓
TodoController.create()
    ↓
TodoModel.create()
    ↓
INSERT into database (PostgreSQL)
    ↓
Response with new Todo
    ↓
Update React state
    ↓
UI re-renders with new todo
```

### Fetching Todos

```
Component Mount (useEffect)
    ↓
loadTodos() function
    ↓
todoService.getAllTodos()
    ↓
GET /api/todos (Express)
    ↓
TodoController.getAll()
    ↓
TodoModel.getAll()
    ↓
SELECT from database
    ↓
Response with todos array
    ↓
Set React state
    ↓
UI renders with todos
```

## 🛠️ Extending the Application

### Adding a New Field to Todos

Example: Add a "priority" field

#### Step 1: Update Database Schema

In `server/src/database.ts`, modify the CREATE TABLE query:

```typescript
const createTableQuery = `
  CREATE TABLE IF NOT EXISTS todos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    priority VARCHAR(20) DEFAULT 'medium',  // ADD THIS
    completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
`;
```

#### Step 2: Update TypeScript Interface

In `client/src/types/Todo.ts` and `server/src/models/Todo.ts`:

```typescript
export interface Todo {
  id: string;
  title: string;
  description?: string;
  priority?: 'low' | 'medium' | 'high';  // ADD THIS
  completed: boolean;
  created_at: Date;
  updated_at: Date;
}
```

#### Step 3: Update API Controller

In `server/src/controllers/todoController.ts`, update the create method:

```typescript
static async create(req: Request, res: Response) {
  try {
    const { title, description, priority } = req.body;

    if (!title) {
      res.status(400).json({ error: 'Title is required' });
      return;
    }

    const todo = await TodoModel.create(title, description, priority);
    res.status(201).json(todo);
  } catch (error) {
    console.error('Error creating todo:', error);
    res.status(500).json({ error: 'Failed to create todo' });
  }
}
```

#### Step 4: Update the Todo Model

In `server/src/models/Todo.ts`:

```typescript
static async create(title: string, description?: string, priority?: string): Promise<Todo> {
  const id = uuidv4();
  const query = `
    INSERT INTO todos (id, title, description, priority)
    VALUES ($1, $2, $3, $4)
    RETURNING *;
  `;
  const result = await pool.query(query, [id, title, description || null, priority || 'medium']);
  return result.rows[0];
}
```

#### Step 5: Update the Frontend Form

In `client/src/components/AddTodoForm.tsx`:

```typescript
const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');

// In the form JSX:
<select
  value={priority}
  onChange={(e) => setPriority(e.target.value as any)}
  className="w-full px-4 py-2 border border-gray-300 rounded-lg..."
>
  <option value="low">Low</option>
  <option value="medium">Medium</option>
  <option value="high">High</option>
</select>
```

#### Step 6: Update the API Service

In `client/src/services/todoService.ts`:

```typescript
async createTodo(title: string, description?: string, priority?: string): Promise<Todo> {
  const response = await apiClient.post('/todos', {
    title,
    description: description || null,
    priority: priority || 'medium',
  });
  return response.data;
}
```

### Adding a New API Endpoint

Example: Get todos by priority level

#### Step 1: Add Route

In `server/src/routes/todoRoutes.ts`:

```typescript
router.get('/todos/priority/:level', TodoController.getByPriority);
```

#### Step 2: Add Controller Method

In `server/src/controllers/todoController.ts`:

```typescript
static async getByPriority(req: Request, res: Response) {
  try {
    const { level } = req.params;
    const query = 'SELECT * FROM todos WHERE priority = $1 ORDER BY created_at DESC;';
    const result = await pool.query(query, [level]);
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error fetching todos by priority:', error);
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
}
```

#### Step 3: Add Service Method

In `client/src/services/todoService.ts`:

```typescript
async getTodosByPriority(priority: string): Promise<Todo[]> {
  const response = await apiClient.get(`/todos/priority/${priority}`);
  return response.data;
}
```

### Customizing the UI Theme

The entire theme is controlled by Tailwind CSS in `client/tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      // Change these colors to customize the theme
      purple: {
        50: '#faf5ff',
        // ... other shades
        600: '#9333ea',  // Primary purple
      }
    }
  },
}
```

**Common color palettes:**
- Blue: Replace "purple" with blue color values
- Green: Use green palette
- Rose: Use rose/pink palette

### Adding Animations

Add new animations in `client/src/index.css`:

```css
@keyframes bounce {
  from, to {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
}

.animate-bounce {
  animation: bounce 1s infinite;
}
```

Then use in components:

```typescript
<div className="animate-bounce">
  Your element
</div>
```

## 🧪 Testing API Endpoints

### Using curl

```bash
# Create a todo
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn TypeScript","description":"Complete the TS course"}'

# Get all todos
curl http://localhost:5000/api/todos

# Get a specific todo
curl http://localhost:5000/api/todos/{id}

# Update a todo
curl -X PUT http://localhost:5000/api/todos/{id} \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated title","completed":true}'

# Update status
curl -X PATCH http://localhost:5000/api/todos/{id}/status \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Delete a todo
curl -X DELETE http://localhost:5000/api/todos/{id}
```

### Using VS Code REST Client Extension

Create a file `test.rest`:

```
### Create Todo
POST http://localhost:5000/api/todos
Content-Type: application/json

{
  "title": "Learn TypeScript",
  "description": "Complete the TS course"
}

### Get All Todos
GET http://localhost:5000/api/todos

### Update Todo
PUT http://localhost:5000/api/todos/{id}
Content-Type: application/json

{
  "title": "Updated title",
  "completed": true
}
```

## 🐛 Debugging Tips

### Enable Detailed Logging

In `server/src/index.ts`, add more console logs:

```typescript
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`, req.body);
  next();
});
```

### Check Browser Console

Open DevTools (F12) and check:
- Console for JavaScript errors
- Network tab for API calls
- Application > Storage for local data

### Check Server Logs

Look for error messages in the terminal running `npm run dev`

### Database Inspection

Connect to PostgreSQL directly:

```bash
psql -U postgres -d todolist

# Then query:
SELECT * FROM todos;
SELECT * FROM todos WHERE completed = true;
```

## 📦 Dependencies

### Frontend Dependencies

- **react**: UI library
- **react-dom**: DOM rendering
- **axios**: HTTP client (could be replaced with fetch)
- **typescript**: Type checking

### Backend Dependencies

- **express**: Web framework
- **pg**: PostgreSQL driver
- **cors**: Cross-Origin Resource Sharing
- **dotenv**: Environment variables
- **uuid**: Generate unique IDs

## 🚀 Performance Tips

1. **Database Indexing**: Add indexes to frequently queried columns
2. **Pagination**: Implement pagination for large todo lists
3. **Caching**: Use response caching in Express
4. **Compression**: Enable gzip compression
5. **Lazy Loading**: Load todos in batches

## 🔒 Security Considerations

1. **Input Validation**: Always validate user input
2. **SQL Injection**: Use parameterized queries (already done with pg)
3. **CORS**: Restrict CORS to known origins in production
4. **Rate Limiting**: Implement rate limiting for API
5. **Authentication**: Add user authentication for production

## 📚 Further Learning

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

Happy coding! 🚀
