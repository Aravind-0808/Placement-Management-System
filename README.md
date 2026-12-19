# Placement Management System

A full-stack web application for managing campus placements, student applications, job postings, placement updates, and feedback.

## Features

### Students
- Register and log in.
- Update profile and upload resume.
- Browse and apply for jobs.
- Track application status.
- View placed students.
- View live placement updates.
- Browse the photo gallery.
- Submit feedback.
- Take mock aptitude and technical tests.

### Administrators
- Register and manage administrators.
- Create and manage job postings.
- Review student applications.
- Manage placed-student records.
- Publish placement updates.
- Manage the photo gallery.
- Review feedback.
- Manage registered users.

## Tech Stack

| Component | Technologies |
|---|---|
| Frontend | React, React Router, Material UI, Bootstrap |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Token (JWT), bcrypt |
| File Uploads | Multer |
| Reports | jsPDF, XLSX |

## Project Structure

```text
Placement-Management-System/
├── backend/
│   ├── Controller/
│   ├── Model/
│   ├── example.env
│   └── server.js
└── frontend/
    ├── public/
    └── src/
        ├── Components/
        ├── Pages/
        └── Styles/
```

## Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- MongoDB

## Installation and Setup

### 1. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create the environment configuration file:

```bash
cp example.env .env
```

Configure your `backend/.env` file:

```env
MONGO_URI=mongodb://localhost:27017/PMS
PORT=5000
```

Start the backend server:

```bash
npm start
```

The backend will run at:

`http://localhost:5000`

### 2. Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend application:

```bash
npm start
```

The frontend will run at:

`http://localhost:3000`

## API Routes

| Resource | Base Route |
|---|---|
| Users | `/api/users` |
| Jobs | `/api/jobs` |
| Placed Students | `/api/list` |
| Feedback | `/api/feedback` |
| Photo Gallery | `/api/photo` |
| Placement Updates | `/api/updates` |
| Applications | `/api/Application` |

## Application Overview

The Placement Management System provides a centralized platform for students and administrators to manage campus placement activities, streamline recruitment workflows, and track placement-related information.

**Built to simplify and organize the campus placement process.**
