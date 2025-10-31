# main_chatbot_app.py
from fastapi import FastAPI
from pydantic import BaseModel
from transformers import pipeline
from openai import OpenAI
import torch
import os


app = FastAPI(title="Dynamic AI Chatbot (OpenAI-Powered)")
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

device = 0 if torch.cuda.is_available() else -1  


sentiment_analyzer = pipeline(
    "sentiment-analysis",
    model="distilbert-base-uncased-finetuned-sst-2-english",
    device=device
)


ner_model = pipeline(
    "ner",
    model="dbmdz/bert-large-cased-finetuned-conll03-english",
    aggregation_strategy="simple",
    device=device
)

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


user_context = {}


class ChatInput(BaseModel):
    user_id: str
    message: str

def detect_intent(text: str) -> str:
    text_lower = text.lower()
    if "weather" in text_lower:
        return "weather_query"
    elif "time" in text_lower:
        return "time_query"
    elif "bye" in text_lower or "exit" in text_lower:
        return "goodbye"
    elif "hello" in text_lower or "hi" in text_lower:
        return "greeting"
    else:
        return "general_conversation"

def analyze_sentiment(text: str):
    result = sentiment_analyzer(text)[0]
    return result["label"], result["score"]

def extract_entities(text: str):
    entities = ner_model(text)
    return [e["word"] for e in entities]


def generate_ai_response(prompt: str, context: list):
    # Prepare conversation history (last 3 exchanges)
    history = " ".join(context[-3:])
    full_prompt = f"{history}\nUser: {prompt}\nAI:"

    completion = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": "You are a smart, empathetic, and context-aware AI chatbot."},
            {"role": "user", "content": full_prompt}
        ],
        temperature=0.7,
        max_tokens=250,
        top_p=0.9
    )

    return completion.choices[0].message.content.strip()


@app.get("/")
def read_root():
    return {"message": "Dynamic AI Chatbot API (OpenAI GPT) is running!"}


@app.post("/chat")
async def chat(input_data: ChatInput):
    user_id = input_data.user_id
    message = input_data.message

    # Step 1: Intent detection
    intent = detect_intent(message)

    # Step 2: Sentiment & Entities
    sentiment_label, sentiment_score = analyze_sentiment(message)
    entities = extract_entities(message)

    # Step 3: Context memory
    if user_id not in user_context:
        user_context[user_id] = []
    context = user_context[user_id]

    # Step 4: AI response
    ai_response = generate_ai_response(message, context)

    # Step 5: Sentiment-aware tone adjustment
    if sentiment_label == "NEGATIVE":
        ai_response = "I can sense you’re upset. " + ai_response
    elif sentiment_label == "POSITIVE":
        ai_response = "That’s great! " + ai_response

    # Step 6: Update memory (keep last 6 exchanges)
    context.append(f"User: {message}")
    context.append(f"AI: {ai_response}")
    user_context[user_id] = context[-6:]

    # Step 7: Return structured JSON response
    return {
        "user_id": user_id,
        "intent": intent,
        "sentiment": sentiment_label,
        "sentiment_score": round(sentiment_score, 2),
        "entities": entities,
        "response": ai_response
    }

import os
os.environ["TF_CPP_MIN_LOG_LEVEL"] = "3"