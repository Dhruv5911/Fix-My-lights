#!/bin/bash

echo "========================================"
echo "Starting Fix My Lights Backend Server"
echo "========================================"
echo ""
echo "Backend will run on: http://localhost:5000"
echo "API Health Check: http://localhost:5000/health"
echo ""
echo "Press Ctrl+C to stop the server"
echo "========================================"
echo ""

cd backend
npm run dev
