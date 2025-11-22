# Running on Android Studio Emulator

This guide will help you run your PWA on Android Studio Emulator.

## Prerequisites

1. Android Studio installed with an emulator configured
2. Node.js and npm installed
3. Both backend and frontend dependencies installed

## Setup Steps

### 1. Create Environment File

Create a `.env` file in the `frontend` directory:

```bash
cd frontend
touch .env
```

Add the following content to `frontend/.env`:

```
# For Android Studio Emulator
# Android emulator uses 10.0.2.2 to access host machine's localhost
VITE_API_BASE_URL=http://10.0.2.2:8000
```

**Important:** Android emulators use `10.0.2.2` as a special IP address that maps to your host machine's `localhost` (127.0.0.1).

### 2. Start the Backend Server

Open a terminal and start the backend:

```bash
cd backend
npm run dev
```

The backend should be running on `http://localhost:8000` (or `http://0.0.0.0:8000` which is accessible from the emulator).

### 3. Start the Frontend Dev Server

Open another terminal and start the frontend:

```bash
cd frontend
npm run dev
```

The frontend dev server will start with `--host` flag, making it accessible on your network. You'll see output like:

```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: http://192.168.x.x:5173/
```

### 4. Start Android Studio Emulator

1. Open Android Studio
2. Open AVD Manager (Tools → Device Manager, or click the device icon in the toolbar)
3. Start an emulator (click the play button next to an AVD)

Wait for the emulator to fully boot.

### 5. Access the App in the Emulator

You have two options:

#### Option A: Use Chrome Browser in Emulator

1. Open Chrome browser in the Android emulator
2. Type your local IP address with the frontend port. For example:
   ```
   http://10.0.0.2:5173
   ```
   
   **Note:** For the Vite dev server, you need to use `10.0.0.2` (different from the API endpoint) or find your machine's IP address and use that.

#### Option B: Find Your Machine's IP Address (Recommended)

1. On macOS, run:
   ```bash
   ipconfig getifaddr en0
   ```
   Or check System Settings → Network

2. In the Android emulator's Chrome browser, navigate to:
   ```
   http://YOUR_IP_ADDRESS:5173
   ```
   For example: `http://192.168.1.100:5173`

### 6. Troubleshooting

#### Backend Connection Issues

If the app can't connect to the backend:
- Verify that `frontend/.env` has `VITE_API_BASE_URL=http://10.0.2.2:8000`
- Make sure the backend server is running and listening on `0.0.0.0:8000`
- Check the backend console for any errors

#### Frontend Not Accessible

If you can't access the frontend:
- Make sure the Vite dev server is running with `--host` flag (already configured in package.json)
- Check your firewall settings
- Try using `10.0.0.2` instead of your local IP
- Verify the port number (default is 5173)

#### CORS Issues

The backend already has CORS enabled, but if you encounter issues, check that the backend's `cors()` middleware is properly configured in `backend/src/server.ts`.

## Alternative: Using ADB Port Forwarding

If the network approach doesn't work, you can use ADB port forwarding:

```bash
# Forward frontend port
adb reverse tcp:5173 tcp:5173

# Forward backend port
adb reverse tcp:8000 tcp:8000
```

Then in your `.env` file, use:
```
VITE_API_BASE_URL=http://localhost:8000
```

And access the app at `http://localhost:5173` in the emulator's browser.

## Testing the PWA Features

Once the app is running in the emulator:
1. The app should load and display properly
2. You can test task creation, editing, and completion
3. The service worker should register (check in Chrome DevTools → Application → Service Workers)
4. You can test offline functionality
5. You can install the PWA by clicking "Add to Home Screen" in Chrome's menu

