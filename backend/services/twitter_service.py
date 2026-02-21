import tweepy
from config import X_BEARER_TOKEN
import re

def get_tweet_id_from_url(url: str):
    match = re.search(r"status/(\d+)", url)
    if match:
        return match.group(1)
    return None

def fetch_tweet(url: str):
    tweet_id = get_tweet_id_from_url(url)
    if not tweet_id:
        raise Exception("Invalid Tweet URL")
        
    if not X_BEARER_TOKEN:
        raise Exception("Twitter API credentials not configured")
        
    client = tweepy.Client(bearer_token=X_BEARER_TOKEN)
    response = client.get_tweet(id=tweet_id, expansions=["author_id"], user_fields=["username"])
    
    if not response or not response.data:
        raise Exception("Tweet not found")
        
    text = response.data.text
    username = "Unknown"
    
    if response.includes and "users" in response.includes:
        user = response.includes["users"][0]
        username = user.username
        
    return {"text": text, "username": f"@{username}"}
