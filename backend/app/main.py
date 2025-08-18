from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from bson import ObjectId
from typing import List
from app.models import ResumeIn, ResumeOut
from app.db import resumes
from openai import OpenAI
import os
import json
import re

app = FastAPI()

origins = [
    "http://localhost:3000",  # Next.js dev server
    "http://127.0.0.1:3000",
    # add your deployed frontend URL here if needed
    "https://resume-builder-frontend-flame.vercel.app"
]

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# OpenAI client
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# Helper: convert Mongo doc to Pydantic model
def resume_entity(resume) -> ResumeOut:
    return ResumeOut(
        id=str(resume["_id"]),
        **{k: v for k, v in resume.items() if k != "_id"}
    )

# Create Resume
@app.post("/resumes", response_model=ResumeOut)
def create_resume(resume: ResumeIn):
    result = resumes.insert_one(resume.dict())
    created_resume = resumes.find_one({"_id": result.inserted_id})
    return resume_entity(created_resume)

# Get all resumes
@app.get("/resumes", response_model=List[ResumeOut])
def get_resumes():
    return [resume_entity(r) for r in resumes.find()]

# Get resume by ID
@app.get("/resumes/{resume_id}", response_model=ResumeOut)
def get_resume(resume_id: str):
    resume = resumes.find_one({"_id": ObjectId(resume_id)})
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    return resume_entity(resume)

# Update resume
@app.put("/resumes/{resume_id}", response_model=ResumeOut)
def update_resume(resume_id: str, updated_resume: ResumeIn):
    result = resumes.update_one(
        {"_id": ObjectId(resume_id)},
        {"$set": updated_resume.dict(exclude_unset=True)}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Resume not found")
    updated = resumes.find_one({"_id": ObjectId(resume_id)})
    return resume_entity(updated)

# Delete resume
@app.delete("/resumes/{resume_id}")
def delete_resume(resume_id: str):
    result = resumes.delete_one({"_id": ObjectId(resume_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Resume not found")
    return {"message": "Resume deleted successfully"}

# Analyze resume using OpenAI

@app.post("/resumes/{resume_id}/analyze", response_model=ResumeOut)
def analyze_resume(resume_id: str):
    resume = resumes.find_one({"_id": ObjectId(resume_id)})
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")

    # Convert ObjectId to str for JSON serialization
    resume_copy = {k: (str(v) if isinstance(v, ObjectId) else v) for k, v in resume.items()}

    prompt = f"""
    You are an expert resume reviewer.
    Analyze the following resume data and return ONLY valid JSON in this format:
    {{
        "score": <integer 0-100>,
        "breakdown": [
            {{"title": "Work Experience", "value": <0-100>}},
            {{"title": "Skills", "value": <0-100>}},
            {{"title": "Education", "value": <0-100>}},
            {{"title": "Projects", "value": <0-100>}},
            {{"title": "Summary", "value": <0-100>}}
        ],
        "aiReview": [
            {{
                "section": "<section name>",
                "score": <0-100>,
                "explanation": "<why this score>",
                "suggestions": ["<improvement 1>", "<improvement 2>"]
            }}
        ]
    }}
    Resume Data:
    {json.dumps(resume_copy, indent=2)}
    """

    response = client.responses.create(
        model="gpt-4o-mini",
        input=prompt,
        temperature=0.3
    )

    output_text = response.output_text.strip()

    # Remove ```json ... ``` wrappers if they exist
    match = re.search(r"```json\s*(.*?)\s*```", output_text, re.DOTALL)
    if match:
        output_text = match.group(1).strip()

    try:
        ai_data = json.loads(output_text)
    except json.JSONDecodeError:
        raise HTTPException(
            status_code=500,
            detail=f"AI returned invalid JSON after cleanup: {output_text}"
        )

    resumes.update_one(
        {"_id": ObjectId(resume_id)},
        {"$set": {
            "score": ai_data.get("score"),
            "breakdown": ai_data.get("breakdown", []),
            "aiReview": ai_data.get("aiReview", [])
        }}
    )

    updated = resumes.find_one({"_id": ObjectId(resume_id)})
    return resume_entity(updated)

