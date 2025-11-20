from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import random

app = Flask(__name__)
CORS(app)

# Load JSON model
with open("chatbot_config.json", "r", encoding="utf-8") as f:
    CONFIG = json.load(f)

KB = CONFIG["knowledge_base"]
CRISIS_WORDS = [w.lower() for w in CONFIG["crisis_keywords"]]
EMERGENCY = CONFIG["emergency_resources"]
TONE_TEMPLATES = CONFIG["tone_templates"]

# Synonyms for smart matching
TOPIC_SYNONYMS = {
    "anxiety": ["anxious", "scared", "panic", "worried", "fear", "nervous", "uneasy"],
    "stress": ["stressed", "pressure", "overwhelmed", "tense", "burnout"],
    "depression": ["sad", "down", "hopeless", "empty", "low", "crying"],
    "sleep": ["tired", "insomnia", "exhausted", "fatigue", "restless"],
}


def detect_topic(user_text):
    text = user_text.lower()

    # Crisis detection
    for word in CRISIS_WORDS:
        if word in text:
            return "crisis"

    # Synonym-based topic detection
    for topic, synonyms in TOPIC_SYNONYMS.items():
        if topic in text:
            return topic
        for s in synonyms:
            if s in text:
                return topic

    return "general"


def generate_reply(user_message):
    topic = detect_topic(user_message)

    # Crisis handling
    if topic == "crisis":
        return (
            EMERGENCY["crisis_message"]
            + " "
            + " | ".join(EMERGENCY["helplines"])
        )

    # Pick random tone
    tone_list = (
        TONE_TEMPLATES["supportive"]
        + TONE_TEMPLATES["calming"]
        + TONE_TEMPLATES["encouraging"]
    )
    tone = random.choice(tone_list)

    # Pick random knowledge-base response
    responses = KB.get(topic, KB["general"])
    answer = random.choice(responses)

    return tone + answer  # combine tone + answer


@app.post("/chat")
def chat():
    data = request.json
    msg = data.get("message", "")
    reply = generate_reply(msg)
    return jsonify({"reply": reply})


@app.get("/")
def home():
    return {"status": "running", "model": CONFIG["chatbot_version"]}


if __name__ == "__main__":
    print("SMART chatbot backend running at http://127.0.0.1:5000")
    app.run(host="0.0.0.0", port=5000)
