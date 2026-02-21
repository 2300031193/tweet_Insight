from models.hf_api import query_huggingface

class ToxicityModel:
    def analyze(self, text: str):
        result = query_huggingface("unitary/toxic-bert", {"inputs": text})
        
        toxic_score = 0.0
        scores = {}
        
        if result and isinstance(result, list) and isinstance(result[0], list):
            for r in result[0]:
                scores[r['label']] = r['score']
                if r['label'] == 'toxic':
                    toxic_score = r['score']
        
        risk_level = "Low"
        if toxic_score > 0.8:
            risk_level = "High"
        elif toxic_score > 0.4:
            risk_level = "Medium"
            
        classification = "Informational"
        if toxic_score > 0.8:
            classification = "Abusive"
            
        return {"toxicity_score": toxic_score, "risk_level": risk_level, "classification": classification, "scores": scores}

toxicity_model = None

def get_toxicity_model():
    global toxicity_model
    if toxicity_model is None:
        toxicity_model = ToxicityModel()
    return toxicity_model
