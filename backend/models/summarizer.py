from models.hf_api import query_huggingface

class SummarizerModel:
    def analyze(self, text: str):
        if len(text.split()) < 10:
            return text
        try:
            result = query_huggingface(
                "Falconsai/text_summarization", 
                {"inputs": text, "parameters": {"max_length": 50, "min_length": 10, "do_sample": False}}
            )
            if result and isinstance(result, list) and 'summary_text' in result[0]:
                return result[0]['summary_text']
        except:
            pass
        return text

summarizer_model = None

def get_summarizer_model():
    global summarizer_model
    if summarizer_model is None:
        summarizer_model = SummarizerModel()
    return summarizer_model
