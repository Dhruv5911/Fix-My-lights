#!/bin/bash

echo "========================================"
echo "Fix My Lights - Setup Script"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js is not installed!"
    echo ""
    echo "Please install Node.js first:"
    echo "  Mac: brew install node"
    echo "  Linux: sudo apt install nodejs npm"
    echo ""
    echo "Or download from: https://nodejs.org/"
    exit 1
fi

echo "[OK] Node.js is installed"
node --version
echo ""

# Check if we're in the right directory
if [ ! -d "backend" ]; then
    echo "[ERROR] backend folder not found!"
    echo "Please run this script from the fix-my-lights folder"
    exit 1
fi

if [ ! -d "frontend" ]; then
    echo "[ERROR] frontend folder not found!"
    echo "Please run this script from the fix-my-lights folder"
    exit 1
fi

echo "========================================"
echo "Step 1: Setting up Backend"
echo "========================================"
cd backend

# Check if .env exists, if not create from example
if [ ! -f ".env" ]; then
    if [ -f ".env.example" ]; then
        echo "Creating .env file from template..."
        cp .env.example .env
        echo ""
        echo "[IMPORTANT] Edit backend/.env file and add:"
        echo "  - Your MongoDB connection string"
        echo "  - A random JWT_SECRET"
        echo ""
        read -p "Press Enter to continue..."
    else
        echo "[ERROR] .env.example not found!"
        exit 1
    fi
fi

echo "Installing backend dependencies..."
echo "This may take 2-5 minutes..."
npm install
if [ $? -ne 0 ]; then
    echo "[ERROR] Backend installation failed!"
    exit 1
fi
echo "[OK] Backend dependencies installed"
echo ""

cd ..

echo "========================================"
echo "Step 2: Setting up Frontend"
echo "========================================"
cd frontend

# Check if .env.local exists, if not create from example
if [ ! -f ".env.local" ]; then
    if [ -f ".env.local.example" ]; then
        echo "Creating .env.local file from template..."
        cp .env.local.example .env.local
        echo "[OK] .env.local created"
    fi
fi

echo "Installing frontend dependencies..."
echo "This may take 2-5 minutes..."
npm install
if [ $? -ne 0 ]; then
    echo "[ERROR] Frontend installation failed!"
    exit 1
fi
echo "[OK] Frontend dependencies installed"
echo ""

cd ..

echo "========================================"
echo "Setup Complete!"
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Edit backend/.env file with your MongoDB URI"
echo "2. Run ./start-backend.sh to start backend server"
echo "3. Run ./start-frontend.sh to start frontend server"
echo "4. Open http://localhost:3000 in your browser"
echo ""
echo "For detailed instructions, see COMPLETE_SETUP_GUIDE.md"
echo ""
