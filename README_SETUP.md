# Local Development Setup Guide

Complete guide to set up Navya Clothingo locally with MySQL database.

## 📋 Prerequisites

Before starting, ensure you have installed:

- **Node.js** (v18.x or higher) - [Download](https://nodejs.org/)
- **Yarn** (v1.22.22 or higher) - Install: `npm install -g yarn`
- **PHP** (8.2 or higher) - [Download](https://www.php.net/downloads.php)
- **Composer** - [Download](https://getcomposer.org/download/)
- **MySQL** (5.7+ or 8.0+) - [Download](https://dev.mysql.com/downloads/mysql/)
- **Git** - [Download](https://git-scm.com/downloads)

---

## 🚀 Quick Setup (Automated)

### Option 1: Use Setup Scripts (Recommended)

**Frontend Setup:**
```bash
chmod +x setup_frontend.sh
./setup_frontend.sh
```

### Option 2: Manual Setup

Follow the detailed instructions below.

---

## 🔧 Manual Setup Steps

### Step 1: Backend Setup (CodeIgniter 4)

#### 1.1 Install PHP Dependencies

```bash
cd backend
composer install
```

#### 1.2 Configure Database Credentials

Create `backend/.env` file:

```bash
cd backend
cp env .env
```

Edit `backend/.env` and configure:

```env
# MySQL Database Configuration
# ⚠️ ADD YOUR SERVER DATABASE CREDENTIALS HERE

database.default.hostname = localhost
database.default.database = navya_clothingo
database.default.username = your_db_username
database.default.password = your_db_password
database.default.DBDriver = MySQLi
database.default.port = 3306

# JWT Configuration
navya.jwtSecret = supersecret-navya-key-change-in-production
navya.accessTokenMinutes = 1440

# CORS Configuration
navya.corsOrigins = http://localhost:3000,http://localhost:8080
```

**⚠️ IMPORTANT:** Replace these values with your actual MySQL server credentials:
- `database.default.username` - Your MySQL username
- `database.default.password` - Your MySQL password  
- `database.default.hostname` - Your MySQL server host (e.g., `localhost`, `192.168.1.100`, or remote server IP)
- `database.default.port` - MySQL port (usually `3306`)
- `database.default.database` - Database name (will be created automatically if it doesn't exist)

#### 1.3 Create MySQL Database (Optional)

If your database doesn't exist, create it:

```bash
# Connect to MySQL
mysql -u your_db_username -p

# Create database
CREATE DATABASE navya_clothingo CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

# Exit MySQL
exit;
```

Or if you have remote access:

```bash
mysql -h your_mysql_host -u your_db_username -p -e "CREATE DATABASE navya_clothingo CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

#### 1.4 Run Database Migrations & Seeders

```bash
# Make sure you're in the backend directory
cd backend

# Run migrations to create tables
php spark migrate

# Seed initial data (categories, products, users, orders)
php spark db:seed InitialDataSeeder
```

**Expected Output:**
```
Running: [App\Database\Migrations\CreateCoreTables]
Running: [App\Database\Seeds\InitialDataSeeder]
```

The migrations will:
- ✅ Create all database tables
- ✅ Seed initial data (categories, products, users, orders)

#### 1.5 Start Backend Server

```bash
# Make sure you're in the backend directory
cd backend

# Start the server
php spark serve --host 0.0.0.0 --port 8080
```

**Expected Output:**
```
CodeIgniter v4.x.x Development Server
http://0.0.0.0:8080
```

**Backend API:** http://localhost:8080  
**API Root:** http://localhost:8080/api/

---

### Step 2: Frontend Setup

#### 2.1 Install Node Dependencies

Open a **new terminal window** and navigate to frontend:

```bash
cd frontend
yarn install
```

This will install all React dependencies (may take a few minutes).

#### 2.2 Configure Frontend Environment

Create or edit `frontend/.env` file:

```env
# Backend API URL
REACT_APP_BACKEND_URL=http://localhost:8080

# WebSocket configuration (for development)
WDS_SOCKET_PORT=443

# Feature flags
REACT_APP_ENABLE_VISUAL_EDITS=false
ENABLE_HEALTH_CHECK=false
```

**Note:** The frontend is configured to connect to `http://localhost:8080` (CodeIgniter backend).

#### 2.3 Start Frontend Development Server

```bash
# Make sure you're in the frontend directory
cd frontend

# Start the development server
yarn start
```

**Expected Output:**
```
Compiled successfully!

You can now view frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

The frontend will:
- ✅ Start on http://localhost:3000
- ✅ Automatically open in your browser
- ✅ Hot reload on code changes

**Frontend:** http://localhost:3000

---

## ✅ Verify Setup

### 4.1 Check Backend

1. Open browser: http://localhost:8080/api/
   - Should see: `{"message":"Navya Clothingo API is live"}`

2. Test API endpoint: http://localhost:8080/api/products
   - Should return JSON with products list

### 4.2 Check Frontend

1. Open browser: http://localhost:3000
   - Should see the Navya Clothingo homepage
   - Preloader should appear briefly

2. Test Admin Login:
   - Go to: http://localhost:3000/admin/login
   - Email: `admin@navya.com`
   - Password: `admin123`

### 4.3 Check Database Connection

You can verify by checking the database:

```bash
mysql -u your_db_username -p navya_clothingo

# Check tables
SHOW TABLES;

# Check users
SELECT id, name, email, role FROM users;

# Exit
exit;
```

---

## 🎯 Development Workflow

### Running Both Servers

You need **two terminal windows**:

**Terminal 1 - Backend:**
```bash
cd backend
php spark serve --host 0.0.0.0 --port 8080
```

**Terminal 2 - Frontend:**
```bash
cd frontend
yarn start
```

### Stopping Servers

- Press `Ctrl + C` in each terminal to stop the servers

### Updating Frontend Build

When you make changes to the React frontend and want to serve it from CodeIgniter:

```bash
# Build React app
cd frontend
yarn build

# Copy build to CodeIgniter public folder
rm -rf ../backend/public/app
cp -R build ../backend/public/app
```

The view stored at `backend/app/Views/app.php` dynamically reads `public/app/asset-manifest.json` so the hashed CSS/JS from the React build load automatically.

---

## 🐛 Troubleshooting

### Backend Issues

**Error: Can't connect to MySQL server**
- ✅ Check database credentials in `backend/.env`
- ✅ Verify MySQL server is running
- ✅ Check firewall settings
- ✅ Test connection: `mysql -h DB_HOST -u DB_USER -p`

**Error: Class not found**
- ✅ Run: `composer install`
- ✅ Check PHP version: `php -v` (should be 8.2+)

**Error: Table already exists**
- ✅ This is normal if database was already set up
- ✅ Run: `php spark migrate:refresh` to reset database

### Frontend Issues

**Error: Port 3000 already in use**
- ✅ Kill process: `lsof -ti:3000 | xargs kill -9` (macOS/Linux)
- ✅ Or change port in `package.json`

**Error: Cannot find module**
- ✅ Run: `yarn install`
- ✅ Delete `node_modules` and `yarn.lock`, then `yarn install`

**Error: Backend connection failed**
- ✅ Verify backend is running on http://localhost:8080
- ✅ Check `REACT_APP_BACKEND_URL` in `frontend/.env`
- ✅ Check CORS settings in `backend/.env`

### Database Issues

**Error: Access denied for user**
- ✅ Verify MySQL credentials in `backend/.env`
- ✅ Check user permissions:
  ```sql
  GRANT ALL PRIVILEGES ON navya_clothingo.* TO 'your_user'@'localhost';
  FLUSH PRIVILEGES;
  ```

**Error: Database doesn't exist**
- ✅ Create database manually (see Step 1.3)
- ✅ Or ensure user has CREATE DATABASE permission

---

## 🔑 Default Credentials

### Admin Login
- **URL:** http://localhost:3000/admin/login
- **Email:** admin@navya.com
- **Password:** admin123

### Customer Login (Sample)
- **URL:** http://localhost:3000/login
- **Email:** john@example.com
- **Password:** password123

---

## 📁 Project Structure

```
navyaaclothingonew/
├── backend/                    # CodeIgniter 4 backend
│   ├── .env                    # ⚠️ Add your DB credentials here
│   ├── app/
│   │   ├── Controllers/        # API & Web controllers
│   │   ├── Models/            # Database models
│   │   ├── Database/          # Migrations & Seeds
│   │   └── Views/             # PHP views
│   ├── public/                # Public assets
│   │   └── app/               # React build output
│   └── spark                   # CodeIgniter CLI
│
├── frontend/                   # React frontend
│   ├── .env                   # Frontend config
│   ├── package.json           # Node dependencies
│   └── src/                  # React source code
│
├── setup_frontend.sh          # Frontend setup script
└── README_SETUP.md            # This file
```

---

## 🚀 Next Steps

1. ✅ Add your MySQL database credentials to `backend/.env`
2. ✅ Run migrations and seeders: `php spark migrate && php spark db:seed InitialDataSeeder`
3. ✅ Start backend server: `php spark serve --host 0.0.0.0 --port 8080`
4. ✅ Start frontend server: `yarn start`
5. ✅ Access application at http://localhost:3000
6. ✅ Login to admin panel and start managing products!

---

## 📚 Additional Resources

- **Deployment Guide:** See `HOSTINGER_DEPLOYMENT.md` for production deployment
- **Project Report:** See `PROJECT_REPORT.md` for complete project analysis
- **CodeIgniter Docs:** https://codeigniter.com/user_guide/

---

**Happy Coding! 🚀**
