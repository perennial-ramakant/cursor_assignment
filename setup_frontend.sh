#!/bin/bash

# Frontend Setup Script for Navya Clothingo
# This script helps set up the frontend environment

echo "🚀 Setting up Navya Clothingo Frontend..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Node.js found: $(node --version)"

# Check if Yarn is installed
if ! command -v yarn &> /dev/null; then
    echo "📦 Installing Yarn..."
    npm install -g yarn
fi

echo "✅ Yarn found: $(yarn --version)"

# Navigate to frontend directory
cd "$(dirname "$0")/frontend" || exit

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "📝 Creating .env file..."
    cat > .env << EOF
# Backend API URL
REACT_APP_BACKEND_URL=http://localhost:8001

# WebSocket configuration (for development)
WDS_SOCKET_PORT=443

# Feature flags
REACT_APP_ENABLE_VISUAL_EDITS=false
ENABLE_HEALTH_CHECK=false
EOF
    echo "✅ .env file created"
else
    echo "✅ .env file already exists"
fi

# Install dependencies
echo "📥 Installing Node dependencies (this may take a few minutes)..."
yarn install

echo ""
echo "✅ Frontend setup complete!"
echo ""
echo "Next steps:"
echo "1. Make sure backend is running on http://localhost:8001"
echo "2. Run: cd frontend && yarn start"
echo ""

