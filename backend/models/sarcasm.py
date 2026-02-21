from transformers import pipeline

class SarcasmModel:
    def __init__(self):
        self.pipeline = pipeline("text-classification", model="cardiffnlp/twitter-roberta-base-irony")
        
    def analyze(self, text: str):
        try:
            result = self.pipeline(text)
            label = result[0]['label'].lower()
            return "irony" in label or "label_1" in label or "sarcasm" in label
        except:
            return False

sarcasm_model = None

def get_sarcasm_model():
    global sarcasm_model
    if sarcasm_model is None:
        sarcasm_model = SarcasmModel()
    return sarcasm_model
