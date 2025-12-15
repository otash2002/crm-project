# Postman Testing Guide - Step by Step

## ✅ You've Completed:
- Register new user
- Login and got JWT token

## 🧪 Next Steps - Continue Testing

### Step 1: Copy Your JWT Token
1. Go to your **Login** response in Postman
2. In the response body, find the `token` field
3. **Copy the entire token value** (starts with eyJ...)

Example response:
```json
{
  "id": 1,
  "email": "admin@example.com",
  "name": "Admin",
  "role": "ADMIN",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Step 2: Test Customer Endpoints (No Auth Required)

#### 2a. Create Customer
- **Request:** `POST http://localhost:3000/customer`
- **Headers:** 
  - `Content-Type: application/json`
- **Body:**
```json
{
  "name": "John Doe",
  "phone": "9876543210",
  "email": "john@example.com"
}
```
- **Expected Response:** Customer created with ID

#### 2b. Get All Customers
- **Request:** `GET http://localhost:3000/customer`
- **Headers:** `Content-Type: application/json`
- **No body needed**
- **Expected Response:** Array of all customers

#### 2c. Get Customer by ID
- **Request:** `GET http://localhost:3000/customer/1`
- **Headers:** `Content-Type: application/json`
- **Expected Response:** Single customer details

#### 2d. Update Customer
- **Request:** `PATCH http://localhost:3000/customer/1`
- **Headers:** `Content-Type: application/json`
- **Body:**
```json
{
  "name": "Jane Doe",
  "phone": "9876543211"
}
```
- **Expected Response:** Updated customer

#### 2e. Delete Customer
- **Request:** `DELETE http://localhost:3000/customer/1`
- **Headers:** `Content-Type: application/json`
- **Expected Response:** Success message

---

### Step 3: Test Teacher Endpoints (JWT Required!)

⚠️ **IMPORTANT:** These endpoints require JWT token in headers

#### 3a. Create Teacher
- **Request:** `POST http://localhost:3000/teacher`
- **Headers:** 
  ```
  Content-Type: application/json
  Authorization: Bearer YOUR_JWT_TOKEN_HERE
  ```
  (Replace `YOUR_JWT_TOKEN_HERE` with token from Step 1)
- **Body:**
```json
{
  "userId": 2,
  "subject": "Mathematics",
  "phone": "9123456789"
}
```
- **Note:** Use userId from your second registered user, or create another user and use that ID
- **Expected Response:** Teacher created with ID

#### 3b. Get All Teachers
- **Request:** `GET http://localhost:3000/teacher`
- **Headers:**
  ```
  Content-Type: application/json
  Authorization: Bearer YOUR_JWT_TOKEN_HERE
  ```
- **Expected Response:** Array of all teachers

#### 3c. Get Teacher by ID
- **Request:** `GET http://localhost:3000/teacher/1`
- **Headers:**
  ```
  Authorization: Bearer YOUR_JWT_TOKEN_HERE
  ```
- **Expected Response:** Single teacher details with user and students

#### 3d. Update Teacher
- **Request:** `PATCH http://localhost:3000/teacher/1`
- **Headers:**
  ```
  Content-Type: application/json
  Authorization: Bearer YOUR_JWT_TOKEN_HERE
  ```
- **Body:**
```json
{
  "subject": "Physics",
  "phone": "9123456790"
}
```
- **Expected Response:** Updated teacher

#### 3e. Delete Teacher
- **Request:** `DELETE http://localhost:3000/teacher/1`
- **Headers:**
  ```
  Authorization: Bearer YOUR_JWT_TOKEN_HERE
  ```
- **Expected Response:** Success message

---

### Step 4: Test Student Endpoints (JWT Required!)

#### 4a. Create Student
- **Request:** `POST http://localhost:3000/student`
- **Headers:**
  ```
  Content-Type: application/json
  Authorization: Bearer YOUR_JWT_TOKEN_HERE
  ```
- **Body:**
```json
{
  "userId": 3,
  "rollNumber": "STU001",
  "teacherId": 1
}
```
- **Note:** Create a third user first, or use existing userId
- **Expected Response:** Student created with ID

#### 4b. Get All Students
- **Request:** `GET http://localhost:3000/student`
- **Headers:**
  ```
  Authorization: Bearer YOUR_JWT_TOKEN_HERE
  ```
