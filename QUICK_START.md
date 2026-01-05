# 🚀 Quick Start Guide

## One-Time Setup (15 mins)

### 1. Get Reddit API Credentials
Visit: https://www.reddit.com/prefs/apps
- Click "create another app"
- Name: `Social Feedback Scraper`
- Type: **script** (important!)
- Redirect URI: `http://localhost:8000`
- Save your `CLIENT_ID` and `CLIENT_SECRET`

### 2. Get Claude API Key
Visit: https://console.anthropic.com/
- Go to "API Keys"
- Copy your key (starts with `sk-ant-`)

### 3. Configure Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your credentials
npx prisma generate
npx prisma db push
```

### 4. Configure Frontend
```bash
cd ..
npm install  # if not already done
```

## Running the App

### Terminal 1 - Backend:
```bash
cd backend
npm run dev
```

### Terminal 2 - Frontend:
```bash
npm run dev
```

### Terminal 3 - Fetch Data:
```bash
# Fetch Reddit posts + analyze with Claude
curl -X POST http://localhost:3000/api/v1/jobs/full-refresh
```

## Open Dashboard
http://localhost:5173

---

## Useful Commands

### Fetch only Reddit posts:
```bash
curl -X POST http://localhost:3000/api/v1/jobs/fetch-reddit
```

### Analyze posts with Claude:
```bash
curl -X POST http://localhost:3000/api/v1/jobs/analyze-sentiment
```

### View database:
```bash
cd backend
npx prisma studio
# Opens at http://localhost:5555
```

### Check API health:
```bash
curl http://localhost:3000/api/v1/health
```

---

## Troubleshooting

**"No data in dashboard"**
→ Run: `curl -X POST http://localhost:3000/api/v1/jobs/full-refresh`

**"API not configured"**
→ Check `backend/.env` has all credentials filled in

**"Failed to connect"**
→ Make sure backend is running (`npm run dev` in backend folder)

---

## What's Included

✅ NPS component removed
✅ Reddit API integration (free)
✅ Claude Haiku 4 AI analysis (~$5-15/month)
✅ SQLite database (local, free)
✅ Express REST API
✅ React dashboard with real-time data
✅ Sentiment analysis
✅ Theme clustering
✅ Feature recommendations

**Total Cost: ~$5-15/month**
