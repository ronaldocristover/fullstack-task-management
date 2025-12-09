# Kanban Backend API

A task management backend built with Bun, Hono, Prisma, and TypeScript.

## Prerequisites

- [Bun](https://bun.sh) installed
- MySQL server running

## Setup

1. Install dependencies:
```bash
bun install
```

2. Configure your database by creating a `.env` file:
```bash
cp .env.example .env
```

Edit `.env` with your MySQL connection string:
```
DATABASE_URL="mysql://user:password@localhost:3306/kanban_db"
```

3. Generate Prisma Client:
```bash
bun run db:generate
```

4. Push the schema to your database (creates tables):
```bash
bun run db:push
```

Or use migrations:
```bash
bun run db:migrate
```

5. Seed the database with default columns:
```bash
bun run db:seed
```

6. Start the server:
```bash
bun run dev
```

Or for production:
```bash
bun start
```

## Available Scripts

- `bun run dev` - Start development server with hot reload
- `bun run start` - Start production server
- `bun run db:generate` - Generate Prisma Client
- `bun run db:push` - Push schema changes to database (dev)
- `bun run db:migrate` - Create and run migrations
- `bun run db:studio` - Open Prisma Studio (database GUI)
- `bun run db:seed` - Seed database with default data

## API Endpoints

### Columns
- `GET /api/columns` - Get all columns
- `POST /api/columns` - Create a new column
- `PUT /api/columns/:id` - Update a column
- `DELETE /api/columns/:id` - Delete a column
- `POST /api/columns/reorder` - Reorder columns

### Tasks
- `GET /api/tasks` - Get all tasks (supports query params: archived, search, priority, tag, status)
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task
- `POST /api/tasks/reorder` - Reorder tasks (for drag and drop)
- `POST /api/tasks/:id/archive` - Archive a task
- `POST /api/tasks/:id/unarchive` - Unarchive a task
- `GET /api/tasks/archived` - Get all archived tasks

### Export
- `GET /api/export?format=json|csv` - Export data in JSON or CSV format

## Environment Variables

- `DATABASE_URL` - MySQL connection string (format: `mysql://user:password@host:port/database`)
- `PORT` - Server port (default: 5000)

## Tech Stack

- **Runtime**: Bun
- **Framework**: Hono
- **ORM**: Prisma
- **Language**: TypeScript
- **Database**: MySQL

