# Task Manager

Fullstack task management application with React, Express, TypeScript, PostgreSQL and Prisma.

## 🚀 Quick Setup

### Prerequisites

- Node.js 18+
- Docker and Docker Compose
- npm or yarn

### 1. Start Database

```bash
docker-compose up -d
```

### 2. Setup Backend

```bash
cd backend
npm install
cp .env.example .env
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

Backend will be running at `http://localhost:3001`

### 3. Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend will be running at `http://localhost:3000`

## 📁 Project Structure

```
task-manager/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── lib/
│   │   ├── utils/
│   │   └── index.ts
│   ├── prisma/
│   │   └── schema.prisma
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── api/
│   │   ├── types.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
└── docker-compose.yml
```

## 🔧 Environment Variables

### Backend (.env)

```
DATABASE_URL="postgresql://taskuser:taskpass@localhost:5432/taskmanager"
PORT=3001
```

## 🎯 API Endpoints

### Tasks

- `GET /api/tasks` - Get all tasks (with optional filters: ?status=PENDING&priority=HIGH)
- `GET /api/tasks/:id` - Get a specific task
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

### Health Check

- `GET /health` - Check server status

## 📊 Data Model

### Task

```typescript
{
  id: string
  title: string
  description: string | null
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
  dueDate: Date | null
  createdAt: Date
  updatedAt: Date
}
```

## 🎨 Features

### Frontend

- ✅ Responsive task list display
- ✅ Filter by status and priority
- ✅ Form to create/edit tasks
- ✅ Quick status change from list
- ✅ Modern and responsive design
- ✅ Color-coded priority and status badges

### Backend

- ✅ Complete REST API with Express
- ✅ PostgreSQL database with Prisma ORM
- ✅ Data validation
- ✅ Error handling
- ✅ TypeScript throughout the project
- ✅ Database migrations

## 🛠️ Useful Scripts

### Backend

```bash
npm run dev          # Development mode with hot reload
npm run build        # Compile TypeScript
npm run start        # Run in production
npm run prisma:studio # Open Prisma Studio
```

### Frontend

```bash
npm run dev          # Development mode
npm run build        # Production build
npm run preview      # Preview build
```

## 🐳 Docker

To stop the database:

```bash
docker-compose down
```

To stop and remove data:

```bash
docker-compose down -v
```

## 🔍 Prisma Studio

To explore the database with a GUI:

```bash
cd backend
npm run prisma:studio
```

Opens at `http://localhost:5555`

