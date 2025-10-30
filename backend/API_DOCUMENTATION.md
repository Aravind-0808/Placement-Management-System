# Backend API Documentation - Role Management

## Overview
The backend now supports 4 distinct user roles:
- **Alumni** - Former students who have graduated
- **Student** - Current students seeking placement
- **Admin** - System administrators with management access
- **SuperAdmin** - Highest level administrators with full system access

---

## User Endpoints

### 1. Register User
**POST** `/api/users/`

Register a new user with role-based requirements.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "role": "student",  // alumni | student | admin | superadmin
  "department": "Computer Science",
  "resume": "file upload (optional for admin/superadmin)"
}
```

**Response:**
```json
{
  "message": "Student registered successfully",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    "department": "Computer Science",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

**Notes:**
- Admin and SuperAdmin roles don't require resume upload
- Students and Alumni should upload resume
- Password is automatically hashed

---

### 2. Login
**POST** `/api/users/login`

Authenticate user and get role-based redirect path.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "message": "Welcome, Student!",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    "department": "Computer Science"
  },
  "redirectTo": "/student/dash"
}
```

**Role-based Redirects:**
- Alumni → `/alumini/dash`
- Student → `/student/dash`
- Admin → `/admin/dash`
- SuperAdmin → `/superadmin/dash`

---

### 3. Get All Users
**GET** `/api/users/`

Get all users or filter by role.

**Query Parameters:**
- `role` (optional) - Filter by role: alumni, student, admin, superadmin

**Examples:**
- Get all users: `/api/users/`
- Get only students: `/api/users/?role=student`
- Get only admins: `/api/users/?role=admin`

**Response:**
```json
{
  "count": 10,
  "role": "student",
  "users": [...]
}
```

---

### 4. Get Users by Role
**GET** `/api/users/role/:role`

Get all users with a specific role.

**Examples:**
- `/api/users/role/alumni`
- `/api/users/role/student`
- `/api/users/role/admin`
- `/api/users/role/superadmin`

**Response:**
```json
{
  "role": "student",
  "count": 5,
  "users": [...]
}
```

---

### 5. Get User by ID
**GET** `/api/users/:id`

Get a specific user by their ID.

---

### 6. Update User
**PUT** `/api/users/:id`

Update user information.

---

### 7. Delete User
**DELETE** `/api/users/:id`

Delete a user account.

---

## Role Management Endpoints

### 1. Get Role Statistics
**GET** `/api/roles/stats`

Get count of users for each role.

**Response:**
```json
{
  "total": 100,
  "alumni": 45,
  "student": 40,
  "admin": 10,
  "superadmin": 5
}
```

---

### 2. Get Available Roles
**GET** `/api/roles/list`

Get list of all available roles with descriptions.

**Response:**
```json
{
  "roles": [
    {
      "value": "alumni",
      "label": "Alumni",
      "description": "Former students who have graduated"
    },
    {
      "value": "student",
      "label": "Student",
      "description": "Current students seeking placement"
    },
    {
      "value": "admin",
      "label": "Admin",
      "description": "System administrator with management access"
    },
    {
      "value": "superadmin",
      "label": "Super Admin",
      "description": "Highest level administrator with full system access"
    }
  ]
}
```

---

### 3. Change User Role
**PUT** `/api/roles/change/:userId`

Change a user's role (SuperAdmin only).

**Request Body:**
```json
{
  "newRole": "admin",
  "requestorRole": "superadmin"
}
```

**Response:**
```json
{
  "message": "User role changed from student to admin",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "oldRole": "student",
    "newRole": "admin"
  }
}
```

**Note:** Only SuperAdmin can change user roles.

---

## Role-Based Access Control

The backend includes middleware for role-based authorization:

### Available Middleware:
- `checkRole(['alumni', 'admin'])` - Custom role checker
- `isAlumni` - Alumni only
- `isStudent` - Student only
- `isAdmin` - Admin only
- `isSuperAdmin` - SuperAdmin only
- `isAdminOrSuperAdmin` - Admin or SuperAdmin
- `isStudentOrAlumni` - Student or Alumni
- `isAnyUser` - Any authenticated user

### Usage Example:
```javascript
const { isAdminOrSuperAdmin } = require('./Middleware/roleAuth');

router.post('/admin-only-route', isAdminOrSuperAdmin, (req, res) => {
  // This route is protected - only admins and superadmins can access
});
```

---

## User Model Schema

```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (required, enum: ['alumni', 'admin', 'student', 'superadmin']),
  department: String (required),
  resume: String (optional, base64 encoded),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

---

## Error Codes

- **400** - Bad Request (invalid input, validation errors)
- **401** - Unauthorized (not authenticated)
- **403** - Forbidden (insufficient permissions)
- **404** - Not Found (user/resource doesn't exist)
- **500** - Internal Server Error

---

## Notes

1. **Password Security**: All passwords are hashed using bcrypt before storage
2. **Resume Upload**: Only required for students and alumni roles
3. **Role Validation**: Role field is validated against enum values
4. **Response Security**: Password field is never returned in API responses
5. **Timestamps**: All user records include createdAt and updatedAt timestamps
