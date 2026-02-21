from transformers import pipeline

class SummarizerModel:
    def __init__(self):
        self.pipeline = pipeline("summarization", model="Falconsai/text_summarization")
        
    def analyze(self, text: str):
        if len(text.split()) < 10:
            return text
        try:
            result = self.pipeline(text, max_length=50, min_length=10, do_sample=False)
            return result[0]['summary_text']
        except:
             return text

summarizer_model = None

def get_summarizer_model():
    global summarizer_model
    if summarizer_model is None:
        summarizer_model = SummarizerModel()
    return summarizer_model
