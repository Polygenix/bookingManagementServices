# Rider Management API Documentation

## Overview
Separate API system for managing riders with admin-only registration. Only admins can create new rider accounts.

## Base URL
```
/api/riders
```

---

## Endpoints

### 1. Rider Login (Public)
**Endpoint:** `POST /api/riders/login`

**Description:** Allow riders to login with their email and password

**Request Body:**
```json
{
  "email": "rider@example.com",
  "password": "password123"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Rider login successful",
  "data": {
    "rider": {
      "id": "rider_id",
      "name": "John Rider",
      "email": "rider@example.com",
      "phone": "9876543210",
      "vehicleType": "bike",
      "status": "active",
      "isVerified": true
    },
    "token": "jwt_token_here"
  }
}
```

---

### 2. Create Rider (Admin Only)
**Endpoint:** `POST /api/riders/create`

**Description:** Admin creates a new rider account

**Authentication:** Required (Bearer Token with admin role)

**Request Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

**Request Body:**
```json
{
  "name": "John Rider",
  "email": "rider@example.com",
  "phone": "9876543210",
  "password": "SecurePass123",
  "vehicleType": "bike",
  "licenseNumber": "DL-1234567"
}
```

**Response (Success - 201):**
```json
{
  "success": true,
  "message": "Rider registered successfully by admin",
  "data": {
    "rider": {
      "id": "rider_id",
      "name": "John Rider",
      "email": "rider@example.com",
      "phone": "9876543210",
      "vehicleType": "bike",
      "licenseNumber": "DL-1234567",
      "status": "active",
      "isVerified": false
    },
    "token": "jwt_token_here"
  }
}
```

**Validation Rules:**
- All fields are required
- Password must be at least 8 characters
- vehicleType must be: `bike`, `auto`, or `car`
- Email must be unique
- License number must be unique

---

### 3. Get All Riders (Admin Only)
**Endpoint:** `GET /api/riders`

**Description:** Fetch all riders with optional filters

**Authentication:** Required (Bearer Token with admin role)

**Request Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

**Query Parameters:**
- `status` (optional): `active`, `inactive`, or `suspended`
- `isVerified` (optional): `true` or `false`

**Example:**
```
GET /api/riders?status=active&isVerified=true
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Riders fetched successfully",
  "count": 5,
  "data": [
    {
      "_id": "rider_id_1",
      "name": "John Rider",
      "email": "rider1@example.com",
      "phone": "9876543210",
      "vehicleType": "bike",
      "status": "active",
      "isVerified": true,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

### 4. Get Rider By ID (Admin Only)
**Endpoint:** `GET /api/riders/:id`

**Description:** Fetch a specific rider by ID

**Authentication:** Required (Bearer Token with admin role)

**Request Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Rider fetched successfully",
  "data": {
    "_id": "rider_id",
    "name": "John Rider",
    "email": "rider@example.com",
    "phone": "9876543210",
    "vehicleType": "bike",
    "licenseNumber": "DL-1234567",
    "status": "active",
    "isVerified": true,
    "createdBy": "admin_id",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 5. Update Rider Status (Admin Only)
**Endpoint:** `PATCH /api/riders/:id/status`

**Description:** Update rider's status (active, inactive, or suspended)

**Authentication:** Required (Bearer Token with admin role)

**Request Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

**Request Body:**
```json
{
  "status": "suspended"
}
```

**Valid Status Values:**
- `active`
- `inactive`
- `suspended`

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Rider status updated successfully",
  "data": {
    "_id": "rider_id",
    "name": "John Rider",
    "email": "rider@example.com",
    "status": "suspended",
    "updatedAt": "2024-01-15T11:00:00Z"
  }
}
```

---

### 6. Verify Rider (Admin Only)
**Endpoint:** `PATCH /api/riders/:id/verify`

**Description:** Mark a rider as verified

**Authentication:** Required (Bearer Token with admin role)

**Request Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Rider verified successfully",
  "data": {
    "_id": "rider_id",
    "name": "John Rider",
    "email": "rider@example.com",
    "isVerified": true,
    "updatedAt": "2024-01-15T11:00:00Z"
  }
}
```

---

### 7. Delete Rider (Admin Only)
**Endpoint:** `DELETE /api/riders/:id`

**Description:** Delete a rider account

**Authentication:** Required (Bearer Token with admin role)

**Request Headers:**
```
Authorization: Bearer <admin_jwt_token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Rider deleted successfully",
  "data": {
    "_id": "rider_id",
    "name": "John Rider",
    "email": "rider@example.com"
  }
}
```

---

## Error Responses

### 400 - Bad Request
```json
{
  "success": false,
  "message": "Name, email, phone, password, vehicle type and license number are required"
}
```

### 401 - Unauthorized
```json
{
  "success": false,
  "message": "Token required" or "Invalid or expired token"
}
```

### 403 - Forbidden
```json
{
  "success": false,
  "message": "Access denied"
}
```

### 404 - Not Found
```json
{
  "success": false,
  "message": "Rider not found"
}
```

### 409 - Conflict (Duplicate)
```json
{
  "success": false,
  "message": "Email already registered" or "License number already registered"
}
```

---

## Authentication Flow

### Step 1: Admin Login
```bash
curl -X POST http://localhost:5002/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123"
  }'
```

### Step 2: Create Rider (using admin token)
```bash
curl -X POST http://localhost:5002/api/riders/create \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <admin_token>" \
  -d '{
    "name": "John Rider",
    "email": "rider@example.com",
    "phone": "9876543210",
    "password": "SecurePass123",
    "vehicleType": "bike",
    "licenseNumber": "DL-1234567"
  }'
```

### Step 3: Rider Login
```bash
curl -X POST http://localhost:5002/api/riders/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "rider@example.com",
    "password": "SecurePass123"
  }'
```

---

## Rider Model Schema

```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  phone: String (required),
  password: String (required, hashed, min 8 chars),
  vehicleType: String (enum: ["bike", "auto", "car"]),
  licenseNumber: String (required, unique),
  status: String (enum: ["active", "inactive", "suspended"], default: "active"),
  isVerified: Boolean (default: false),
  createdBy: ObjectId (ref: User - admin who created),
  createdAt: DateTime,
  updatedAt: DateTime
}
```

---

## Key Features

✅ **Admin-Only Registration** - Only authenticated admins can create riders
✅ **Secure Passwords** - Bcrypt hashing with minimum 8 characters
✅ **Role-Based Access** - Rider role separate from user roles
✅ **Status Management** - Active, inactive, or suspended status
✅ **Verification System** - Track if rider is verified
✅ **Unique Constraints** - Email and license number must be unique
✅ **Audit Trail** - Track which admin created each rider

---

## Status Codes Summary

| Code | Meaning |
|------|---------|
| 200 | Success (GET, PATCH) |
| 201 | Created (POST new rider) |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict (Duplicate entry) |
