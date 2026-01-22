# Quick Fix Guide - No Data Showing

## Immediate Steps to Fix

### 1. Create Frontend `.env` File

```bash
cd frontend
echo "REACT_APP_BACKEND_URL=http://localhost:8080" > .env
```

**IMPORTANT**: After creating `.env`, you MUST restart the frontend server:
```bash
# Stop server (Ctrl+C)
npm start
# or
yarn start
```

### 2. Verify Backend is Running

```bash
cd backend
php spark serve
```

Backend should show: `CodeIgniter development server started on http://localhost:8080`

### 3. Test Backend in Browser

Open: `http://localhost:8080/api/`

Should see:
```json
{"success":true,"data":{"message":"Navya Clothingo API is live"}}
```

### 4. Check Browser Console

1. Open browser (F12)
2. Go to Console tab
3. Look for:
   - `API Configuration:` - Should show `http://localhost:8080`
   - `API Success:` or `API Error:` messages

### 5. Check Network Tab

1. Open browser (F12)
2. Go to Network tab
3. Refresh page
4. Look for requests to `http://localhost:8080/api/...`
5. Check if they return `200` status or errors

---

## Common Issues

### Issue: `.env` file not working
**Solution**: 
- Make sure file is named exactly `.env` (not `.env.txt`)
- File must be in `frontend/` directory
- Restart frontend server after creating file

### Issue: Backend not responding
**Solution**:
- Check if backend is running: `php spark serve`
- Check if port 8080 is available
- Try different port: `php spark serve --port=8081` (then update `.env`)

### Issue: CORS errors
**Solution**: 
- Backend CORS is already configured
- Make sure backend is running
- Check browser console for specific CORS error

### Issue: Database empty
**Solution**: 
- Add test data to database
- Or check if database connection is working

---

## Test Connectivity

Run this in browser console (F12):

```javascript
fetch('http://localhost:8080/api/')
  .then(res => res.json())
  .then(data => console.log('✅ Backend OK:', data))
  .catch(err => console.error('❌ Backend Error:', err));
```

If this fails, backend is not running or not accessible.

---

## Still Not Working?

1. Check `TROUBLESHOOTING.md` for detailed steps
2. Check browser console for specific errors
3. Check backend terminal for errors
4. Verify both servers are running

