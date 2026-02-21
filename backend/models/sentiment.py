from transformers import pipeline

class SentimentModel:
    def __init__(self):
        self.pipeline = pipeline("sentiment-analysis", model="cardiffnlp/twitter-roberta-base-sentiment", top_k=None)
    
    def analyze(self, text: str):
        results = self.pipeline(text)[0]
        mapping = {"LABEL_0": "Negative", "LABEL_1": "Neutral", "LABEL_2": "Positive"}
        
        scores = {mapping[res['label']]: res['score'] for res in results}
        
        tone = max(scores, key=scores.get)
        
        return {"tone": tone, "scores": scores}

sentiment_model = None

def get_sentiment_model():
    global sentiment_model
    if sentiment_model is None:
        sentiment_model = SentimentModel()
    return sentiment_model
