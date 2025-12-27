@echo off
REM Quick Start - Mini Quizlet AI (Windows)

echo 🚀 Mini Quizlet AI - Quick Start (Windows)
echo ==========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js not found. Please install Node.js 16+
    echo    Visit: https://nodejs.org
    pause
    exit /b 1
)

echo ✅ Node.js found: 
node -v
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ npm not found. Please install npm.
    pause
    exit /b 1
)

echo ✅ npm found: 
npm -v
echo.

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

echo.
echo ⚙️  Setting up environment variables...

REM Check if .env.local exists
if not exist ".env.local" (
    echo 📝 Creating .env.local file...
    echo HF_API_KEY=your_hugging_face_api_key_here > .env.local
    echo ❗ Please add your Hugging Face API Key to .env.local
    echo    Get API Key: https://huggingface.co/settings/tokens
) else (
    echo ✅ .env.local already exists
)

echo.
echo 🎉 Setup complete!
echo.
echo 📌 Next steps:
echo    1. Add your HF_API_KEY to .env.local
echo    2. Run: npm run dev
echo    3. Open: http://localhost:3000
echo.
echo 📖 Documentation:
echo    - README.md - Project overview
echo    - GUIDE.md - Complete user guide
echo    - FEATURES.md - Feature list
echo.
echo Happy Learning! 📚✨
echo.
pause
