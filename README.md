
# AI Code Reviewer & Debugging Assistant (Flask)

## Setup
1. Open terminal and go to backend:
   ```
   cd backend
   python -m venv venv
   # Windows:
   venv\Scripts\activate
   # macOS / Linux:
   source venv/bin/activate
   pip install -r requirements.txt
   copy .env.example .env    # or `cp .env.example .env` on mac/linux
   # Edit .env, put your OPENAI_API_KEY
   python app.py
   ```
2. Backend will run on http://127.0.0.1:5000

## Endpoints
- POST /review  -> returns { "review": "..." }
- POST /debug   -> returns { "debug": "..." }
- POST /both    -> returns { "review": "...", "debug": "..." }

## Frontend
Open `frontend/index.html` in your browser. Make sure backend is running.
