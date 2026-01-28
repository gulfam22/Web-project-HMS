@echo off
REM Hostel Management System - Quick Start Script

echo ========================================
echo Hostel Management System - Quick Start
echo ========================================

echo.
echo Step 1: Starting MongoDB...
echo Assuming MongoDB is already running on localhost:27017

echo.
echo Step 2: Installing backend dependencies...
cd backend
call npm install
echo Backend dependencies installed!

echo.
echo Step 3: Seeding database with test data...
call node seed.js
echo Database seeded!

echo.
echo Step 4: Starting backend server...
echo Backend will run on http://localhost:5000
start cmd /k "cd backend && node index.js"

echo.
echo Step 5: Installing frontend dependencies...
cd ..
cd hostel-management
call npm install
echo Frontend dependencies installed!

echo.
echo Step 6: Starting frontend development server...
echo Frontend will run on http://localhost:3000
start cmd /k "cd hostel-management && npm start"

echo.
echo ========================================
echo ✅ System is starting up!
echo ========================================
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Test Credentials:
echo Student: rajesh.kumar@student.com / student@123
echo Admin: admin@hostel.com / admin@123
echo.
echo Note: Two new terminal windows will open
echo Keep both running for the application to work
echo.
pause
