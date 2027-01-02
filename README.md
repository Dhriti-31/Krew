# Krew — Build Together. Solve Real Problems.

**Find your people. Validate your ideas. Build what matters.**

Krew is a college-focused collaboration platform designed to help students discover people, explore real-world problems, form teams, and build meaningful technology projects together.

Krew brings three important parts of student innovation into one platform:

- **People** — Discover students, their skills, interests, and potential collaborators.
- **Problems** — Share real-world and campus problems, validate shared experiences, and explore solutions.
- **Projects** — Turn promising ideas into collaborative projects with the right people.

> **Project status:** Actively under development. The backend foundation, core API workflows, and frontend authentication flow are implemented. Integration of the remaining frontend modules is ongoing.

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

Krew aims to simplify that journey.

The platform brings student discovery, problem validation, team formation, communities, and project showcases together — helping students move from **"I have an idea"** to **"Let's build it."**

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
- Use announcement groups for community updates.
- Send and retrieve group messages.

### 4. Krew Problem Lab

A space for students to bring forward genuine problems that could benefit from technology-based solutions.

- Publish problems with descriptions and categories.
- Explore problems shared by other students.
- Validate problems by confirming: "I've faced this too."
- Suggest possible solutions.
- Track problem status.

### 5. Projects

- Publish projects with descriptions, categories, and technology stacks.
- Discover projects created by other students.
- View project details.
- Allow project creators to update their projects.

### 6. Authentication and Profiles

- Student registration and login.
- College ID and roll number collection during signup.
- Password hashing on the backend.
- JWT-based authentication.
- Persistent authentication state.
- Protected frontend routes.
- Logout functionality.
- Retrieve and update authenticated user profiles.

---

## What Makes Krew Different?

Krew is being designed around a **problem-first approach to collaboration**.

A typical project platform starts with people looking for projects. Krew also gives students a place to identify and validate problems before deciding what to build.

### The Krew journey

1. A student shares a genuine problem.
2. Other students validate whether they have experienced it.
3. Students discuss and suggest possible solutions.
4. A promising problem becomes a project opportunity.
5. Interested students form a team and work towards a solution.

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
| Database | PostgreSQL | Relational data storage |
| Database driver | node-postgres (`pg`) | PostgreSQL connectivity |
| Authentication | JSON Web Tokens | Authenticated API access |
| Password security | bcrypt | Password hashing |
| API testing | Postman | Manual API testing |
| Version control | Git and GitHub | Source control and collaboration |

---

## Architecture

Krew follows a frontend–backend–database architecture.

```text
┌────────────────────────────────────┐
│           React Frontend           │
│          Vite + Tailwind CSS       │
│                                    │
│  Pages · Components · Context      │
│  Routing · Authentication State    │
└──────────────────┬─────────────────┘
                   │
                   │ HTTP / REST API
                   ▼
┌────────────────────────────────────┐
│         Node.js + Express          │
│                                    │
│  Routes · Controllers · Middleware │
│  Authentication · Business Logic  │
└──────────────────┬─────────────────┘
                   │
                   │ SQL Queries
                   ▼
┌────────────────────────────────────┐
│             PostgreSQL             │
│                                    │
│ Users · Teams · Projects           │
│ Communities · Problems · Messages  │
└────────────────────────────────────┘
```

The frontend communicates with the backend through reusable API services. Protected requests include JWT authentication tokens.

---

## Project Structure

```text
krew/
│
├── backend/
│   ├── database/
│   │   └── schema.sql
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   └── server.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
├── src/
│   ├── components/
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   └── Dashboard.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
└── README.md
```

*This is a representative structure. Additional frontend pages, components, and backend modules are part of the repository.*

---

## Getting Started

### Prerequisites

Install the following:

- Node.js and npm
- PostgreSQL
- Git
- Visual Studio Code or another code editor

### 1. Clone the repository

```bash
git clone <REPOSITORY_URL>
cd krew
```

Replace `<REPOSITORY_URL>` with the GitHub repository URL.

### 2. Install frontend dependencies

From the project root:

```bash
npm install
```

### 3. Set up PostgreSQL

