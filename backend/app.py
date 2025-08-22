
import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

app = Flask(__name__)
CORS(app)

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY", "YOUR_API_KEY"))
MODEL = os.getenv("OPENAI_MODEL", "gpt-4o-mini")

def make_chat(system, code):
    resp = client.chat.completions.create(
        model=MODEL,
        temperature=0.2,
        messages=[
            {"role": "system", "content": system},
            {"role": "user", "content": code[:100000]}
        ]
    )
    return resp.choices[0].message.content

@app.get("/")
def home():
    return {"ok": True, "message": "AI Code Reviewer & Debugging Assistant running."}

@app.post("/review")
def review():
    data = request.get_json(force=True) or {}
    code = data.get("code", "")
    if not code.strip(): return jsonify({"error": "No code provided"}), 400
    system = "You are an expert reviewer. Give summary, bugs, smells, security, performance, fixes."
    return jsonify({"review": make_chat(system, code)})

@app.post("/debug")
def debug():
    data = request.get_json(force=True) or {}
    code = data.get("code", "")
    if not code.strip(): return jsonify({"error": "No code provided"}), 400
    system = "You are a debugger. Find errors, explain, and provide corrected snippet."
    return jsonify({"debug": make_chat(system, code)})

@app.post("/both")
def both():
    data = request.get_json(force=True) or {}
    code = data.get("code", "")
    if not code.strip(): return jsonify({"error": "No code provided"}), 400
    r_sys = "Expert reviewer. Bullet issues + fixes."
    d_sys = "Debugger. Concrete errors + minimal fix."
    return jsonify({"review": make_chat(r_sys, code), "debug": make_chat(d_sys, code)})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
