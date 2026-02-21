from transformers import pipeline

class ToxicityModel:
    def __init__(self):
        self.pipeline = pipeline("text-classification", model="unitary/toxic-bert", top_k=None)
    
    def analyze(self, text: str):
        results = self.pipeline(text)[0]
        toxic_score = next((item['score'] for item in results if item['label'] == 'toxic'), 0)
        
        risk_level = "Low"
        if toxic_score > 0.8:
            risk_level = "High"
        elif toxic_score > 0.4:
            risk_level = "Medium"
            
        classification = "Informational"
        if toxic_score > 0.8:
            classification = "Abusive"
            
        return {"toxicity_score": toxic_score, "risk_level": risk_level, "classification": classification, "scores": {r['label']: r['score'] for r in results}}

toxicity_model = None

def get_toxicity_model():
    global toxicity_model
    if toxicity_model is None:
        toxicity_model = ToxicityModel()
    return toxicity_model
