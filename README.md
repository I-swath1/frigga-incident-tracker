# PulseOps — Cloud Incident & Service Health Tracker

A full-stack MERN application built for tracking cloud infrastructure outages, service degradation, severity triage, and resolution workflows.

## Tech Stack
- **Frontend:** React 18, Vite 4, Axios
- **Backend:** Node.js, Express.js, Mongoose ODM
- **Database:** MongoDB Atlas
- **Developer Tooling:** VS Code + Frigga Labs `CodeZero` (`Code0`) Extension

## Project Structure

    frigga-incident-tracker/
    ├── backend/
    │   ├── config/db.js                    # MongoDB Atlas connection logic
    │   ├── controllers/incidentController.js # CRUD & aggregation stats handlers
    │   ├── middleware/errorHandler.js      # Centralized Mongoose Validation & CastError handler
    │   ├── models/Incident.js              # Strict Mongoose schema & enum validation
    │   ├── routes/incidentRoutes.js        # REST API route definitions
    │   ├── server.js                       # Express app entrypoint
    │   └── .env.example                    # Environment variable template
    └── frontend/
        └── src/
            ├── api/incidentApi.js          # Axios client wrapper
            ├── components/                 # StatsBar, IncidentForm, IncidentCard
            └── App.jsx                     # Main dashboard state & filtering

## Setup & Local Execution

### 1. Backend Setup

    cd backend
    cp .env.example .env
    # Update MONGO_URI in backend/.env with your MongoDB connection string
    npm install
    npm run dev

The API server starts on `http://localhost:5000`.

### 2. Frontend Setup

    cd frontend
    npm install
    npm run dev

The React dashboard starts on `http://localhost:5173`.

## API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health check endpoint |
| `GET` | `/api/incidents` | List all incidents (supports `?status=` and `?severity=` query filters) |
| `GET` | `/api/incidents/stats` | Aggregated incident counts grouped by status |
| `POST` | `/api/incidents` | Create a new cloud incident |
| `PATCH` | `/api/incidents/:id` | Update incident status, severity, or resolution notes |
| `DELETE` | `/api/incidents/:id` | Delete an incident record |

## Code0 Extension Usage Scenarios
1. **Workspace & Extension Integration:** Installed the official Frigga Labs `CodeZero` (`frigga.code0`) extension in VS Code and authenticated the workspace environment for repository indexing and architecture inspection.
2. **Backend Schema & Error Middleware Verification:** Structured `models/Incident.js` and `middleware/errorHandler.js` with strict enum validation (`serviceName`, `severity`, `status`) and centralized mapping of Mongoose `ValidationError` and `CastError` exceptions to HTTP `400` JSON responses.
3. **API Route & Aggregation Pipeline Structuring:** Separated `routes/incidentRoutes.js` and `controllers/incidentController.js`, registering `/api/incidents/stats` ahead of `/:id` so MongoDB aggregation queries do not collide with dynamic ObjectId parameter matching.
4. **Frontend-Backend Contract Alignment:** Synchronized Axios query parameters (`?status=` and `?severity=`) and `PATCH` payload fields (`status`, `resolutionNotes`) between `frontend/src/api/incidentApi.js` and the Express controllers.
