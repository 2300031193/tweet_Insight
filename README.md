# X-COVID Insight

Premium AI-powered tweet analysis platform designed in official X (Twitter) theme.

## Features
- Fetches real-time tweets using Tweepy v2.
- Performs Sentiment Analysis (RoBERTa).
- Detects Toxicity and Hate Speech (Toxic-BERT).
- Detects Sarcasm.
- Generates Tweet Summaries (BART).
- Smooth X-theme GSAP Animations.

## Running Locally

1. Create a `.env` file based on `.env.example` and add your X API credentials inside `backend/.env`.

2. Backend:
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

3. Frontend:
```bash
cd frontend
npm install
npm run dev
```
