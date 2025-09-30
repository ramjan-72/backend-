@echo off
echo ========================================
echo   AttendMe - Complete MongoDB Setup
echo ========================================
echo.

echo [Step 1/5] Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)
echo OK: Node.js is installed
echo.

echo [Step 2/5] Installing dependencies...
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)
echo OK: Dependencies installed
echo.

echo [Step 3/5] Testing MongoDB connection...
echo IMPORTANT: Make sure you have set your password in .env file!
echo Press any key to continue or Ctrl+C to exit...
pause >nul
node test_connection.js
if errorlevel 1 (
    echo.
    echo ERROR: MongoDB connection failed!
    echo Please check your password in .env file
    echo Replace ^<db_password^> with your actual MongoDB password
    pause
    exit /b 1
)
echo.

echo [Step 4/5] Initializing database with demo data...
node init_db.js
if errorlevel 1 (
    echo ERROR: Database initialization failed
    pause
    exit /b 1
)
echo.

echo [Step 5/5] Ready to start server!
echo.
echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo Next steps:
echo   1. Run: npm start
echo   2. Open: http://localhost:3000
echo   3. Test Flutter app signup/login
echo.
echo Demo Account:
echo   Enrollment: DEMO2024
echo   Password: 123456
echo.
echo Press any key to start the server...
pause >nul

echo.
echo Starting backend server...
echo Press Ctrl+C to stop the server
echo.
npm start
