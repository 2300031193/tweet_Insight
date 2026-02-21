from models.hf_api import query_huggingface

class SarcasmModel:
    def analyze(self, text: str):
        try:
            result = query_huggingface("cardiffnlp/twitter-roberta-base-irony", {"inputs": text})
            if result and isinstance(result, list) and isinstance(result[0], list):
                label = result[0][0]['label'].lower()
                return "irony" in label or "label_1" in label or "sarcasm" in label
            if result and isinstance(result, list) and isinstance(result[0], dict) and 'label' in result[0]:
                label = result[0]['label'].lower()
                return "irony" in label or "label_1" in label or "sarcasm" in label
        except:
            pass
        return False

sarcasm_model = None

def get_sarcasm_model():
    global sarcasm_model
    if sarcasm_model is None:
        sarcasm_model = SarcasmModel()
    return sarcasm_model
