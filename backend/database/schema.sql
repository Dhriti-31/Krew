-- KREW DATABASE SCHEMA

-- 1. USERS TABLE
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    college_id VARCHAR(100) UNIQUE NOT NULL,
    roll_number VARCHAR(50) NOT NULL,
    role VARCHAR(20) DEFAULT 'student',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. PROJECTS TABLE
CREATE TABLE projects (
    id SERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(100),
    tech_stack TEXT[],
    status VARCHAR(30) DEFAULT 'open',
    created_by INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_project_creator
        FOREIGN KEY (created_by)
        REFERENCES users(id)
        ON DELETE CASCADE
);

-- 3. TEAMS TABLE
CREATE TABLE teams (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    project_id INTEGER,
    team_lead_id INTEGER NOT NULL,
    max_members INTEGER DEFAULT 6,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (project_id)
        REFERENCES projects(id)
        ON DELETE SET NULL,

    FOREIGN KEY (team_lead_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);

-- 3. TEAM MEMBERS TABLE
CREATE TABLE team_members (
    id SERIAL PRIMARY KEY,
    team_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    role VARCHAR(30) DEFAULT 'member',
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (team_id)
        REFERENCES teams(id)
        ON DELETE CASCADE,

    FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    UNIQUE (team_id, user_id)
);
-- 5. COMMUNITIES TABLE
CREATE TABLE communities (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    created_by INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (created_by)
        REFERENCES users(id)
        ON DELETE CASCADE
);

-- 6. COMMUNITY MEMBERS TABLE
CREATE TABLE community_members (
    id SERIAL PRIMARY KEY,
    community_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    role VARCHAR(30) DEFAULT 'member',
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (community_id)
        REFERENCES communities(id)
        ON DELETE CASCADE,

    FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    UNIQUE (community_id, user_id)
);

-- 7. COMMUNITY GROUPS TABLE
CREATE TABLE community_groups (
    id SERIAL PRIMARY KEY,
    community_id INTEGER NOT NULL,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    group_type VARCHAR(30) DEFAULT 'discussion',
    created_by INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (community_id)
        REFERENCES communities(id)
        ON DELETE CASCADE,

    FOREIGN KEY (created_by)
        REFERENCES users(id)
        ON DELETE CASCADE
);

-- 8. MESSAGES TABLE
CREATE TABLE messages (
    id SERIAL PRIMARY KEY,
    sender_id INTEGER NOT NULL,
    team_id INTEGER,
    group_id INTEGER,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (sender_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    FOREIGN KEY (team_id)
        REFERENCES teams(id)
        ON DELETE CASCADE,

    FOREIGN KEY (group_id)
        REFERENCES community_groups(id)
        ON DELETE CASCADE,

    CHECK (
        (team_id IS NOT NULL AND group_id IS NULL)
        OR
        (team_id IS NULL AND group_id IS NOT NULL)
    )
);

-- 9. CONNECTIONS TABLE
CREATE TABLE connections (
    id SERIAL PRIMARY KEY,
    sender_id INTEGER NOT NULL,
    receiver_id INTEGER NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (sender_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    FOREIGN KEY (receiver_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    UNIQUE (sender_id, receiver_id),

    CHECK (sender_id <> receiver_id),

    CHECK (status IN ('pending', 'accepted', 'rejected'))
);

-- 10. PROBLEMS TABLE
CREATE TABLE problems (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(100),
    affected_people TEXT,
    tech_solution_potential VARCHAR(20) DEFAULT 'maybe',
    status VARCHAR(30) DEFAULT 'open',
    created_by INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (created_by)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CHECK (
        tech_solution_potential IN ('yes', 'no', 'maybe')
    ),

    CHECK (
        status IN ('open', 'in_discussion', 'solving', 'solved')
    )
);

-- 11. PROBLEM EXPERIENCES TABLE
CREATE TABLE problem_experiences (
    id SERIAL PRIMARY KEY,
    problem_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    shared_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (problem_id)
        REFERENCES problems(id)
        ON DELETE CASCADE,

    FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    UNIQUE (problem_id, user_id)
);

-- 12. PROBLEM SUGGESTIONS TABLE
CREATE TABLE problem_suggestions (
    id SERIAL PRIMARY KEY,
    problem_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    suggestion TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (problem_id)
        REFERENCES problems(id)
        ON DELETE CASCADE,

    FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);

ALTER TABLE users
ADD COLUMN bio TEXT DEFAULT '',
ADD COLUMN skills TEXT[] DEFAULT '{}',
ADD COLUMN interests TEXT[] DEFAULT '{}',
ADD COLUMN profile_picture_url TEXT;

CREATE TABLE team_join_requests (
    id SERIAL PRIMARY KEY,
    team_id INTEGER NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status VARCHAR(20) DEFAULT 'pending'
        CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (team_id, user_id)
);