- **Expected Response:** Array of all students

#### 4c. Get Student by ID
- **Request:** `GET http://localhost:3000/student/1`
- **Headers:**
  ```
  Authorization: Bearer YOUR_JWT_TOKEN_HERE
  ```
- **Expected Response:** Student with teacher details

#### 4d. Update Student
- **Request:** `PATCH http://localhost:3000/student/1`
- **Headers:**
  ```
  Content-Type: application/json
  Authorization: Bearer YOUR_JWT_TOKEN_HERE
  ```
- **Body:**
```json
{
  "rollNumber": "STU002",
  "teacherId": 2
}
```
- **Expected Response:** Updated student

#### 4e. Delete Student
- **Request:** `DELETE http://localhost:3000/student/1`
- **Headers:**
  ```
  Authorization: Bearer YOUR_JWT_TOKEN_HERE
  ```
- **Expected Response:** Success message

---

## 🔑 How to Add Authorization Header in Postman

### Method 1: Headers Tab (Recommended)
1. Click the **Headers** tab in your request
2. In the **Key** column, type: `Authorization`
3. In the **Value** column, type: `Bearer YOUR_JWT_TOKEN_HERE`
4. Replace `YOUR_JWT_TOKEN_HERE` with actual token from login response
5. Click **Send**

### Method 2: Authorization Tab
1. Click the **Authorization** tab
2. Select **Bearer Token** from dropdown
3. Paste your JWT token in the token field
4. Click **Send**

---

## ⚠️ Common Issues & Solutions

### Issue: "Unauthorized" or 401 Error
**Cause:** Missing or invalid JWT token
**Solution:** 
- Copy token from login response again
- Make sure format is: `Bearer eyJ...`
- Token might be expired (expires in 24 hours)

### Issue: "Cannot find user" Error
**Cause:** userId doesn't exist
**Solution:**
- Register more users and use their IDs
- Or create users via Auth endpoint first

### Issue: "Unique constraint failed" on phone
**Cause:** Phone number already exists
**Solution:**
- Use different phone numbers each time
- Or delete the record first

### Issue: "User already exists"
**Cause:** Email already registered
**Solution:**
- Use different email addresses for each registration
- Or check existing users first

---

## 📊 Recommended Test Order

1. **Auth Module** ✅ (You did this)
   - Register Admin
   - Register Teacher user
   - Register Student user
   - Login with each user

2. **Customer Module** (Public - No auth)
   - Create customer
   - Get all customers
   - Get single customer
   - Update customer
   - Delete customer

3. **Teacher Module** (Needs auth)
   - Create teacher (use teacher userId from step 1)
   - Get all teachers
   - Get single teacher
   - Update teacher
   - Delete teacher

4. **Student Module** (Needs auth)
   - Create student (use student userId from step 1)
   - Get all students
   - Get single student
   - Update student
   - Delete student

---

## 🎯 Quick Reference

| Endpoint | Method | Auth | Purpose |
|----------|--------|------|---------|
| /auth/register | POST | ❌ | Create new user |
| /auth/login | POST | ❌ | Get JWT token |
| /customer | POST | ❌ | Create customer |
| /customer | GET | ❌ | List all customers |
| /customer/:id | GET | ❌ | Get customer details |
| /customer/:id | PATCH | ❌ | Update customer |
| /customer/:id | DELETE | ❌ | Delete customer |
| /teacher | POST | ✅ | Create teacher |
| /teacher | GET | ✅ | List all teachers |
| /teacher/:id | GET | ✅ | Get teacher details |
| /teacher/:id | PATCH | ✅ | Update teacher |
| /teacher/:id | DELETE | ✅ | Delete teacher |
| /student | POST | ✅ | Create student |
| /student | GET | ✅ | List all students |
| /student/:id | GET | ✅ | Get student details |
| /student/:id | PATCH | ✅ | Update student |
| /student/:id | DELETE | ✅ | Delete student |

---

## 💡 Tips

- **Save requests** in Postman for future testing
- **Use Variables** for JWT token: Set `{{token}}` and reference it
- **Test error cases:** Try deleting non-existent ID, duplicate emails, etc.
- **Check response times:** Should be < 100ms for local testing
- **Monitor database:** Open pgAdmin or use `psql` to verify data is saved

Good luck with testing! Let me know if you hit any issues! 🚀
