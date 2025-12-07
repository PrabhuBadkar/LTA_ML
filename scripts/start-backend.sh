#!/bin/bash

# Start Backend Server

echo "Starting LTA_ML Backend..."
echo "=========================="

cd "$(dirname "$0")/../backend"

# Activate virtual environment
if [ -d "venv" ]; then
    source venv/bin/activate
else
    echo "Error: Virtual environment not found. Please run setup.sh first."
    exit 1
fi

# Start the server
echo "Starting FastAPI server on http://localhost:8000"
echo "API Documentation: http://localhost:8000/api/docs"
echo ""
python main.py
