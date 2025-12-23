# AI Coding Agent Instructions

## Project Overview

This is a student management CRUD application with:
- **Frontend**: React 19 + TypeScript + Vite (port 5173)
- **Backend**: Express.js + MySQL (port 8800)
- **Architecture**: Client-server with REST API

Key insight: The app is intentionally minimal—focus on consistency and completion of existing patterns rather than adding abstractions.

## Architecture & Data Flow

### Frontend Structure (Client-side Rendering)
- **App.tsx**: React Router setup with two routes: `/` (Home) and `/create` (Create)
- **Home.tsx**: Fetches and displays student list via axios GET `/student`
- **Create.tsx**: Form component that POSTs new student data, then navigates back to home
- **Data Model**: `Student` interface with `id, name, course, email, phone` fields

### Backend Structure (REST API)
- **server.js**: Express app with MySQL connection pool (10 connections max)
- **Routes**:
  - `GET /student`: Returns all students from `student` table
  - `POST /create`: Inserts new student; accepts `name, course, email, phone` in JSON body
  - `GET /`: Health check endpoint
- **Database**: Uses parameterized queries for safety (e.g., `INSERT INTO student (name, course, email, phone) VALUES (?, ?, ?, ?)`)
- **Error Handling**: Basic console logging + HTTP error responses (500 for DB errors)

### Cross-Origin Communication
- Frontend hardcodes API URL: `http://localhost:8800/`
- Backend enables CORS with no restrictions (all origins allowed)
- Content-Type: `application/json` for both requests and responses

## Development Workflows

### Starting the Application
```bash
# Frontend (front-end/ directory)
npm run dev          # Runs Vite dev server on port 5173

# Backend (server/ directory)
npm run dev          # Uses nodemon to auto-reload on file changes
npm start            # One-time server start
```

### Building & Linting
```bash
# Frontend
npm run build        # TypeScript compile + Vite bundle (produces dist/)
npm run lint         # ESLint check with Prettier integration
npm run preview      # Preview production build locally
```

### Environment Setup (Backend)
- Backend uses `.env` file for database credentials (via `dotenv` package)
- Expected env vars: `DB_HOST`, `DB_USER`, `DB_PASS`, `DB_NAME`, `PORT`
- Defaults: localhost, root (no password), crud database, port 8800

## Code Patterns & Conventions

### Frontend Patterns
- **State Management**: Use React `useState` directly (no Redux/Context)
- **Form Handling**: Controlled inputs with `handleChange` that spreads existing state
- **Routing**: React Router v7 with `useNavigate` for programmatic navigation
- **HTTP Requests**: Mix of axios (Home.tsx) and fetch API (Create.tsx)—standardize to axios if adding new endpoints
- **TypeScript**: Interfaces declared in component files (e.g., `Student` interface in Home.tsx)
- **No Environment Variables**: API URLs are hardcoded; update both frontend and backend simultaneously when changing ports

### Backend Patterns
- **Connection Pool**: MySQL connection pool with 10 limit (already configured)
- **Query Format**: Always use parameterized queries to prevent SQL injection
- **Error Responses**: Consistency check—use `{ error: "..." }` format for error responses, `{ message: "..." }` for success
- **Route Handlers**: No middleware chains; simple req/res logic inline

### Styling
- **Bootstrap 5.3.8** is a dependency but not heavily used in current components
- CSS is minimal (App.css, index.css exist but are largely empty)
- Components use inline styles and semantic HTML (`<form>`, `<table>`)

## Key Dependencies & Why They Matter

- **React Router v7**: Enables page navigation without full reloads
- **axios**: Promise-based HTTP client used in Home.tsx
- **mysql2**: Connection pooling for better database resource management
- **express**: Lightweight Node.js framework (v5.2.1)
- **cors**: Required for frontend-to-backend cross-origin requests
- **dotenv**: Isolates sensitive database credentials
- **Vite**: Fast build tool and dev server with HMR

## ESLint & Type Safety

- **Config**: Flat config (`eslint.config.js`), uses TypeScript ESLint recommended rules
- **React-specific**: `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh` enabled
- **Prettier Integration**: `eslint-config-prettier` disables conflicting ESLint rules
- **No Auto-fix**: Developers manually run `npm run lint` (no pre-commit hooks observed)

## Common Tasks for AI Agents

### Adding a New Endpoint
1. Create route in `server.js` with parameterized queries
2. Update hardcoded API URL in React component if needed (or centralize in config)
3. Add TypeScript interface if new data structure
4. Test via `curl` or browser console

### Modifying Student Data Schema
- Update `Student` interface in Home.tsx
- Update form fields in Create.tsx (add `handleChange` entry and input)
- Update SQL INSERT/SELECT statements and env field names in backend
- Ensure MySQL `student` table schema matches

### Debugging
- **Frontend**: Browser DevTools (network tab shows API calls to localhost:8800)
- **Backend**: Console.log already used extensively; nodemon restarts on file save
- **Database**: Direct MySQL CLI queries recommended for data inspection

## Anti-Patterns to Avoid

- **Avoid hardcoding different API URLs per component**—if changing port, update in one place
- **Avoid mixing fetch and axios**—standardize to axios
- **Avoid unparameterized SQL queries**—always use `?` placeholders
- **Avoid inline component styling where Bootstrap classes suffice**—leverage existing dependency
