#!/bin/bash

# Deployment Script for Hostinger
# This script prepares the application for deployment

echo "🚀 Preparing Navya Clothingo for Hostinger Deployment..."
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if we're in the project root
if [ ! -d "frontend" ] || [ ! -d "backend" ]; then
    echo -e "${RED}❌ Error: Please run this script from the project root directory${NC}"
    exit 1
fi

# Step 1: Build Frontend
echo -e "${YELLOW}📦 Step 1: Building Frontend for Production...${NC}"
cd frontend

if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Error: package.json not found${NC}"
    exit 1
fi

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    yarn install
fi

# Build frontend
echo "Building frontend..."
yarn build

if [ ! -d "build" ]; then
    echo -e "${RED}❌ Error: Build failed. build/ directory not found${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Frontend built successfully!${NC}"
cd ..

# Step 2: Prepare Backend
echo ""
echo -e "${YELLOW}📦 Step 2: Preparing Backend...${NC}"
cd backend

# Check if .env exists
if [ ! -f ".env" ]; then
    echo -e "${YELLOW}⚠️  Warning: .env file not found${NC}"
    echo "Creating .env template..."
    cat > .env << 'EOF'
# MySQL Database Configuration
# ⚠️ ADD YOUR HOSTINGER DATABASE CREDENTIALS HERE

DB_USER=your_db_username
DB_PASSWORD=your_db_password
DB_HOST=localhost
DB_PORT=3306
DB_NAME=navya_clothingo

# JWT Configuration
JWT_SECRET=supersecret-navya-key-change-in-production
ACCESS_TOKEN_EXPIRE_MINUTES=1440

# CORS Configuration
CORS_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
EOF
    echo -e "${YELLOW}⚠️  Please update backend/.env with your Hostinger database credentials!${NC}"
else
    echo -e "${GREEN}✅ .env file found${NC}"
fi

# Create .htaccess for Apache
echo "Creating .htaccess for Apache..."
cat > .htaccess << 'EOF'
# Frontend - React Router Support
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>

# Backend API Proxy
RewriteEngine On
RewriteCond %{REQUEST_URI} ^/api/
RewriteRule ^api/(.*)$ http://localhost:8001/api/$1 [P,L]
EOF

echo -e "${GREEN}✅ .htaccess created${NC}"
cd ..

# Step 3: Create deployment package
echo ""
echo -e "${YELLOW}📦 Step 3: Creating Deployment Package...${NC}"

# Create deployment directory
DEPLOY_DIR="deployment_$(date +%Y%m%d_%H%M%S)"
mkdir -p "$DEPLOY_DIR"

# Copy frontend build
echo "Copying frontend build..."
cp -r frontend/build/* "$DEPLOY_DIR/"

# Copy backend files
echo "Copying backend files..."
mkdir -p "$DEPLOY_DIR/backend"
cp backend/server.py "$DEPLOY_DIR/backend/"
cp backend/database.py "$DEPLOY_DIR/backend/"
cp backend/sample_data.py "$DEPLOY_DIR/backend/"
cp backend/requirements.txt "$DEPLOY_DIR/backend/"
cp backend/.htaccess "$DEPLOY_DIR/backend/" 2>/dev/null || true

# Copy .env template
if [ -f "backend/.env" ]; then
    echo -e "${YELLOW}⚠️  Note: .env file not included for security. Create it on server.${NC}"
fi

# Create deployment instructions
cat > "$DEPLOY_DIR/DEPLOYMENT_INSTRUCTIONS.txt" << 'EOF'
HOSTINGER DEPLOYMENT INSTRUCTIONS
==================================

1. FRONTEND DEPLOYMENT:
   - Upload all files from this directory to public_html/
   - Ensure index.html is in the root
   - Ensure static/ folder is uploaded

2. BACKEND DEPLOYMENT:
   - Upload backend/ folder to your server
   - Create backend/.env with your Hostinger database credentials:
     DB_USER=your_db_user
     DB_PASSWORD=your_db_password
     DB_HOST=localhost
     DB_PORT=3306
     DB_NAME=your_db_name
     JWT_SECRET=your-secret-key
     CORS_ORIGINS=https://yourdomain.com

3. INSTALL PYTHON DEPENDENCIES:
   cd backend
   pip3 install -r requirements.txt

4. START BACKEND SERVER:
   - Use Hostinger Python App feature, OR
   - Use Supervisor/PM2 if you have VPS access

5. CONFIGURE WEB SERVER:
   - For Apache: Ensure .htaccess is in public_html/
   - For Nginx: Configure proxy_pass for /api

6. ENABLE SSL:
   - Go to Hostinger hPanel → SSL
   - Install free SSL certificate
   - Enable Force HTTPS

7. VERIFY:
   - Visit: https://yourdomain.com
   - Test API: https://yourdomain.com/api/
   - Login: https://yourdomain.com/admin/login

For detailed instructions, see HOSTINGER_DEPLOYMENT.md
EOF

echo -e "${GREEN}✅ Deployment package created in: $DEPLOY_DIR${NC}"

# Create zip file
echo ""
echo -e "${YELLOW}📦 Creating ZIP archive...${NC}"
zip -r "${DEPLOY_DIR}.zip" "$DEPLOY_DIR" > /dev/null 2>&1
echo -e "${GREEN}✅ ZIP archive created: ${DEPLOY_DIR}.zip${NC}"

echo ""
echo -e "${GREEN}✅ Deployment preparation complete!${NC}"
echo ""
echo "Next steps:"
echo "1. Upload ${DEPLOY_DIR}.zip to Hostinger"
echo "2. Extract files on server"
echo "3. Follow DEPLOYMENT_INSTRUCTIONS.txt"
echo ""
echo "Or upload files manually:"
echo "- Frontend: Upload $DEPLOY_DIR/* to public_html/"
echo "- Backend: Upload $DEPLOY_DIR/backend/ to server"
echo ""

