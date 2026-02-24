# SmartEducation Platform

A comprehensive educational management system that enables students, teachers, and parents to interact, manage courses, and communicate effectively in an integrated environment.

## 🎯 Overview

SmartEducation is a full-stack web application built with Node.js, Express, and SQLite. It provides a unified platform for educational institutions to manage courses, user registrations, and messaging between different user types (students, teachers, and parents).

## ✨ Features

- **Multi-User System**: Support for students, teachers, and parents with role-based access
- **Course Management**: Browse available courses with instructor information
- **User Registration**: Secure registration system with unique username and email validation
- **Messaging System**: Contact form for users to send messages and inquiries
- **Responsive Frontend**: Single-page application with intuitive user interface
- **RESTful API**: Well-structured backend APIs for all operations
- **Persistent Storage**: SQLite database with automatic initialization and seeding

## 🛠️ Tech Stack

- **Backend**: Node.js with Express.js framework
- **Database**: SQLite3
- **Frontend**: HTML5, CSS, JavaScript (Vanilla)
- **Middleware**: CORS for cross-origin requests
- **Package Manager**: npm

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)
- Basic understanding of REST APIs

## 🚀 Installation & Setup

### 1. Clone or Navigate to Project Directory

```bash
cd path/to/smarteducation
```

### 2. Install Dependencies

```bash
npm install
```

This will install the following packages:
- `express` - Web framework
- `sqlite3` - Database driver
- `cors` - Cross-Origin Resource Sharing middleware

### 3. Start the Server

```bash
npm start
```

The server will start and display:
```
SmartEducation backend running on http://localhost:3000
```

### 4. Access the Application

Open your browser and navigate to:
- Full URL: `http://localhost:3000/Smarteducation.html`
- Short URL: `http://localhost:3000/`

## 📁 Project Structure

```
smarteducation/
├── server.js              # Express server and API endpoints
├── db.js                  # Database initialization and utilities
├── package.json           # Project dependencies and metadata
├── Smarteducation.html    # Frontend single-page application
├── README.md              # This file
└── database.sqlite        # SQLite database (auto-created)
```

## 🔌 API Endpoints

### Get All Courses

```http
GET /api/courses
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Data Structures",
    "code": "CS201",
    "instructor": "Dr. Sarah Johnson"
  },
  {
    "id": 2,
    "name": "Calculus II",
    "code": "MATH202",
    "instructor": "Prof. Michael Chen"
  }
]
```

### Submit Message/Contact Form

```http
POST /api/messages
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "I have a question about the course registration process."
}
```

**Response:**
```json
{
  "success": true
}
```

### User Registration

```http
POST /api/register
Content-Type: application/json

{
  "username": "newstudent",
  "email": "student@college.edu",
  "password": "securepassword",
  "fullname": "Jane Doe",
  "usertype": "student"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Registration successful!"
}
```

**User Types:** `student`, `teacher`, `parent`

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE,
  email TEXT UNIQUE,
  password TEXT,
  fullname TEXT,
  usertype TEXT,
  created_at TEXT
)
```

### Courses Table
```sql
CREATE TABLE courses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  code TEXT,
  instructor TEXT
)
```

### Messages Table
```sql
CREATE TABLE messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT,
  message TEXT,
  created_at TEXT
)
```

## 🔐 Demo Credentials

The application comes with pre-populated demo users for testing:

| Username | Email | Password | Full Name | Role |
|----------|-------|----------|-----------|------|
| student | student@college.edu | 123456 | John Doe | Student |
| teacher | teacher@college.edu | 123456 | Dr. Sarah Johnson | Teacher |
| parent | parent@email.com | 123456 | Robert Doe | Parent |

### Sample Courses

- **Data Structures** (CS201) - Dr. Sarah Johnson
- **Calculus II** (MATH202) - Prof. Michael Chen
- **Physics I** (PHY101) - Dr. Amanda Rodriguez
- **English Composition** (ENG102) - Prof. James Wilson

## 🔍 Troubleshooting

### Port Already in Use
If port 3000 is already in use, you can specify a different port:
```bash
PORT=3001 npm start
```

### Database Errors
The database file will be automatically created on first run. If you encounter issues:
1. Delete `database.sqlite` file
2. Restart the server
3. The database will be re-initialized with seed data

### CORS Issues
CORS is enabled by default for all origins. If you need to restrict it, modify the `server.js` file.

## 🤝 Contributing

We welcome contributions to improve SmartEducation! To contribute:

1. Create a feature branch
2. Make your changes
3. Ensure the application runs without errors
4. Submit a pull request with a clear description of changes

## 📝 Future Enhancements

- User authentication and JWT tokens
- Course enrollment functionality
- Grade management system
- Discussion forums
- Email notifications
- Mobile app version
- Advanced search and filtering
- User profile management

## 📄 License

This project is open source and available under the MIT License.

## 📧 Support

For issues, questions, or suggestions, please open an issue in the repository or contact the development team.

---

**Last Updated:** February 2026  
**Version:** 1.0.0
