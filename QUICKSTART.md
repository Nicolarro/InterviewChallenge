# 🚀 Quick Start Guide

## Start Backend (Terminal 1)

```powershell
cd c:\InterviewChallenge\TaskManager.API
dotnet run
```

✅ API running at: http://localhost:5000  
✅ Swagger UI: http://localhost:5000/swagger

---

## Start Frontend (Terminal 2)

```powershell
cd c:\InterviewChallenge\taskmanager-frontend
npm install
npm run dev
```

✅ App running at: http://localhost:3000

---

## Test the Application

1. Open http://localhost:3000 in your browser
2. Add a new task using the input form
3. Click the checkbox to toggle completion
4. Click the × button to delete a task
5. Check the API at http://localhost:5000/swagger

---

## Architecture Highlights

**Backend (Clean Architecture)**

- 📦 Domain → Application → Infrastructure → API
- ✅ Thread-safe in-memory storage
- ✅ RESTful API with proper HTTP status codes
- ✅ Dependency injection
- ✅ SOLID principles

**Frontend (React + TypeScript)**

- ⚛️ Component-based architecture
- 🪝 Custom hooks for state management
- 🎨 Responsive CSS with gradient background
- 🔒 Full TypeScript type safety
- ⚡ Vite for fast development

---

## API Endpoints

- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create task (body: `{"title": "string"}`)
- `PUT /api/tasks/{id}` - Toggle completion (body: `{"completed": true/false}`)
- `DELETE /api/tasks/{id}` - Delete task

---

See README.md for detailed documentation!
