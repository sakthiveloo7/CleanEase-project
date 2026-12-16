@echo off
cd /d "%~dp0"
title CleanEase launcher

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Install the LTS version from https://nodejs.org then run this file again.
  pause
  exit /b
)

if not exist backend\.env (
  copy backend\.env.example backend\.env >nul
  rem Make a random secret for JWT automatically
  powershell -NoProfile -Command "(Get-Content backend\.env) -replace 'put-a-long-random-text-here', ([guid]::NewGuid().ToString('N') + [guid]::NewGuid().ToString('N')) | Set-Content backend\.env"
  echo.
  echo I made the file backend\.env for you.
  echo Notepad will open. Change ONLY the MONGODB_URI line to your own MongoDB link.
  echo Save the file, close Notepad, then double-click START-WINDOWS.bat again.
  start notepad backend\.env
  pause
  exit /b
)
if not exist frontend\.env copy frontend\.env.example frontend\.env >nul

if not exist backend\node_modules (
  echo Installing backend packages. Please wait...
  pushd backend
  call npm install
  popd
)
if not exist frontend\node_modules (
  echo Installing frontend packages. Please wait...
  pushd frontend
  call npm install
  popd
)

start "CleanEase backend" /D "%~dp0backend" cmd /k npm run dev
start "CleanEase frontend" /D "%~dp0frontend" cmd /k npm run dev
timeout /t 10 >nul
start http://localhost:5173
