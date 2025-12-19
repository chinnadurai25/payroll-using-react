@echo off
echo Starting Frontend Server on LAN IP 192.168.1.7...
cd frontend
set HOST=192.168.1.7
set PORT=3000
call npm start
pause

