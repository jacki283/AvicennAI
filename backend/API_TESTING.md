# API Testing Guide

## Prerequisites

Make sure you have:
1. Node.js installed
2. MongoDB running locally (or configured in .env)
3. Backend running on http://localhost:5000

## Testing with Thunder Client, Postman, or cURL

### 1. SIGN UP

**URL:** `POST http://localhost:5000/api/auth/signup`

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "firstName": "Juan",
  "lastName": "Pérez",
  "email": "juan@example.com",
  "password": "SecurePassword123",
  "confirmPassword": "SecurePassword123"
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "message": "User created successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "firstName": "Juan",
    "lastName": "Pérez",
    "email": "juan@example.com"
  }
}
```

---

### 2. LOGIN

**URL:** `POST http://localhost:5000/api/auth/login`

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "email": "juan@example.com",
  "password": "SecurePassword123"
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "firstName": "Juan",
    "lastName": "Pérez",
    "email": "juan@example.com"
  }
}
```

---

### 3. GET CURRENT USER (Protected)

**URL:** `GET http://localhost:5000/api/auth/me`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
```

**Expected Response (200):**
```json
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "firstName": "Juan",
    "lastName": "Pérez",
    "email": "juan@example.com",
    "createdAt": "2026-01-27T12:34:56.789Z",
    "updatedAt": "2026-01-27T12:34:56.789Z",
    "lastLogin": "2026-01-27T12:34:56.789Z"
  }
}
```

---

### 4. LOGOUT

**URL:** `POST http://localhost:5000/api/auth/logout`

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

---

## Error Examples

### Email Already Exists (409)
```json
{
  "success": false,
  "message": "Email already registered"
}
```

### Invalid Credentials (401)
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

### Missing Fields (400)
```json
{
  "success": false,
  "message": "All fields are required"
}
```

### Invalid Token (401)
```json
{
  "success": false,
  "message": "Invalid token"
}
```

---

## Step-by-Step Testing

1. **Create a new user:** Sign up with unique email
2. **Login:** Use the same email and password
3. **Save the token:** Copy the token from the response
4. **Get user info:** Use /me endpoint with the token
5. **Test expired token:** Leave it for 7+ days (or modify JWT expiry in auth.js for testing)

---

## Frontend Integration

The frontend uses `AuthService` which:
- Automatically stores token in localStorage
- Sends token with all protected endpoints
- Clears token on logout
- Redirects to login on 401 error
