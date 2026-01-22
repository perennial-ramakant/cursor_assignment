# Frontend Deployment Guide - Fix 404 on Refresh

## Problem
When refreshing pages on the production server (e.g., `/shop`, `/product/1`), you get a 404 error because the server tries to find those files, but they don't exist. React Router handles routing on the client side.

## Solution
The `.htaccess` file has been added to the `frontend/public/` folder. This file will automatically be copied to the `build/` folder when you run `npm run build`.

## Steps to Deploy

### 1. Build the Frontend
```bash
cd frontend
npm run build
# or
yarn build
```

This creates a `build/` folder with all production files, including the `.htaccess` file.

### 2. Upload to Production Server

Upload **ALL contents** of the `frontend/build/` folder to your production server's web root (usually `public_html/` or `www/`).

**Important:** Make sure the `.htaccess` file is uploaded to the root of your web directory.

### 3. Verify .htaccess is in Place

After uploading, verify that `.htaccess` exists in your production web root:
- It should be at the same level as `index.html`
- It should be at the same level as the `static/` folder

### 4. Test

1. Visit your production site
2. Navigate to a route like `/shop` or `/product/1`
3. Refresh the page (F5 or Ctrl+R)
4. It should **NOT** show a 404 error

## If 404 Still Occurs

### Check 1: .htaccess File Location
- Ensure `.htaccess` is in the web root (same directory as `index.html`)
- Check file permissions (should be readable by Apache)

### Check 2: Apache mod_rewrite
- Ensure `mod_rewrite` is enabled on your Apache server
- Contact your hosting provider if unsure

### Check 3: AllowOverride
- Ensure `.htaccess` files are allowed in your Apache configuration
- Some shared hosting providers disable this - contact support

### Check 4: File Permissions
```bash
chmod 644 .htaccess
```

## Alternative: Nginx Configuration

If you're using Nginx instead of Apache, add this to your server block:

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

## Current .htaccess Configuration

The `.htaccess` file:
- ✅ Redirects all non-file requests to `index.html`
- ✅ Excludes API calls (`/api/`)
- ✅ Excludes static assets (`/static/`)
- ✅ Enables compression
- ✅ Sets cache headers
- ✅ Adds security headers

## Notes

- The `.htaccess` file is now in `frontend/public/.htaccess`
- It will be automatically included in every build
- No need to manually copy it after each build

