# Complete CRM Admin System

A full-featured CRM (Customer Relationship Management) system with JWT authentication, role-based access control, and modules for managing Customers, Teachers, and Students.

## Features

- ✅ **JWT Authentication** - Secure login/register with JWT tokens
- ✅ **Role-Based Access Control** - Admin, Teacher, Student roles
- ✅ **Customer Management** - Full CRUD operations
- ✅ **Teacher Management** - Create, read, update, delete teachers
- ✅ **Student Management** - Create, read, update, delete students
- ✅ **Database** - PostgreSQL with Prisma ORM

## Tech Stack

- **Backend**: NestJS 11
- **Database**: PostgreSQL
- **ORM**: Prisma 4
- **Authentication**: JWT + Passport
- **Password Hashing**: bcryptjs

## Installation

1. **Clone/Setup Project**
```bash
cd c:\nest\1-nest\crmall
npm install
```

2. **Setup Database**
Create a PostgreSQL database named `crmall`. Update `.env` file with your database credentials:
```
DATABASE_URL="postgresql://postgres:otash2002@localhost:5432/crmall?schema=public"
```

3. **Run Migrations**
```bash
npx prisma migrate dev
```

4. **Start Application**
```bash
npm run start
```

Server runs on: `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login and get JWT token

### Customers (No auth required)
- `POST /customer` - Create customer
- `GET /customer` - Get all customers
- `GET /customer/:id` - Get customer by ID
- `PATCH /customer/:id` - Update customer
- `DELETE /customer/:id` - Delete customer

### Teachers (JWT required)
- `POST /teacher` - Create teacher
- `GET /teacher` - Get all teachers
- `GET /teacher/:id` - Get teacher by ID
- `PATCH /teacher/:id` - Update teacher
- `DELETE /teacher/:id` - Delete teacher

### Students (JWT required)
- `POST /student` - Create student
- `GET /student` - Get all students
- `GET /student/:id` - Get student by ID
- `PATCH /student/:id` - Update student
- `DELETE /student/:id` - Delete student

## Testing in Postman

### Step 1: Import Collection
1. Open Postman
2. Click **Import** → **File**
3. Select `CRM-API-Postman.json` from project root
4. Collection will be imported

### Step 2: Register & Login
1. Go to **Auth** folder
2. Run **Register Admin** request
3. Copy the `token` from response
4. Run **Login** request and copy token

### Step 3: Use JWT Token
1. For protected endpoints (Teacher/Student), click request
2. Go to **Headers** tab
3. Replace `YOUR_JWT_TOKEN_HERE` with actual token
4. Send request

### Step 4: Test All CRUD Operations

**Example Workflow:**

```
1. Auth/Register Admin → Get token
2. Auth/Login → Get token
3. Teacher/Create Teacher → userId: 2 (from register step)
4. Teacher/Get All Teachers
5. Teacher/Get Teacher by ID → 1
6. Teacher/Update Teacher → 1
7. Student/Create Student → userId: 3, teacherId: 1
8. Student/Get All Students
9. Customer/Create Customer → Public endpoint
10. Customer/Get All Customers
```

## Database Schema

### User
- `id` (Int) - Primary key
- `email` (String) - Unique
- `password` (String) - Hashed
- `name` (String)
- `role` (Enum: ADMIN, TEACHER, STUDENT)

### Teacher
- `id` (Int) - Primary key
- `userId` (Int) - FK to User
- `subject` (String)
- `phone` (String) - Unique
- `students` (Relation) - Many students

### Student
- `id` (Int) - Primary key
- `userId` (Int) - FK to User
- `rollNumber` (String) - Unique
- `teacherId` (Int) - FK to Teacher
- `teacher` (Relation) - One teacher

### Customer
- `id` (Int) - Primary key
- `name` (String)
- `phone` (String) - Unique
- `email` (String) - Unique

## Environment Variables

Create `.env` file:
```
DATABASE_URL="postgresql://user:password@localhost:5432/crmall?schema=public"
JWT_SECRET="your-secret-key-change-in-production"
```

## Development

Run in watch mode:
```bash
npm run start:dev
```

Run with debug:
```bash
npm run start:debug
```

## Testing with cURL

### Register User
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"password123","name":"Admin","role":"ADMIN"}'
```

### Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"password123"}'
```

### Create Teacher (with JWT)
```bash
curl -X POST http://localhost:3000/teacher \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"userId":2,"subject":"Math","phone":"9876543210"}'
```

## Notes

- Teacher and Student endpoints require JWT authentication
- Customer endpoints are public (no auth required)
- Passwords are hashed with bcryptjs
- JWT tokens expire in 24 hours
- Each User can be one of three roles: ADMIN, TEACHER, or STUDENT

## Troubleshooting

**Issue**: Port 3000 already in use
```bash
# Find process on port 3000 and kill it
# Or change port in main.ts
```

**Issue**: Database connection failed
```bash
# Check PostgreSQL is running
# Verify DATABASE_URL in .env
# Run migrations: npx prisma migrate dev
```

**Issue**: JWT token invalid
```bash
# Get new token from /auth/login
# Check Authorization header format: Bearer <token>
# Check token is not expired
```

## License

MIT
