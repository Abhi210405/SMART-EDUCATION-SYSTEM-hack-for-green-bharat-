# SmartEducation (Backend + Frontend)

This workspace contains a single-page frontend (`Smarteducation.html`) and a minimal Node.js + Express backend with SQLite.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
npm start
```

The server serves the frontend and provides two API endpoints:

- `GET /api/courses` - lists available courses
- `POST /api/messages` - saves a contact/message entry to the database

Open `http://localhost:3000/Smarteducation.html` in your browser (or just `http://localhost:3000/`).

The project uses `database.sqlite` (created automatically).
