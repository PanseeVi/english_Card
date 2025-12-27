# Deploy to Vercel

## Quick Deploy (Recommended)

### Option 1: Using Vercel CLI
```bash
# Install Vercel CLI if you haven't
npm install -g vercel

# Deploy
vercel
```

### Option 2: Using GitHub + Vercel Web Dashboard
1. Push your code to GitHub:
```bash
# Initialize GitHub remote (if not already done)
git remote add origin https://github.com/YOUR_USERNAME/quizlet-ai.git
git branch -M main
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com)
3. Click "Add New..." → "Project"
4. Import your GitHub repository
5. Vercel will auto-detect it's a Next.js project
6. Click "Deploy"

## Environment Variables
If you're using the Hugging Face API enhancement, add to Vercel:

1. In Vercel Dashboard → Settings → Environment Variables
2. Add: `HF_API_KEY` = your Hugging Face API key
3. Redeploy

**Note:** The app works fine WITHOUT this key - Free Dictionary API provides all word definitions automatically.

## What Gets Deployed
- ✅ Next.js frontend
- ✅ API routes:
  - `/api/generate-vocab` - Generates word definitions
  - `/api/get-word-info` - Gets word pronunciation & examples
- ✅ All styling and animations
- ✅ Local storage (browser-based persistence)

## After Deployment
Your app will be available at: `https://your-project-name.vercel.app`

## Troubleshooting
- **"No meaning found"**: Make sure the word exists in English
- **API errors**: Free Dictionary API is reliable; HF API is optional enhancement
- **Build fails**: Check that `next.config.ts` exists and is valid

---
**Project Stack:**
- Next.js 16.1.1
- React 19.2.3
- TypeScript 5
- Tailwind CSS 4
- Free Dictionary API (no key needed)
- Hugging Face API (optional enhancement)
