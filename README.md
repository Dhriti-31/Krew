# Krew — Build Together. Solve Real Problems.

Krew is a college-focused collaboration platform designed to help students discover people, ideas, and opportunities to build meaningful technology projects together.

Instead of being just another student directory, Krew aims to connect three things:

- **People** — discover students, their skills, and potential teammates.
- **Problems** — share real-world or campus problems, validate shared experiences, and discuss possible solutions.
- **Projects** — turn promising ideas into teams and collaborative projects.

> **Project status:** In active development. The backend foundation and core API workflows have been implemented and tested. Frontend-to-backend integration is the next major milestone.

---

## Table of Contents

- [Why Krew?](#why-krew)
- [Core Features](#core-features)
- [What Makes Krew Different](#what-makes-krew-different)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Overview](#api-overview)
- [Development Status](#development-status)
- [Roadmap](#roadmap)
- [Contributing](#contributing)

---

## Why Krew?

Students often have ideas but struggle to find people with complementary skills, validate whether a problem is worth solving, or organize a team to build a solution.

Krew is being developed to make that process easier.

The platform brings student discovery, problem validation, team formation, communities, and project showcases into one place — helping students move from **“I have an idea”** to **“Let's build it.”**

## Core Features

### 1. Student Discovery
- Browse student profiles.
- Explore skills and interests.
- View individual student profiles.
- Send and manage connection requests.

### 2. Team Formation
- Create project teams.
- Discover existing teams.
- Request to join a team.
- Allow team leads to review join requests.
- View team details and members.

### 3. Communities
- Create and discover student communities.
- Join communities and view their members.
- Create community groups.
- Use an announcements group for community updates.
- Send and retrieve group messages.

### 4. Krew Problem Lab
A space for students to bring forward genuine problems that could benefit from a technology-based solution.

- Publish problems with descriptions and categories.
- Explore problems shared by other students.
- Validate a problem by confirming: “I've faced this too.”
- Suggest possible solutions.
- Track a problem's status as it progresses.

### 5. Projects
- Publish projects with descriptions, categories, and technology stacks.
- Discover projects created by other students.
- View project details.
- Allow project creators to update their own projects.

### 6. Authentication and Profiles
- Student signup and login.
- Password hashing.
- Token-based authentication.
- Retrieve and update the authenticated user's profile.

---

## What Makes Krew Different?

Krew is being designed around a problem-first approach to collaboration.

A typical project platform starts with people looking for projects. Krew also gives students a place to identify and validate problems before deciding what to build.

**The intended journey:**

1. A student shares a genuine problem.
2. Other students validate whether they have experienced it.
3. Students discuss and suggest possible solutions.
4. A promising problem can become a project opportunity.
5. Interested students can form a team and work towards a solution.

The goal is to encourage collaboration grounded in real needs rather than ideas alone.

---

## Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React | Component-based user interface |
| Frontend tooling | Vite | Development server and build tooling |
| Styling | Tailwind CSS | Utility-first styling |
| Routing | React Router | Client-side navigation |
| Backend | Node.js | JavaScript runtime |
| API framework | Express | REST API and server routes |
| Database | PostgreSQL | Persistent relational data |
| Database driver | node-postgres (`pg`) | PostgreSQL access from Node.js |
| Authentication | JSON Web Tokens (JWT) | Authenticated API access |
| Password security | bcrypt | Password hashing |
| API testing | Postman | Manual API testing |
| Version control | Git and GitHub | Source control and collaboration |

---

## Architecture

Krew follows a frontend–backend–database architecture.

```text
┌──────────────────────────────────┐
│          React Frontend           │
│       Vite + Tailwind CSS         │
│                                  │
│  Pages · Components · Routing    │
└────────────────┬─────────────────┘
                 │
                 │ HTTP / REST API
                 ▼
┌──────────────────────────────────┐
│        Node.js + Express          │
│                                  │
│  Routes · Controllers ·          │
│  Authentication Middleware       │
└────────────────┬─────────────────┘
                 │
                 │ SQL queries
                 ▼
┌──────────────────────────────────┐
│          PostgreSQL              │
│                                  │
│ Users · Teams · Projects ·       │
│ Communities · Problems ·         │
│ Connections · Messages           │
└──────────────────────────────────┘
```

The backend exposes REST endpoints. Protected endpoints use JWT authentication, and the backend applies ownership or role checks where required.

---

## Project Structure

The repository is organized into frontend and backend code.

```text
krew/
├── backend/
│   ├── database/
│   │   └── schema.sql
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   └── server.js
│   ├── .env                 # Create locally;
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
├── src/                     # React application
│   ├── components/
│   ├── context/
│   ├── pages/
│   └── ...
│
├── index.html
├── package.json
└── README.md
```

*The frontend tree above is intentionally abbreviated; folders may evolve as the application develops.*

---

## Getting Started

### Prerequisites

Install the following before running Krew:

- Node.js and npm
- PostgreSQL
- Git
- A code editor such as Visual Studio Code

### 1. Clone the repository

```bash
git clone <REPOSITORY_URL>
cd krew
```

Replace `<REPOSITORY_URL>` with the repository's GitHub URL.

### 2. Install frontend dependencies

From the project root:

```bash
npm install
```

### 3. Set up the database

1. Start PostgreSQL.
2. Create a database named `krew_db` (or update the database name in your environment configuration).
3. Execute the SQL in `backend/database/schema.sql` against that database.

### 4. Install backend dependencies

```bash
cd backend
npm install
```

### 5. Configure backend environment variables

Create a `.env` file inside the `backend/` directory. Use the variable names below and supply your own local values.

```env
PORT=5000

DB_USER=your_postgres_username
DB_HOST=localhost
DB_NAME=krew_db
DB_PASSWORD=your_postgres_password
DB_PORT=5432

JWT_SECRET=replace_with_a_long_random_secret
```

**Important:** Never commit `.env`, database passwords, JWT secrets, or access tokens to GitHub.

### 6. Start the backend

From the `backend/` directory:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

### 7. Start the frontend

Open a second terminal at the repository root:

```bash
npm run dev
```

Vite prints the local frontend URL in the terminal (commonly `http://localhost:5173`).

---

## Environment Variables

The backend expects the following variables:

| Variable | Description |
|---|---|
| `PORT` | Port used by the Express server |
| `DB_USER` | PostgreSQL username |
| `DB_HOST` | PostgreSQL host |
| `DB_NAME` | Database name |
| `DB_PASSWORD` | PostgreSQL password |
| `DB_PORT` | PostgreSQL port |
| `JWT_SECRET` | Secret used to sign and verify JWTs |

Use your own local credentials. Do not share or commit secret values.

---

## API Overview

The backend currently exposes these API groups. Protected routes require a valid JWT in the request header:

```http
Authorization: Bearer <token>
```

| API group | Base path | Main capabilities |
|---|---|---|
| Authentication | `/api/auth` | Signup, login, current user, profile update |
| Users | `/api/users` | Student directory and user information |
| Connections | `/api/connections` | Requests, acceptance, rejection, and connections |
| Teams | `/api/teams` | Team creation, discovery, join requests, approvals |
| Communities | `/api/communities` | Communities, membership, groups, messages |
| Problem Lab | `/api/problems` | Publish, discover, validate, suggest, update status |
| Projects | `/api/projects` | Create, discover, view, and update projects |

For local API testing, run the backend and use Postman with the routes above. Refer to the route files in `backend/src/routes/` for the current endpoint definitions and request formats.

---

## Development Status

The backend's core workflows have been exercised locally using Postman and PostgreSQL.

| Area | Current status |
|---|---|
| Database schema | Implemented |
| Authentication APIs | Implemented and tested |
| Profile APIs | Implemented and tested |
| Student directory API | Implemented and tested |
| Connections API | Core request and acceptance flow tested |
| Teams API | Core creation and join-approval flow tested |
| Communities API | Core membership and messaging flow tested |
| Problem Lab API | Core publishing, validation, suggestions, and status flow tested |
| Projects API | Core create, read, and update flow tested |
| Frontend pages | Initial UI developed; integration is ongoing |
| Frontend–backend integration | Next major milestone |
| Real-time messaging and notifications | Planned |
| Deployment | Planned |

Testing so far is local workflow testing, not a complete automated test suite, security audit, or production-readiness assessment.

---

## Roadmap

- [x] Establish the React + Vite frontend foundation.
- [x] Set up the Node.js + Express backend.
- [x] Design the initial PostgreSQL schema.
- [x] Implement JWT-based authentication.
- [x] Implement core APIs for users, connections, teams, communities, Problem Lab, and projects.
- [x] Exercise the main API workflows locally using Postman.
- [ ] Create a shared frontend API service.
- [ ] Integrate signup, login, and authentication state.
- [ ] Connect frontend pages to live backend data.
- [ ] Complete end-to-end testing across user journeys.
- [ ] Add automated tests and strengthen validation and security.
- [ ] Implement real-time messaging and notifications.
- [ ] Deploy the application.
- [ ] Gather student feedback and iterate.

---

## Contributing

Krew is an actively developed project. Contributions, feedback, and ideas that improve the student collaboration experience are welcome.

Before contributing:

1. Check the existing project structure and conventions.
2. Create a focused branch for your change.
3. Keep commits clear and descriptive.
4. Test the affected workflow before opening a pull request.
5. Never commit secrets, local environment files, or access tokens.

---

**Krew — Find your people. Validate your ideas. Build what matters.**