1. Start PostgreSQL.
2. Create a database named `krew_db`.
3. Execute the SQL in `backend/database/schema.sql` against that database.

### 4. Install backend dependencies

```bash
cd backend
npm install
```

### 5. Configure environment variables

Create a `.env` file inside the `backend/` directory.

```env
PORT=5000

DB_USER=your_postgres_username
DB_HOST=localhost
DB_NAME=krew_db
DB_PASSWORD=your_postgres_password
DB_PORT=5432

JWT_SECRET=replace_with_a_long_random_secret
```

Use your own local credentials.

**Security note:** Never commit `.env`, database passwords, JWT secrets, or access tokens to GitHub.

### 6. Start the backend

From the `backend/` directory:

```bash
npm run dev
```

Backend address:

```text
http://localhost:5000
```

### 7. Start the frontend

Open a second terminal at the repository root:

```bash
npm run dev
```

Vite will provide the frontend URL, commonly:

```text
http://localhost:5173
```

**Important:** Both frontend and backend development servers must remain running while testing the application.

---

## Environment Variables

The backend expects:

| Variable | Description |
|---|---|
| `PORT` | Express server port |
| `DB_USER` | PostgreSQL username |
| `DB_HOST` | PostgreSQL host |
| `DB_NAME` | Database name |
| `DB_PASSWORD` | PostgreSQL password |
| `DB_PORT` | PostgreSQL port |
| `JWT_SECRET` | Secret used to sign and verify JWTs |

Never publish actual secret values.

---

## API Overview

The backend exposes the following API groups:

| API group | Base path | Main capabilities |
|---|---|---|
| Authentication | `/api/auth` | Signup, login, current user, profile update |
| Users | `/api/users` | Student directory and user information |
| Connections | `/api/connections` | Connection requests and management |
| Teams | `/api/teams` | Team creation, discovery, join requests, approvals |
| Communities | `/api/communities` | Communities, membership, groups, messages |
| Problem Lab | `/api/problems` | Publish, discover, validate, suggest, update status |
| Projects | `/api/projects` | Create, discover, view, and update projects |

Protected endpoints require a valid JWT:

```http
Authorization: Bearer <token>
```

Refer to `backend/src/routes/` for the current endpoint definitions and request formats.

---

## Development Status

| Area | Status |
|---|---|
| PostgreSQL schema | Implemented |
| Backend server | Implemented |
| Authentication APIs | Implemented and manually tested |
| Profile APIs | Implemented and manually tested |
| Student directory API | Implemented and manually tested |
| Connections API | Core workflows tested |
| Teams API | Core workflows tested |
| Communities API | Core workflows tested |
| Problem Lab API | Core workflows tested |
| Projects API | Core workflows tested |
| Frontend API service | Implemented |
| Signup and login integration | Working locally |
| Authentication context | Implemented |
| Protected routes | Implemented and tested |
| Dashboard logout | Implemented and tested |
| Dynamic dashboard data | Pending |
| Remaining frontend integrations | In progress |
| Automated testing | Planned |
| Deployment | Planned |

*Testing currently consists primarily of local workflow and manual API testing. This is not a complete automated test suite, security audit, or production-readiness assessment.*

---

## Roadmap

- [x] Establish the React + Vite frontend.
- [x] Set up the Node.js + Express backend.
- [x] Design the PostgreSQL database schema.
- [x] Implement JWT-based authentication.
- [x] Build core APIs for users, connections, teams, communities, Problem Lab, and projects.
- [x] Test core backend workflows using Postman.
- [x] Create a reusable frontend API service.
- [x] Integrate signup and login.
- [x] Implement shared authentication state.
- [x] Add protected frontend routes.
- [x] Implement logout.
- [ ] Make the dashboard dynamic.
- [ ] Connect profiles and student discovery to live data.
- [ ] Integrate connections and team workflows.
- [ ] Integrate communities and messaging.
- [ ] Integrate Problem Lab and project workflows.
- [ ] Complete end-to-end testing.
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

<p align="center">

**Krew — Find your people. Validate your ideas. Build what matters.**

</p>