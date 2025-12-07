#!/bin/bash

# Start Frontend Development Server

echo "Starting LTA_ML Frontend..."
echo "==========================="

cd "$(dirname "$0")/../frontend"

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "Error: node_modules not found. Please run setup.sh first."
    exit 1
fi

# Start the development server
echo "Starting Vite development server on http://localhost:3000"
echo ""
npm run dev
