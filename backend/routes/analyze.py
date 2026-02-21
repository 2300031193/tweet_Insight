from fastapi import APIRouter, HTTPException
from schemas import FetchTweetRequest, AnalyzeRequest
from services import twitter_service, analyzer

router = APIRouter()

@router.post("/fetch-tweet")
async def fetch_tweet(req: FetchTweetRequest):
    if not req.url:
        raise HTTPException(status_code=400, detail="URL is required")
        
    try:
        data = twitter_service.fetch_tweet(req.url)
        return {"tweet_text": data["text"], "username": data["username"], "timestamp": "Just now"}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/analyze")
async def analyze(req: AnalyzeRequest):
    try:
        results = analyzer.analyze_text(req.text, req.username)
        return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
