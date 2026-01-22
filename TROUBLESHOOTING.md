# Troubleshooting Guide - Frontend Backend Connectivity

## Issue: No Data Showing in Frontend

If you're not seeing any data in the frontend, follow these steps to diagnose and fix the issue.

---

## Step 1: Check Backend is Running

### Verify Backend Server
1. Open terminal and navigate to backend:
```bash
cd backend
php spark serve
```

2. Backend should be running on `http://localhost:8080`

3. Test backend directly in browser:
   - Open: `http://localhost:8080/api/`
   - Should see: `{"success":true,"data":{"message":"Navya Clothingo API is live"}}`

### If Backend is Not Running:
- Check PHP version: `php -v` (needs PHP 8.1+)
- Check if port 8080 is available
- Check for errors in terminal

---

## Step 2: Check Frontend Configuration

### Create `.env` File
1. Navigate to `frontend/` directory
2. Create `.env` file:
```bash
cd frontend
touch .env
```

3. Add this content to `.env`:
```
REACT_APP_BACKEND_URL=http://localhost:8080
```

4. **IMPORTANT**: Restart the frontend development server after creating/updating `.env`:
```bash
# Stop the server (Ctrl+C)
# Then restart:
npm start
# or
yarn start
```

### Verify Environment Variable
1. Open browser console (F12)
2. Look for log message: `API Configuration: { API_BASE_URL: "http://localhost:8080", ... }`
3. If you see `undefined`, the `.env` file is not being read

---

## Step 3: Check Browser Console

### Open Browser Developer Tools
1. Press `F12` or `Right-click → Inspect`
2. Go to **Console** tab
3. Look for:
   - ✅ `API Configuration:` log (should show correct URL)
   - ❌ Red error messages
   - ❌ CORS errors
   - ❌ Network errors

### Common Errors:

#### CORS Error
```
Access to XMLHttpRequest at 'http://localhost:8080/api/products' from origin 'http://localhost:3000' has been blocked by CORS policy
```
**Solution**: Backend CORS is already configured. Make sure backend is running.

#### Network Error
```
Network Error
net::ERR_CONNECTION_REFUSED
```
**Solution**: Backend is not running or wrong URL in `.env`

#### 404 Error
```
Request failed with status code 404
```
**Solution**: Check if API endpoint exists in backend routes

---

## Step 4: Check Network Tab

1. Open browser Developer Tools (F12)
2. Go to **Network** tab
3. Refresh the page
4. Look for API requests:
   - Should see requests to `http://localhost:8080/api/...`
   - Check status codes:
     - ✅ `200` = Success
     - ❌ `404` = Endpoint not found
     - ❌ `500` = Server error
     - ❌ `CORS error` = CORS issue

5. Click on a failed request to see details:
   - **Headers** tab: Check request URL
   - **Response** tab: See error message
   - **Preview** tab: See response data

---

## Step 5: Test API Connectivity

### Test in Browser Console
Open browser console (F12) and run:

```javascript
// Test API connectivity
fetch('http://localhost:8080/api/')
  .then(res => res.json())
  .then(data => console.log('✅ Backend is reachable:', data))
  .catch(err => console.error('❌ Backend connection failed:', err));
```

### Expected Result:
```json
{
  "success": true,
  "data": {
    "message": "Navya Clothingo API is live"
  }
}
```

If this fails, the backend is not running or not accessible.

---

## Step 6: Verify Database Connection

### Check Backend Logs
1. Check backend terminal for database errors
2. Verify database configuration in `backend/app/Config/Database.php`
3. Make sure database exists and is accessible

### Test Database Connection
In backend terminal:
```bash
php spark db:table users
```

---

## Step 7: Common Issues & Solutions

### Issue 1: "Cannot read property 'data' of undefined"
**Cause**: API response structure mismatch
**Solution**: Check API response format matches frontend expectations

### Issue 2: Empty arrays in response
**Cause**: Database is empty
**Solution**: Add test data to database

### Issue 3: Authentication errors
**Cause**: Token expired or invalid
**Solution**: Clear localStorage and login again

### Issue 4: Port already in use
**Cause**: Another process using port 8080
**Solution**: 
```bash
# Find process using port 8080
lsof -i :8080
# Kill the process
kill -9 <PID>
```

---

## Step 8: Quick Fix Checklist

- [ ] Backend is running (`php spark serve`)
- [ ] Backend responds at `http://localhost:8080/api/`
- [ ] Frontend `.env` file exists with `REACT_APP_BACKEND_URL=http://localhost:8080`
- [ ] Frontend server restarted after creating `.env`
- [ ] Browser console shows correct API URL
- [ ] No CORS errors in browser console
- [ ] Network tab shows API requests
- [ ] Database is connected and has data
- [ ] No errors in backend terminal

---

## Debug Mode

### Enable Detailed Logging
The API service now logs all requests and errors to console. Check browser console for:
- `API Configuration:` - Shows configured URL
- `API Success:` - Successful API calls
- `API Error:` - Failed API calls with details

### Test Individual API Calls
In browser console:
```javascript
// Test products API
fetch('http://localhost:8080/api/products')
  .then(res => res.json())
  .then(data => console.log('Products:', data));

// Test categories API
fetch('http://localhost:8080/api/categories')
  .then(res => res.json())
  .then(data => console.log('Categories:', data));
```

---

## Still Not Working?

1. **Check Backend Logs**: Look at backend terminal for errors
2. **Check Frontend Logs**: Look at browser console for errors
3. **Verify URLs**: Make sure both frontend and backend URLs are correct
4. **Clear Cache**: Clear browser cache and localStorage
5. **Restart Everything**: 
   - Stop backend (Ctrl+C)
   - Stop frontend (Ctrl+C)
   - Restart both

---

## Contact Support

If issue persists, provide:
1. Backend terminal output
2. Browser console errors
3. Network tab screenshots
4. `.env` file content (without sensitive data)

