@echo off
echo ========================================
echo Fix My Lights - Windows Setup Script
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo.
    echo Please install Node.js first:
    echo 1. Go to https://nodejs.org/
    echo 2. Download LTS version
    echo 3. Install and restart computer
    echo 4. Run this script again
    pause
    exit /b
)

echo [OK] Node.js is installed
node --version
echo.

REM Check if we're in the right directory
if not exist "backend" (
    echo [ERROR] backend folder not found!
    echo Please run this script from the fix-my-lights folder
    pause
    exit /b
)

if not exist "frontend" (
    echo [ERROR] frontend folder not found!
    echo Please run this script from the fix-my-lights folder
    pause
    exit /b
)

echo ========================================
echo Step 1: Setting up Backend
echo ========================================
cd backend

REM Check if .env exists, if not create from example
if not exist ".env" (
    if exist ".env.example" (
        echo Creating .env file from template...
        copy .env.example .env
        echo.
        echo [IMPORTANT] Edit backend\.env file and add:
        echo   - Your MongoDB connection string
        echo   - A random JWT_SECRET
        echo.
        pause
    ) else (
        echo [ERROR] .env.example not found!
        pause
        exit /b
    )
)

echo Installing backend dependencies...
echo This may take 2-5 minutes...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Backend installation failed!
    pause
    exit /b
)
echo [OK] Backend dependencies installed
echo.

cd ..

echo ========================================
echo Step 2: Setting up Frontend
echo ========================================
cd frontend

REM Check if .env.local exists, if not create from example
if not exist ".env.local" (
    if exist ".env.local.example" (
        echo Creating .env.local file from template...
        copy .env.local.example .env.local
        echo [OK] .env.local created
    )
)

echo Installing frontend dependencies...
echo This may take 2-5 minutes...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Frontend installation failed!
    pause
    exit /b
)
echo [OK] Frontend dependencies installed
echo.

cd ..

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Edit backend\.env file with your MongoDB URI
echo 2. Run start-backend.bat to start backend server
echo 3. Run start-frontend.bat to start frontend server
echo 4. Open http://localhost:3000 in your browser
echo.
echo For detailed instructions, see COMPLETE_SETUP_GUIDE.md
echo.
pause
