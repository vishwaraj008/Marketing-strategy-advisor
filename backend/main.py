"""
AI Marketing Strategist — FastAPI Backend
Handles strategy generation requests and communicates with Google Gemini API.
"""
import json
import os
import re

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from google import genai

from models import StrategyRequest, StrategyResponse
from prompt import build_strategy_prompt

# Load environment variables
load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    raise RuntimeError("GEMINI_API_KEY is not set. Create a .env file with your key.")

# Initialize Gemini client
client = genai.Client(api_key=GEMINI_API_KEY)

# FastAPI app
app = FastAPI(
    title="AI Marketing Strategist",
    description="Generates AI-powered marketing strategies for small businesses",
    version="1.0.0",
)

# CORS — allow frontend to call the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def extract_json_from_text(text: str) -> dict:
    """
    Attempt to extract valid JSON from the AI response.
    Handles cases where the model wraps JSON in markdown code blocks.
    """
    # Try direct parse first
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        pass

    # Try extracting from markdown code blocks
    patterns = [
        r"```json\s*([\s\S]*?)\s*```",
        r"```\s*([\s\S]*?)\s*```",
        r"\{[\s\S]*\}",
    ]
    for pattern in patterns:
        match = re.search(pattern, text)
        if match:
            try:
                candidate = match.group(1) if match.lastindex else match.group(0)
                return json.loads(candidate)
            except (json.JSONDecodeError, IndexError):
                continue

    raise ValueError("Could not extract valid JSON from AI response")

import asyncio

# Models to try in order (lightest/most-available first)
GEMINI_MODELS = [
    "gemini-2.5-flash",
    "gemini-1.5-flash",
]


@app.get("/")
async def root():
    return {"message": "AI Marketing Strategist API is running", "status": "ok"}


@app.post("/api/generate-strategy", response_model=StrategyResponse)
async def generate_strategy(request: StrategyRequest):
    """
    Accept business details and return a full AI-generated marketing strategy.
    Tries multiple models with retry on rate-limit errors.
    """
    prompt_text = build_strategy_prompt(request.model_dump())
    last_error = None

    for model_name in GEMINI_MODELS:
        for attempt in range(3):
            try:
                response = client.models.generate_content(
                    model=model_name,
                    contents=prompt_text,
                )

                raw_text = response.text
                strategy_data = extract_json_from_text(raw_text)
                strategy = StrategyResponse(**strategy_data)
                return strategy

            except Exception as e:
                last_error = e
                error_str = str(e)
                # If rate limited, wait and retry
                if "429" in error_str or "RESOURCE_EXHAUSTED" in error_str:
                    wait_time = (attempt + 1) * 5
                    print(f"⚠ Rate limited on {model_name}, waiting {wait_time}s (attempt {attempt+1}/3)")
                    await asyncio.sleep(wait_time)
                    continue
                # For other errors, try next model immediately
                print(f"✗ {model_name} failed: {error_str[:100]}")
                break

    raise HTTPException(
        status_code=500,
        detail=f"All models failed. Last error: {str(last_error)}"
    )
