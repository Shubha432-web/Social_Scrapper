# Social Sentiment Dashboard - Setup Guide

## 🚀 Quick Start (Session 1)

This guide will get you up and running with the Social Sentiment Dashboard in ~30 minutes.

---

## 📋 Prerequisites

- Node.js 18+ installed
- Reddit account (free)
- Claude API key (Anthropic)

---

## Part 1: Get API Credentials (15 minutes)

### Step 1: Reddit API Setup

1. **Create a Reddit account** (if you don't have one):
   - Go to https://reddit.com and sign up

2. **Create a Reddit App**:
   - Go to https://www.reddit.com/prefs/apps
   - Scroll to bottom, click **"create another app..."**

3. **Fill in the form**:
   ```
   Name: Social Feedback Scraper
   App type: Select "script" ✅ (IMPORTANT!)
   Description: Personal social sentiment analysis tool
   About URL: (leave blank)
   Redirect URI: http://localhost:8000
   ```

4. **Click "Create App"**

5. **Copy your credentials**:
   - You'll see something like this:
   ```
   [App Name] personal use script
   [CLIENT_ID] ← 14 character string (e.g., dJ2d4kL3f...)
   secret: [CLIENT_SECRET] ← Click to reveal, 27 characters
   ```

   **Save these:**
   - `CLIENT_ID`
   - `CLIENT_SECRET`
   - Your Reddit username
   - Your Reddit password

### Step 2: Claude API Key

1. Go to https://console.anthropic.com/
2. Navigate to "API Keys"
3. Create a new key or use existing
4. Copy the key (starts with `sk-ant-...`)

---

## Part 2: Backend Setup (5 minutes)

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 2: Configure Environment Variables

```bash
# Copy the example file
cp .env.example .env

# Edit .env with your credentials
nano .env  # or use your favorite editor
```

**Fill in your .env file:**
```env
# Database (leave as-is for SQLite)
DATABASE_URL="file:./dev.db"

# Reddit API (use your credentials from Part 1)
REDDIT_CLIENT_ID=your_client_id_here
REDDIT_CLIENT_SECRET=your_client_secret_here
REDDIT_USERNAME=your_reddit_username
REDDIT_PASSWORD=your_reddit_password

# Claude API (use your key from Part 1)
ANTHROPIC_API_KEY=sk-ant-your-api-key-here

# Server Configuration (leave as-is)
PORT=3000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

### Step 3: Initialize Database

```bash
# Generate Prisma client
npx prisma generate

# Create database schema
npx prisma db push
```

You should see:
```
✔ Generated Prisma Client
✔ The SQLite database "dev.db" was created
```

---

## Part 3: Frontend Setup (2 minutes)

### Step 1: Install Frontend Dependencies

```bash
# Go back to root directory
cd ..

# Install dependencies (if not already installed)
npm install
```

### Step 2: Configure Frontend Environment

```bash
# Copy the example file
cp .env.example .env
```

The `.env` file should contain:
```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

---

## Part 4: Run the Application (2 minutes)

### Step 1: Start the Backend

```bash
cd backend
npm run dev
```

You should see:
```
🚀 Server running on http://localhost:3000
📊 Dashboard API: http://localhost:3000/api/v1/dashboard
🔧 Health check: http://localhost:3000/api/v1/health
```

**Keep this terminal running!**

### Step 2: Start the Frontend (in a new terminal)

```bash
# From the root directory
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 3: Open the Dashboard

Open your browser to: http://localhost:5173

---

## Part 5: Fetch Data (5 minutes)

### Option A: Manual API Trigger (Recommended for Testing)

1. **Test the API**:
   ```bash
   curl http://localhost:3000/api/v1/health
   ```

   You should get: `{"status":"ok","timestamp":"..."}`

2. **Fetch Reddit posts**:
   ```bash
   curl -X POST http://localhost:3000/api/v1/jobs/fetch-reddit
   ```

   This will take 1-2 minutes. You'll see progress in the backend terminal.

3. **Analyze posts with Claude**:
   ```bash
   curl -X POST http://localhost:3000/api/v1/jobs/analyze-sentiment
   ```

   This will analyze posts and should take 30-60 seconds.

4. **Refresh your browser** - you should now see real data!

### Option B: One-Command Full Refresh

```bash
curl -X POST http://localhost:3000/api/v1/jobs/full-refresh
```

This does both fetch + analysis in one go.

---

## 🎉 Success!

You should now see:
- ✅ NPS component removed
- ✅ Theme clusters from Reddit
- ✅ Real social sentiment data
- ✅ AI-powered analysis from Claude

---

## 📊 Verifying Everything Works

### Check 1: Backend Health
```bash
curl http://localhost:3000/api/v1/health
# Should return: {"status":"ok",...}
```

### Check 2: Database
```bash
cd backend
npx prisma studio
```
This opens a web UI at http://localhost:5555 where you can see your database records.

### Check 3: View Dashboard Data
```bash
curl "http://localhost:3000/api/v1/dashboard/Teams%20Search"
```
You should see JSON with theme clusters and recommendations.

---

## 🔧 Troubleshooting

### Problem: "ANTHROPIC_API_KEY not configured"
**Solution**: Check your backend/.env file has the correct Claude API key

### Problem: "Reddit API credentials not configured"
**Solution**: Check your backend/.env file has all 4 Reddit fields filled in

### Problem: "Failed to connect to the API"
**Solution**: Make sure the backend is running (`npm run dev` in backend folder)

### Problem: "No data in dashboard"
**Solution**: Trigger data fetch:
```bash
curl -X POST http://localhost:3000/api/v1/jobs/full-refresh
```

### Problem: Prisma errors
**Solution**: Regenerate the client:
```bash
cd backend
npx prisma generate
npx prisma db push
```

---

## 🎯 Next Steps

### Enable Background Jobs (Optional)

Edit `backend/src/server.ts` and uncomment these lines:

```typescript
// Uncomment these to enable automatic fetching:
await runInitialLoad();
startScheduler();
```

This will:
- Fetch Reddit posts every hour
- Analyze new posts every 30 minutes

### Add More Data Sources

The architecture is ready for:
- X/Twitter API (requires paid tier)
- Bluesky API (free)
- Hacker News API (free)

### Customize AI Analysis

Edit `backend/src/services/claudeService.ts` to adjust:
- Sentiment scoring
- Theme categories
- Prompt engineering

---

## 💰 Cost Estimate (Per Month)

- Reddit API: **$0** (free)
- Claude Haiku 4 API: **$5-15** (based on 10K posts)
- Hosting (local): **$0**

**Total: ~$5-15/month**

---

## 📁 Project Structure

```
Social_Scrapper/
├── backend/
│   ├── src/
│   │   ├── services/
│   │   │   ├── redditService.ts    # Reddit API integration
│   │   │   └── claudeService.ts    # Claude AI analysis
│   │   ├── routes/
│   │   │   ├── dashboard.ts        # Dashboard API endpoints
│   │   │   └── jobs.ts             # Job trigger endpoints
│   │   ├── jobs/
│   │   │   └── scheduler.ts        # Background job scheduler
│   │   └── server.ts               # Express server
│   ├── prisma/
│   │   └── schema.prisma           # Database schema
│   └── .env                        # YOUR SECRETS HERE
├── src/
│   ├── components/
│   │   └── Dashboard.tsx           # Main dashboard (NPS removed!)
│   ├── services/
│   │   └── api.ts                  # Frontend API client
│   ├── hooks/
│   │   └── useDashboardData.ts     # React hook for data fetching
│   └── App.tsx                     # App entry point
└── SETUP.md                        # This file!
```

---

## 🤝 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Verify all environment variables are set
3. Check backend terminal for error messages
4. Make sure both frontend and backend are running

---

## 🎊 Congratulations!

You've successfully built a full-stack social sentiment dashboard with:
- Real-time Reddit integration
- AI-powered sentiment analysis
- Beautiful React dashboard
- RESTful API backend

**Total setup time: ~30 minutes**
**Lines of code written: ~2000+**
**Cost: ~$5-15/month**

Enjoy your dashboard! 🚀
