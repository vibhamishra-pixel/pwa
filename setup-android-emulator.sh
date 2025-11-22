#!/bin/bash

# Setup script for Android Studio Emulator
# This script creates the .env file with the correct configuration

echo "Setting up Android Studio Emulator configuration..."
echo ""

FRONTEND_DIR="frontend"
ENV_FILE="$FRONTEND_DIR/.env"

# Check if frontend directory exists
if [ ! -d "$FRONTEND_DIR" ]; then
    echo "Error: Frontend directory not found!"
    exit 1
fi

# Create .env file with Android emulator configuration
cat > "$ENV_FILE" << EOF
# For Android Studio Emulator
# Android emulator uses 10.0.2.2 to access host machine's localhost
VITE_API_BASE_URL=http://10.0.2.2:8000
EOF

echo "✓ Created $ENV_FILE with Android emulator configuration"
echo ""
echo "Configuration:"
echo "  VITE_API_BASE_URL=http://10.0.2.2:8000"
echo ""
echo "Next steps:"
echo "  1. Start the backend: cd backend && npm run dev"
echo "  2. Start the frontend: cd frontend && npm run dev"
echo "  3. Start Android Studio Emulator"
echo "  4. Open Chrome in the emulator and navigate to your local IP:5173"
echo ""
echo "For detailed instructions, see ANDROID_EMULATOR_SETUP.md"

