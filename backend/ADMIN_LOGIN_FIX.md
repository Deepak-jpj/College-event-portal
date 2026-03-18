# Admin Login Fix Guide

## Problem
Admin login is showing "Invalid email or password" error even though credentials appear correct.

## Solution

The issue is that **no admin user exists in the database**. Follow these steps:

### Step 1: Navigate to backend directory
```bash
cd backend
```

### Step 2: Install dependencies (if not already installed)
```bash
npm install
```

### Step 3: Create admin user
Run the seed script to create the default admin user:
```bash
npm run seed
```

You should see output like:
```
Admin user created successfully!
Email: admin@uni.edu
Password: Admin@123
```

### Step 4: Use these credentials to login
- **Email**: `admin@uni.edu`
- **Password**: `Admin@123`

## Why This Happens
1. The application requires users to be registered in MongoDB first
2. No default admin user is created when the app starts
3. You must create an admin user before you can login

## Optional: Create a Different Admin User
If you want different credentials, edit `backend/seedAdmin.js`:
- Change the `email` value (line 19)
- Change the `password` value (line 21)
- Run `npm run seed` again

## Troubleshooting
- **"Admin user already exists"**: Admin already created, try the credentials above
- **"Cannot connect to MongoDB"**: Check `.env` file has correct `MONGO_URI`
- **Still getting "Invalid email or password"**: Clear browser cache and localStorage, try again
