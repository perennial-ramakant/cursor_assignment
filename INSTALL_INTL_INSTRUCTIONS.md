# Install PHP intl Extension for XAMPP

## Prerequisites (Already Installed ✅)
- ✅ icu4c library
- ✅ autoconf

## Installation Steps

Run these commands in your terminal (you'll be prompted for your password):

```bash
# 1. Navigate to XAMPP directory
cd /Applications/XAMPP/xamppfiles

# 2. Update PECL channels
sudo ./bin/pecl channel-update pecl.php.net

# 3. Install intl extension
# When prompted for ICU directory, enter: /opt/homebrew/opt/icu4c
sudo ./bin/pecl install intl
```

**Important:** During the `pecl install intl` command, if it asks for the ICU directory, enter:
```
/opt/homebrew/opt/icu4c
```

## After Installation

1. **Enable the extension in php.ini:**
   The extension line should already be added. Verify by checking:
   ```bash
   grep "extension=intl" /Applications/XAMPP/xamppfiles/etc/php.ini
   ```

2. **Restart Apache:**
   - Use XAMPP Control Panel to restart Apache, OR
   - Run: `sudo /Applications/XAMPP/xamppfiles/bin/apachectl restart`

3. **Verify installation:**
   ```bash
   /Applications/XAMPP/xamppfiles/bin/php -m | grep intl
   ```
   You should see `intl` in the output.

## Access Your Application

Once intl is installed and Apache is restarted, access your CodeIgniter backend at:
- **Main URL**: http://localhost/navyaclothingonew/backend/public/
- **API endpoints**: http://localhost/navyaclothingonew/backend/public/api/...

