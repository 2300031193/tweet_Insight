from models.hf_api import query_huggingface

class SentimentModel:
    def analyze(self, text: str):
        result = query_huggingface("cardiffnlp/twitter-roberta-base-sentiment", {"inputs": text})
        
        scores = {"Negative": 0.0, "Neutral": 0.0, "Positive": 0.0}
        
        if result and isinstance(result, list) and isinstance(result[0], list):
            mapping = {"LABEL_0": "Negative", "LABEL_1": "Neutral", "LABEL_2": "Positive"}
            for item in result[0]:
                label_mapped = mapping.get(item['label'], item['label'])
                if label_mapped in scores:
                    scores[label_mapped] = item['score']
                    
        tone = max(scores, key=scores.get) if scores else "Neutral"
        
        return {"tone": tone, "scores": scores}

sentiment_model = None

def get_sentiment_model():
    global sentiment_model
    if sentiment_model is None:
        sentiment_model = SentimentModel()
    return sentiment_model
