#!/bin/bash

# Get local IP address for macOS/Linux
# This IP can be used in .env files to access the app from mobile emulators

echo "Getting your local IP address..."
echo ""

# Try to get IP address (works on macOS and Linux)
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    IP=$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null || ifconfig | grep "inet " | grep -v 127.0.0.1 | awk '{print $2}' | head -n 1)
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    # Linux
    IP=$(hostname -I | awk '{print $1}' 2>/dev/null || ip addr show | grep "inet " | grep -v 127.0.0.1 | awk '{print $2}' | cut -d/ -f1 | head -n 1)
else
    IP="Unable to detect"
fi

if [ -z "$IP" ] || [ "$IP" == "Unable to detect" ]; then
    echo "Could not automatically detect IP address."
    echo "Please find your local IP address manually:"
    echo "  - On macOS: System Preferences > Network"
    echo "  - On Linux: Run 'hostname -I' or 'ip addr show'"
    echo ""
    echo "Once you have your IP, update frontend/.env with:"
    echo "  VITE_API_BASE_URL=http://YOUR_IP:8000"
else
    echo "Your local IP address is: $IP"
    echo ""
    echo "Update frontend/.env with:"
    echo "  VITE_API_BASE_URL=http://$IP:8000"
    echo ""
    echo "Then restart the frontend dev server."
fi

