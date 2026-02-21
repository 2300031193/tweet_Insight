import urllib.request
import json
import os
from dotenv import load_dotenv
import time

load_dotenv()

HF_API_KEY = os.getenv("HUGGINGFACE_API_KEY")

def query_huggingface(model_id, payload):
    API_URL = f"https://api-inference.huggingface.co/models/{model_id}"
    
    headers = {"Content-Type": "application/json"}
    if HF_API_KEY:
        headers["Authorization"] = f"Bearer {HF_API_KEY}"
        
    data = json.dumps(payload).encode('utf-8')
    req = urllib.request.Request(API_URL, data=data, headers=headers)
    
    # Simple retry logic for model loading (HF free tier models might take time to load)
    for _ in range(3):
        try:
            with urllib.request.urlopen(req) as response:
                result = json.loads(response.read().decode())
                # If the model is currently loading on Hugging Face
                if isinstance(result, dict) and "estimated_time" in result:
                    time.sleep(min(result.get("estimated_time", 5), 10))
                    continue
                return result
        except urllib.error.HTTPError as e:
            error_data = e.read().decode()
            try:
                error_json = json.loads(error_data)
                if "estimated_time" in error_json:
                     time.sleep(min(error_json.get("estimated_time", 5), 10))
                     continue
            except:
                pass
            print(f"HF API Error: {error_data}")
            return None
        except Exception as e:
            print(f"HF API Error: {e}")
            return None
    return None
