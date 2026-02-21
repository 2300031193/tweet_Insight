from models.sentiment import get_sentiment_model
from models.toxicity import get_toxicity_model
from models.sarcasm import get_sarcasm_model
from models.summarizer import get_summarizer_model

def analyze_text(text: str, username: str = "Unknown"):
    sentiment = get_sentiment_model().analyze(text)
    toxicity = get_toxicity_model().analyze(text)
    sarcasm = get_sarcasm_model().analyze(text)
    summary = get_summarizer_model().analyze(text)
    
    tone = sentiment["tone"]
    if sarcasm:
        tone = "Sarcastic"
        
    return {
        "tweet_text": text,
        "username": username,
        "tone": tone,
        "classification": toxicity["classification"],
        "confidence": sentiment["scores"],
        "toxicity_score": toxicity["toxicity_score"],
        "sarcasm_detected": sarcasm,
        "summary": summary,
        "risk_level": toxicity["risk_level"]
    }
