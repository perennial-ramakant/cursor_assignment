#!/bin/bash

# Script to install PHP intl extension for XAMPP on macOS

echo "Installing PHP intl extension for XAMPP..."
echo "This requires administrator privileges."

cd /Applications/XAMPP/xamppfiles

# Update PECL channel
sudo ./bin/pecl channel-update pecl.php.net

# Install intl extension
sudo ./bin/pecl install intl

# Enable the extension in php.ini
echo ""
echo "Enabling intl extension in php.ini..."
if grep -q "extension=intl" etc/php.ini; then
    echo "intl extension already enabled in php.ini"
elif grep -q ";extension=intl" etc/php.ini; then
    sudo sed -i '' 's/;extension=intl/extension=intl/' etc/php.ini
    echo "Enabled intl extension in php.ini"
else
    echo "extension=intl" | sudo tee -a etc/php.ini
    echo "Added intl extension to php.ini"
fi

echo ""
echo "Installation complete! Please restart Apache in XAMPP."
echo "You can test if intl is loaded by running:"
echo "/Applications/XAMPP/xamppfiles/bin/php -m | grep intl"

