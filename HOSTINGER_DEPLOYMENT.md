# Hostinger Deployment Guide - Complete

Complete guide to deploy Navya Clothingo (Frontend + Backend) on Hostinger.

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Database Setup](#database-setup)
3. [Prepare Application](#prepare-application)
4. [Upload Files](#upload-files)
5. [Backend Configuration](#backend-configuration)
6. [Running Backend](#running-backend)
7. [Frontend Configuration](#frontend-configuration)
8. [Server Configuration](#server-configuration)
9. [SSL Setup](#ssl-setup)
10. [Verification](#verification)
11. [Troubleshooting](#troubleshooting)
12. [Quick Reference](#quick-reference)

---

## 📋 Prerequisites

Before starting, ensure you have:
- ✅ Hostinger account with hosting plan
- ✅ Domain name configured
- ✅ MySQL database created in Hostinger
- ✅ SSH access (for VPS) or File Manager access (for shared hosting)
- ✅ Python 3.9+ support on server
- ✅ Node.js support (for building frontend locally)

---

## 🗄️ Database Setup

### Step 1: Create MySQL Database in Hostinger

1. **Login to Hostinger hPanel**
2. Go to **Databases** → **MySQL Databases**
3. **Create New Database:**
   - Database Name: `navya_clothingo` (or your preferred name)
   - Note down: Database name, username, password, and host

### Step 2: Database Credentials

You'll need these for `backend/.env`:
- **DB_HOST:** Usually `localhost` or provided by Hostinger
- **DB_USER:** Your database username
- **DB_PASSWORD:** Your database password
- **DB_NAME:** Your database name
- **DB_PORT:** Usually `3306`

**Example:**
```
DB_HOST=localhost
DB_USER=u123456789_navya
DB_PASSWORD=your_secure_password
DB_NAME=u123456789_navya_clothingo
DB_PORT=3306
```

---

## 🚀 Prepare Application

### Build Frontend

On your local machine:

```bash
cd frontend
yarn install
yarn build
```

This creates a `build/` folder with optimized production files.

### Prepare Backend

Ensure `backend/requirements.txt` has all dependencies listed.

---

## 📤 Upload Files

### Option A: Using File Manager (Shared Hosting)

1. **Login to Hostinger hPanel**
2. Go to **File Manager**
3. Navigate to `public_html` (or your domain folder)

#### Upload Frontend:
- Upload all files from `frontend/build/` to `public_html/`
- Structure:
  ```
  public_html/
  ├── index.html
  ├── static/
  │   ├── css/
  │   └── js/
  ├── Navya_logo.png
  └── .htaccess
  ```

#### Upload Backend:
- Create folder: `backend/` (or `public_html/backend/`)
- Upload backend files:
  ```
  backend/
  ├── server.py
  ├── database.py
  ├── sample_data.py
  └── requirements.txt
  ```

### Option B: Using FTP/SFTP

1. Get FTP credentials from Hostinger hPanel
2. Use FTP client (FileZilla, WinSCP, etc.)
3. Upload files as described above

### Option C: Using SSH (VPS/Cloud)

```bash
# Compress files
tar -czf navya-clothingo.tar.gz frontend/build backend

# Upload via SCP
scp navya-clothingo.tar.gz username@your-server-ip:/home/username/

# SSH and extract
ssh username@your-server-ip
tar -xzf navya-clothingo.tar.gz
```

---

## ⚙️ Backend Configuration

### Create .env File

On the server, create `backend/.env`:

```env
# MySQL Database Configuration
DB_USER=your_hostinger_db_user
DB_PASSWORD=your_hostinger_db_password
DB_HOST=localhost
DB_PORT=3306
DB_NAME=your_hostinger_db_name

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this
ACCESS_TOKEN_EXPIRE_MINUTES=1440

# CORS Configuration
CORS_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
```

**⚠️ Important:** Use your actual Hostinger database credentials!

### Install Python Dependencies

**Via SSH (VPS):**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

**Via Hostinger Terminal (if available):**
```bash
cd backend
pip3 install -r requirements.txt
```

---

## 🚀 Running Backend

### Method 1: Hostinger Python App (Easiest - Shared Hosting)

1. **Login to Hostinger hPanel**
2. Go to **Advanced** → **Python App** (or search "Python")
3. Click **Create Application**

**Configure:**
- **App Name:** `navya-backend`
- **Python Version:** Select latest (3.9+)
- **App Directory:** `/backend` (or your backend folder path)
- **Startup File:** `server.py`

**Environment Variables:**
Add these in Python App settings:
```
DB_USER=your_db_username
DB_PASSWORD=your_db_password
DB_HOST=localhost
DB_PORT=3306
DB_NAME=your_db_name
JWT_SECRET=your-secret-key-here
CORS_ORIGINS=https://yourdomain.com
ACCESS_TOKEN_EXPIRE_MINUTES=1440
```

**Install Dependencies:**
- Click **"Install Requirements"** in Python App settings
- Or use Terminal: `cd backend && pip3 install -r requirements.txt`

**Start Application:**
- Click **Start** or **Restart** in Python App
- Check **Logs** for any errors

### Method 2: SSH Access (VPS/Cloud Hosting)

**Step 1: Connect via SSH**
```bash
ssh username@your-server-ip
```

**Step 2: Navigate and Setup**
```bash
cd ~/public_html/backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

**Step 3: Create .env**
```bash
nano .env
# Add your database credentials, save with Ctrl+X, Y, Enter
```

**Step 4: Start Backend (Choose One)**

**Option A: Using nohup (Simple)**
```bash
nohup uvicorn server:app --host 0.0.0.0 --port 8001 > backend.log 2>&1 &
ps aux | grep uvicorn  # Check if running
tail -f backend.log    # View logs
```

**Option B: Using PM2 (Recommended)**
```bash
npm install -g pm2
cd ~/public_html/backend
source venv/bin/activate
pm2 start "uvicorn server:app --host 0.0.0.0 --port 8001" --name navya-backend
pm2 save
pm2 startup  # Follow instructions
pm2 status   # Check status
pm2 logs navya-backend  # View logs
```

**Option C: Using Supervisor (Most Reliable)**
```bash
sudo apt-get install supervisor
sudo nano /etc/supervisor/conf.d/navya-backend.conf
```

Add configuration:
```ini
[program:navya-backend]
command=/home/username/public_html/backend/venv/bin/uvicorn server:app --host 0.0.0.0 --port 8001
directory=/home/username/public_html/backend
user=username
autostart=true
autorestart=true
stderr_logfile=/var/log/navya-backend.err.log
stdout_logfile=/var/log/navya-backend.out.log
environment=PATH="/home/username/public_html/backend/venv/bin"
```

Update Supervisor:
```bash
sudo supervisorctl reread
sudo supervisorctl update
sudo supervisorctl start navya-backend
sudo supervisorctl status navya-backend  # Check status
```

### Method 3: Hostinger Terminal (If Available)

1. Go to **hPanel** → **Advanced** → **Terminal**
2. Run:
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
nano .env  # Add credentials
nohup uvicorn server:app --host 0.0.0.0 --port 8001 > backend.log 2>&1 &
```

---

## 🌐 Server Configuration

### Apache Configuration (Most Hostinger Plans)

Create `.htaccess` in `public_html/`:

```apache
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
```

**Note:** If using Python App, replace `8001` with the port provided by Hostinger.

### Nginx Configuration (VPS/Cloud)

Create `/etc/nginx/sites-available/yourdomain.com`:

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    # Frontend
    root /home/username/public_html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:8001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Static files
    location /static {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

---

## 🔒 SSL Setup

### Enable SSL in Hostinger

1. Go to **hPanel** → **SSL**
2. Install **Free SSL** (Let's Encrypt) or **Premium SSL**
3. Enable **Force HTTPS Redirect**

### Update Environment Variables

Update `backend/.env`:
```env
CORS_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
```

Update `frontend/.env` (before rebuilding):
```env
REACT_APP_BACKEND_URL=https://yourdomain.com
```

Rebuild frontend:
```bash
cd frontend
yarn build
# Re-upload build folder
```

---

## ✅ Verification

### Check Backend

1. **Test API endpoint:**
   ```
   https://yourdomain.com/api/
   ```
   Should return: `{"message":"Navya Clothingo API is live"}`

2. **Check API docs:**
   ```
   https://yourdomain.com/api/docs
   ```

3. **Check if backend is running:**
   ```bash
   ps aux | grep uvicorn
   curl http://localhost:8001/api/
   ```

### Check Frontend

1. **Visit your domain:**
   ```
   https://yourdomain.com
   ```
   Should show Navya Clothingo homepage

2. **Test admin login:**
   ```
   https://yourdomain.com/admin/login
   ```
   - Email: `admin@navya.com`
   - Password: `admin123`

### Check Database

Via Hostinger phpMyAdmin:
1. Go to **Databases** → **phpMyAdmin**
2. Select your database
3. Verify tables are created:
   - `users`, `products`, `categories`, `orders`, `newsletter`, `contacts`, `status_checks`

---

## 🐛 Troubleshooting

### Backend Not Starting

**Check logs:**
```bash
# Python App logs in hPanel
# PM2 logs
pm2 logs navya-backend

# Supervisor logs
sudo tail -f /var/log/navya-backend.err.log

# Direct logs
tail -f backend.log
```

**Common issues:**
- ✅ Check database credentials in `.env`
- ✅ Verify Python dependencies installed: `pip install -r requirements.txt`
- ✅ Check port 8001 is available: `lsof -i :8001`
- ✅ Verify MySQL connection: `mysql -h localhost -u DB_USER -p`

**"Command not found: uvicorn"**
```bash
source venv/bin/activate
pip install -r requirements.txt
```

**"Port 8001 already in use"**
```bash
lsof -i :8001
kill -9 PID_NUMBER
# Or use different port
```

**"Can't connect to MySQL"**
- Check `.env` file has correct credentials
- Verify database exists in Hostinger
- Test: `mysql -h localhost -u DB_USER -p DB_NAME`
- Check user has proper permissions

**"Module not found"**
```bash
cd backend
source venv/bin/activate
pip install -r requirements.txt
```

**Backend starts but API doesn't work**
- Check backend is running: `ps aux | grep uvicorn`
- Test directly: `curl http://localhost:8001/api/`
- Check `.htaccess` proxy configuration
- Verify CORS settings in `.env`

### Frontend Not Loading

**Check:**
- ✅ Files uploaded to correct directory
- ✅ `.htaccess` file exists (for Apache)
- ✅ `index.html` is in root
- ✅ Static files are accessible
- ✅ Check browser console for errors

### API Not Working

**Check:**
- ✅ Backend server is running
- ✅ Proxy configuration is correct
- ✅ CORS settings allow your domain
- ✅ SSL certificate is valid
- ✅ Port number matches in `.htaccess`

### Database Connection Errors

**Check:**
- ✅ Database credentials are correct
- ✅ Database exists in Hostinger
- ✅ User has proper permissions
- ✅ Host is correct (usually `localhost`)

---

## 🎯 Quick Reference

### Quick Deployment Steps

1. ✅ Create MySQL database in Hostinger
2. ✅ Build frontend: `cd frontend && yarn build`
3. ✅ Upload `frontend/build/*` to `public_html/`
4. ✅ Upload `backend/*` to server
5. ✅ Create `backend/.env` with database credentials
6. ✅ Install dependencies: `pip install -r requirements.txt`
7. ✅ Start backend (Python App/SSH/PM2/Supervisor)
8. ✅ Configure `.htaccess` for API proxy
9. ✅ Enable SSL certificate
10. ✅ Test and verify

### File Structure on Server

```
public_html/                    (Frontend)
├── index.html
├── static/
│   ├── css/
│   └── js/
├── Navya_logo.png
└── .htaccess

backend/                        (Backend)
├── server.py
├── database.py
├── sample_data.py
├── requirements.txt
└── .env                        (Create this with your DB creds)
```

### Default Credentials

**Admin Login:**
- Email: `admin@navya.com`
- Password: `admin123`

⚠️ **Change password in production!**

### Quick Commands

**SSH Quick Start:**
```bash
cd ~/public_html/backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
nano .env  # Add credentials
nohup uvicorn server:app --host 0.0.0.0 --port 8001 > backend.log 2>&1 &
ps aux | grep uvicorn  # Verify running
```

**Check Backend Status:**
```bash
# PM2
pm2 status
pm2 logs navya-backend

# Supervisor
sudo supervisorctl status navya-backend

# Direct
ps aux | grep uvicorn
tail -f backend.log
```

**Restart Backend:**
```bash
# PM2
pm2 restart navya-backend

# Supervisor
sudo supervisorctl restart navya-backend

# Python App
# Use restart button in hPanel
```

---

## 📝 Post-Deployment Checklist

- [ ] Backend server running and accessible
- [ ] Frontend loads correctly
- [ ] API endpoints working (`/api/`)
- [ ] Database tables created
- [ ] SSL certificate installed
- [ ] Admin login works
- [ ] Products can be created/edited
- [ ] Orders can be placed
- [ ] CORS configured correctly
- [ ] Environment variables set
- [ ] Logs are being generated
- [ ] Error handling works

---

## 🔄 Updating the Application

### Update Backend:
1. Upload new files via FTP/SSH
2. Restart backend server:
   ```bash
   # Supervisor
   sudo supervisorctl restart navya-backend
   
   # PM2
   pm2 restart navya-backend
   ```

### Update Frontend:
1. Rebuild locally: `cd frontend && yarn build`
2. Upload new `build/` folder
3. Replace files in `public_html/`

---

## 📞 Hostinger-Specific Notes

### Shared Hosting:
- ⚠️ May not support long-running Python processes
- ⚠️ Use Hostinger's Python App feature
- ⚠️ Port restrictions may apply
- ✅ Use File Manager for file uploads
- ✅ Use phpMyAdmin for database management

### VPS/Cloud Hosting:
- ✅ Full control over server
- ✅ Can use Supervisor/PM2
- ✅ Can configure Nginx/Apache
- ✅ SSH access available
- ✅ More flexibility

### Recommended Plan:
- **VPS or Cloud Hosting** (for better control)
- Or **Business Shared Hosting** (if Python App supported)

---

## 🆘 Still Having Issues?

1. **Check Hostinger Plan:**
   - Shared hosting → Use Python App method
   - VPS/Cloud → Use SSH method

2. **Check Logs:**
   - Python App logs in hPanel
   - Terminal/SSH logs
   - Error messages will tell you what's wrong

3. **Contact Hostinger Support:**
   - Ask about Python support
   - Ask about port availability
   - Ask about process management options

4. **Verify Files:**
   - All backend files uploaded?
   - `.env` file created with correct credentials?
   - `requirements.txt` present?

---

**Need Help?** Contact Hostinger support or refer to troubleshooting section above.

**Good Luck with Your Deployment! 🚀**
