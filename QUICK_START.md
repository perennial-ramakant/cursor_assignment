# Quick Start Guide

Get up and running in 5 minutes! 🚀

## Prerequisites Check

Make sure you have installed:
- ✅ Node.js (v18+)
- ✅ Yarn (`npm install -g yarn`)
- ✅ Python (3.9+)
- ✅ MySQL (5.7+ or 8.0+)

## Step-by-Step Setup

### 1️⃣ Backend Setup (Terminal 1)

```bash
# Navigate to backend
cd backend

# Install Python dependencies
pip install -r requirements.txt

# ⚠️ IMPORTANT: Edit .env file and add your MySQL credentials
# Open backend/.env and update:
#   DB_USER=your_username
#   DB_PASSWORD=your_password
#   DB_HOST=your_mysql_host

# Start backend server
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

**✅ Backend running on:** http://localhost:8001

### 2️⃣ Frontend Setup (Terminal 2)

Open a **NEW terminal window**:

```bash
# Navigate to frontend
cd frontend

# Install Node dependencies (first time only)
yarn install

# Start frontend server
yarn start
```

**✅ Frontend running on:** http://localhost:3000

### 3️⃣ Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8001/api/
- **API Docs:** http://localhost:8001/docs
- **Admin Panel:** http://localhost:3000/admin/login

### 4️⃣ Login Credentials

**Admin Login:**
- Email: `admin@navya.com`
- Password: `admin123`

**Customer Login (Sample):**
- Email: `john@example.com`
- Password: `password123`

## ⚠️ Important: Database Configuration

Before starting the backend, you **MUST** update `backend/.env` with your MySQL credentials:

```env
DB_USER=your_actual_username
DB_PASSWORD=your_actual_password
DB_HOST=your_mysql_server_host
DB_PORT=3306
DB_NAME=navya_clothingo
```

The database and tables will be created automatically on first startup!

## Troubleshooting

**Backend won't start?**
- ✅ Check MySQL credentials in `backend/.env`
- ✅ Verify MySQL server is running
- ✅ Test connection: `mysql -h DB_HOST -u DB_USER -p`

**Frontend won't start?**
- ✅ Run `yarn install` in frontend directory
- ✅ Check if port 3000 is available

**Can't connect to database?**
- ✅ Verify credentials are correct
- ✅ Check firewall settings
- ✅ Ensure MySQL server allows remote connections

## Need More Help?

See `SETUP.md` for detailed instructions and troubleshooting.

---

**That's it! You're ready to go! 🎉**

