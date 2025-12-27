#!/bin/bash
# Quick Start - Mini Quizlet AI

echo "🚀 Mini Quizlet AI - Quick Start"
echo "=================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not installed. Please install Node.js 16+ first."
    echo "   Visit: https://nodejs.org"
    exit 1
fi

echo "✅ Node.js found: $(node -v)"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm not found. Please install npm."
    exit 1
fi

echo "✅ npm found: $(npm -v)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

echo ""
echo "⚙️  Setting up environment variables..."

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    echo "📝 Creating .env.local file..."
    echo "HF_API_KEY=your_hugging_face_api_key_here" > .env.local
    echo "❗ Please add your Hugging Face API Key to .env.local"
    echo "   Get API Key: https://huggingface.co/settings/tokens"
else
    echo "✅ .env.local already exists"
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "📌 Next steps:"
echo "   1. Add your HF_API_KEY to .env.local"
echo "   2. Run: npm run dev"
echo "   3. Open: http://localhost:3000"
echo ""
echo "📖 Documentation:"
echo "   - README.md - Project overview"
echo "   - GUIDE.md - Complete user guide"
echo "   - FEATURES.md - Feature list"
echo ""
echo "Happy Learning! 📚✨"
