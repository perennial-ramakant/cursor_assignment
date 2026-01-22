#!/bin/bash

# Backend Setup Script for Navya Clothingo (CodeIgniter 4)
# This script helps set up the backend environment

echo "🚀 Setting up Navya Clothingo Backend (CodeIgniter 4)..."
echo ""

# Check if PHP is installed
if ! command -v php &> /dev/null; then
    echo "❌ PHP is not installed. Please install PHP 8.2+ first."
    exit 1
fi

echo "✅ PHP found: $(php -v | head -n 1)"

# Check if Composer is installed
if ! command -v composer &> /dev/null; then
    echo "❌ Composer is not installed. Please install Composer first."
    echo "   Visit: https://getcomposer.org/download/"
    exit 1
fi

echo "✅ Composer found: $(composer --version | head -n 1)"

# Navigate to backend directory
cd "$(dirname "$0")/backend" || exit

# Install dependencies
echo "📥 Installing PHP dependencies..."
composer install

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "📝 Creating .env file from template..."
    cp env .env
    echo "⚠️  IMPORTANT: Please edit backend/.env and add your MySQL database credentials!"
    echo ""
    echo "Required fields in .env:"
    echo "  - database.default.username: Your MySQL username"
    echo "  - database.default.password: Your MySQL password"
    echo "  - database.default.hostname: Your MySQL server host"
    echo "  - database.default.database: navya_clothingo"
    echo ""
else
    echo "✅ .env file already exists"
fi

echo ""
echo "✅ Backend setup complete!"
echo ""
echo "Next steps:"
echo "1. Edit backend/.env and add your MySQL credentials"
echo "2. Run migrations: cd backend && php spark migrate"
echo "3. Seed data: php spark db:seed InitialDataSeeder"
echo "4. Start server: php spark serve --host 0.0.0.0 --port 8080"
echo ""
