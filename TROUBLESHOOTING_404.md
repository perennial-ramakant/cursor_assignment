# Troubleshooting 404 Errors on Page Refresh

## Issue
Getting 404 errors when refreshing pages on production server (e.g., `/shop`, `/product/1`).

## Quick Checks

### 1. Verify .htaccess File Location
The `.htaccess` file MUST be in the **root of your web directory** (same level as `index.html`).

**Check on your server:**
```bash
# SSH into your server and check
ls -la public_html/.htaccess
# or
ls -la www/.htaccess
```

### 2. Verify File Permissions
```bash
chmod 644 .htaccess
```

### 3. Check if mod_rewrite is Enabled
Create a test file `test.php` in your web root:
```php
<?php
if (function_exists('apache_get_modules')) {
    if (in_array('mod_rewrite', apache_get_modules())) {
        echo "mod_rewrite is ENABLED";
    } else {
        echo "mod_rewrite is DISABLED - Contact your hosting provider";
    }
} else {
    echo "Cannot check mod_rewrite status";
}
?>
```

### 4. Test .htaccess is Being Read
Add this to the top of your `.htaccess`:
```
# Test - if you see this comment, .htaccess is being read
```

If Apache is reading `.htaccess`, it should work. If not, check with your hosting provider.

## Alternative Solutions

### Solution 1: Use HashRouter (Temporary Fix)
If `.htaccess` doesn't work, you can temporarily switch back to HashRouter:

In `frontend/src/App.js`:
```javascript
import { HashRouter } from "react-router-dom";
// Change BrowserRouter to HashRouter
<HashRouter>
```

This will make URLs like `yoursite.com/#/shop` instead of `yoursite.com/shop`.

### Solution 2: Contact Hosting Provider
Some shared hosting providers:
- Disable `.htaccess` files
- Don't allow `AllowOverride All`
- Have specific requirements

**Ask your hosting provider:**
1. Is `mod_rewrite` enabled?
2. Are `.htaccess` files allowed?
3. Is `AllowOverride All` set for my directory?

### Solution 3: Use Nginx Configuration
If you're using Nginx, add this to your server block:

```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /path/to/your/build;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        # Proxy to your backend API
        proxy_pass http://your-backend-url;
    }
}
```

### Solution 4: Check for Subdirectory Installation
If your site is in a subdirectory (e.g., `yoursite.com/subfolder/`), update `.htaccess`:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /subfolder/
  
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_URI} !^/subfolder/api/
  RewriteCond %{REQUEST_URI} !^/subfolder/static/
  RewriteRule ^ index.html [QSA,L]
</IfModule>
```

## Common Issues

### Issue: .htaccess Not Working
**Possible causes:**
- `mod_rewrite` not enabled
- `AllowOverride` set to `None`
- `.htaccess` file not in correct location
- File permissions incorrect

### Issue: 404 for Specific Routes Only
**Check:**
- Are you accessing routes that exist in your React Router?
- Is the route case-sensitive?
- Check browser console for JavaScript errors

### Issue: Works Locally but Not on Server
**Check:**
- Different server configuration
- Different Apache version
- Different PHP version (if using PHP)
- Server-specific restrictions

## Testing

1. **Test direct file access:**
   - Visit: `yoursite.com/index.html` - Should work
   - Visit: `yoursite.com/` - Should work

2. **Test routing:**
   - Visit: `yoursite.com/shop` - Should work (not 404)
   - Refresh: `yoursite.com/shop` - Should still work (not 404)

3. **Check browser console:**
   - Open DevTools (F12)
   - Check Network tab for failed requests
   - Check Console for errors

## Still Not Working?

1. **Check server error logs:**
   ```bash
   tail -f /var/log/apache2/error.log
   # or
   tail -f /var/log/httpd/error_log
   ```

2. **Enable Apache rewrite logging:**
   Add to `.htaccess`:
   ```apache
   RewriteLog /tmp/rewrite.log
   RewriteLogLevel 3
   ```

3. **Contact support:**
   - Share your `.htaccess` file
   - Share server error logs
   - Mention you're using React Router with BrowserRouter

