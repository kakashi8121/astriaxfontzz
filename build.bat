@echo off
setlocal enabledelayedexpansion

echo ==============================================================
echo                 ASTRIAXFONTZZ BUILD SYSTEM
echo             Crafted by Sriharee (Kakashi)
echo ==============================================================
echo.

:: 1. Check Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not found in your PATH!
    echo Please install Node.js from https://nodejs.org/ (v18+ recommended)
    pause
    exit /b 1
)

:: 2. Check npm
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] npm is not found in your PATH!
    echo Please ensure npm is installed and added to PATH.
    pause
    exit /b 1
)

echo [1/5] Checking dependencies...
if not exist "node_modules\" (
    echo [INFO] node_modules not found. Installing dependencies...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] npm install failed!
        pause
        exit /b 1
    )
) else (
    echo [OK] Dependencies are installed.
)

:: 3. Check App Icons
echo [2/5] Verifying icon assets...
if not exist "build\icon.ico" (
    echo [INFO] Generating application icons...
    python assets\branding\update_icon.py
)

:: 4. Build TypeScript & React Bundles
echo [3/5] Compiling application source...
call npm run build
if %errorlevel% neq 0 (
    echo [ERROR] Build failed! Check the TypeScript/Vite errors above.
    pause
    exit /b 1
)
echo [OK] Main and Renderer bundles compiled successfully.

:: 5. Run Automated Tests
echo [4/5] Running verification tests...
call npm test
if %errorlevel% neq 0 (
    echo [ERROR] Tests failed!
    pause
    exit /b 1
)

:: 6. Package Windows Standalone Application & Installer
echo [5/5] Packaging Windows executable and NSIS installer...
call npx electron-builder --win
if %errorlevel% neq 0 (
    echo [ERROR] Electron packaging failed!
    pause
    exit /b 1
)

echo.
echo ==============================================================
echo                  BUILD COMPLETED SUCCESSFULLY!
echo ==============================================================
echo.
echo Application deliverables generated in "release\" folder:
echo   - Installer:  release\AstriaxFontzz Setup.exe
echo   - Portable:   release\AstriaxFontzz.exe
echo.
echo Thank you for using AstriaxFontzz by Sriharee (Kakashi)!
echo.
pause
