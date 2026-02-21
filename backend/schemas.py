from pydantic import BaseModel
from typing import Dict, Any, Optional

class FetchTweetRequest(BaseModel):
    url: Optional[str] = None
    text: Optional[str] = None

class AnalyzeRequest(BaseModel):
    text: str
    username: Optional[str] = "Unknown"
