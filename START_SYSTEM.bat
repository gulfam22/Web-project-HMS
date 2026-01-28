@echo off
REM Hostel Management System - Start Script
REM This script starts both the backend and frontend servers

title Hostel Management System

echo.
echo ========================================
echo HOSTEL MANAGEMENT SYSTEM - STARTUP
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [1] Starting Backend Server (Port 5000)...
cd /d "d:\Web project\backend"
start "Backend - Hostel Management" cmd /k "node index.js"

echo [2] Waiting for backend to start...
timeout /t 3 /nobreak

echo [3] Starting Frontend Server (Port 3000)...
cd /d "d:\Web project\hostel-management"
start "Frontend - Hostel Management" cmd /k "npm start"

echo.
echo ========================================
echo SYSTEM STARTUP COMPLETE
echo ========================================
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Waiting for servers to fully initialize...
echo.
timeout /t 5 /nobreak
echo.
echo Opening http://localhost:3000 in browser...
start http://localhost:3000
echo.
echo System is ready! Check the two command windows for any errors.
echo.
pause
