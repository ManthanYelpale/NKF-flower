
@echo off
title NKJ Flower Boutique - Startup Script
echo ==========================================
echo Starting NKJ Crochet and Craft - Flower Bouquet Shop
echo ==========================================
echo.

:: Check if Node is installed
node -v >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Node.js is not installed or not in PATH! 
    echo Please install Node.js from https://nodejs.org/ to run this project.
    echo.
    pause
    exit /b 1
)

:: Check if dependencies are installed. If not, install them.
if not exist "node_modules\" (
    echo [INFO] node_modules not found. Running npm install...
    call npm install
    if %ERRORLEVEL% neq 0 (
        echo [ERROR] Failed to install dependencies.
        echo.
        pause
        exit /b 1
    )
) else (
    echo [INFO] Dependencies found.
)

:: Start the application
echo [INFO] Starting the Vite development server...
echo.
call npm run dev

pause
