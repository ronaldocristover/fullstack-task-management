# Task Management Application

A modern, full-featured Kanban board application built with React, Tailwind CSS, and Express.js/Hono backend.

## 🚀 Features

- **Authentication**: User registration and login with JWT
- **Workspaces**: Multiple workspaces for different projects
- **Kanban Board**: Drag-and-drop task management
- **Table View**: Alternative table layout for tasks
- **Task Management**: Create, edit, delete, archive tasks
- **Priority Levels**: High, Medium, Low with color coding
- **Tags & Labels**: Organize tasks with tags and colored labels
- **Due Dates**: Track deadlines with overdue indicators
- **Time Tracking**: Estimated and actual time tracking
- **Subtasks**: Break down tasks into smaller subtasks
- **Attachments**: Upload and manage file attachments
- **Comments**: Add comments to tasks
- **Team Members**: Assign users to tasks
- **Search & Filter**: Search and filter tasks by various criteria
- **Dark Mode**: Toggle between light and dark themes
- **Export**: Export data to JSON or CSV

## 📁 Project Structure

```
task-management/
├── backend/
│   ├── src/
│   │   └── index.ts          # Hono API server
│   ├── prisma/
│   │   └── schema.prisma     # Database schema
│   └── package.json
│
└── frontend/
    └── src/
        ├── components/       # React components
        │   ├── ui/          # Base UI components
        │   ├── features/    # Feature-specific components
        │   └── layout/     # Layout components
        ├── hooks/           # Custom React hooks
        ├── services/        # API services
        ├── constants/       # Constants & configs
        ├── utils/           # Helper functions
        ├── types/           # TypeScript types (future)
        └── App.js           # Main application component
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18+ or Bun
- MySQL database
- npm, yarn, or bun package manager

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   bun install
   # or
   npm install
   ```

3. **Configure database:**
   Create a `.env` file in the `backend` directory:
   ```env
   DATABASE_URL="mysql://user:password@localhost:3306/task_management"
   JWT_SECRET="your-secret-key-change-in-production"
   ```

4. **Run database migrations:**
   ```bash
   bun run db:push
   # or
   npx prisma db push
   ```

5. **Start the backend server:**
   ```bash
   bun run dev
   # or
   npm run dev
   ```

   The backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Configure API URL (if needed):**
   Update `src/constants/index.js` if your backend runs on a different port:
   ```javascript
   export const API_BASE_URL = 'http://localhost:5000/api';
   ```

4. **Start the development server:**
   ```bash
   npm start
   # or
   yarn start
   ```

   The frontend will run on `http://localhost:3000`

## 📚 Code Organization

### Services Layer

All API calls are centralized in the `services/` directory:

- `auth-service.js` - Authentication endpoints
- `workspace-service.js` - Workspace CRUD operations
- `task-service.js` - Task management
- `column-service.js` - Column management
- `attachment-service.js` - File attachments
- `label-service.js` - Label management
- `comment-service.js` - Comments
- `user-service.js` - User/team member management

### Custom Hooks

Reusable logic is extracted into custom hooks:

- `use-auth.js` - Authentication state and methods
- `use-workspace.js` - Workspace management
- `use-tasks.js` - Task operations
- `use-columns.js` - Column operations
- `use-dark-mode.js` - Dark mode toggle

### Constants

All constants are centralized in `constants/index.js`:

- Priority levels and colors
- Common tags
- Task colors
- Column themes
- API configuration
- View modes

## 🎨 Design Principles

- **Clean UI**: Minimal, focused design without heavy gradients or shadows
- **Consistent Spacing**: Generous padding and margins
- **Typography Hierarchy**: Clear text size and weight hierarchy
- **Color Palette**: Soft, professional colors
- **Responsive**: Works on mobile and desktop
- **Accessible**: Keyboard navigation and screen reader support

## 🔒 Security

- JWT-based authentication
- Password hashing with bcrypt
- Protected API routes
- User-specific data isolation

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test
```

## 📝 Code Style

- **Components**: PascalCase (e.g., `TaskCard.js`)
- **Functions**: camelCase (e.g., `handleSubmit`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_BASE_URL`)
- **Files**: kebab-case (e.g., `task-card.js`)

## 🚧 Refactoring Status

### ✅ Completed

- [x] Services layer for API calls
- [x] Custom hooks for logic reuse
- [x] Constants centralization
- [x] Folder structure setup

### 🔄 In Progress

- [ ] Component splitting (max 200 lines)
- [ ] Component reorganization (ui/features/layout)
- [ ] App.js refactoring to use hooks
- [ ] ESLint + Prettier setup

### 📋 TODO

- [ ] TypeScript migration
- [ ] Unit tests for critical features
- [ ] Component documentation
- [ ] Performance optimization

## 🤝 Contributing

1. Follow the code style guidelines
2. Keep components small and focused (max 200 lines)
3. Extract reusable logic into custom hooks
4. Add comments for complex logic
5. Write tests for new features

## 📄 License

MIT
