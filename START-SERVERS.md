# How to Start the Application

## Quick Start (Windows)

### Option 1: Use Batch Files
1. Double-click `start-backend.bat` to start the backend server
2. Wait 3-5 seconds, then double-click `start-frontend.bat` to start the frontend server

### Option 2: Manual Start

#### Start Backend Server:
1. Open PowerShell or Command Prompt
2. Navigate to the backend folder:
   ```powershell
   cd backend
   ```
3. Start the server:
   ```powershell
   node server.js
   ```
4. You should see: "Server running on http://192.168.1.7:5000"

#### Start Frontend Server:
1. Open a NEW PowerShell or Command Prompt window
2. Navigate to the frontend folder:
   ```powershell
   cd frontend
   ```
3. Set the HOST environment variable and start:
   ```powershell
   $env:HOST='192.168.1.7'
   npm start
   ```
   OR on Command Prompt:
   ```cmd
   set HOST=192.168.1.7
   npm start
   ```

## Verify Servers Are Running

Check if ports are listening:
```powershell
netstat -ano | findstr ":5000 :3000"
```

You should see:
- Port 5000 (Backend) - LISTENING
- Port 3000 (Frontend) - LISTENING

## Access the Application

Once both servers are running:
- Frontend: http://192.168.1.7:3000
- Backend API: http://192.168.1.7:5000

## Troubleshooting

### Connection Refused Error

1. **Check if MongoDB is running:**
   ```powershell
   # MongoDB should be running on localhost:27017
   # Start MongoDB service if needed
   ```

2. **Check Windows Firewall:**
   - Go to Windows Defender Firewall
   - Allow Node.js through firewall for ports 3000 and 5000
   - Or temporarily disable firewall to test

3. **Verify IP Address:**
   - Make sure your computer's IP is actually 192.168.1.7
   - Check with: `ipconfig` (look for IPv4 Address)
   - Update the IP in:
     - `backend/server.js` (if different)
     - `frontend/package.json` (HOST variable)
     - `frontend/.env` (REACT_APP_API_URL)

4. **Check Server Logs:**
   - Backend: Should show "MongoDB Connected" and "Server running on..."
   - Frontend: Should show "Compiled successfully!" and "webpack compiled"

### If Frontend Still Won't Bind to LAN IP

Try this alternative method:
```powershell
cd frontend
set HOST=0.0.0.0
set PORT=3000
npm start
```

Then access via: http://192.168.1.7:3000

## Default Login Credentials

- Username: `admin`
- Password: `admin123`

**Important:** Change the password after first login!

