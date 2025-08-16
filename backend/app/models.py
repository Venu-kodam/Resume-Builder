from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional

class PersonalInfo(BaseModel):
    name: Optional[str] = ""
    email: Optional[EmailStr] = None
    phone: Optional[str] = ""
    address: Optional[str] = ""
    linkedin: Optional[str] = ""
    github: Optional[str] = ""
    portfolio: Optional[str] = ""

class WorkItem(BaseModel):
    company: Optional[str] = ""
    role: Optional[str] = ""
    address: Optional[str] = ""
    start: Optional[str] = ""   # ISO date string in your UI
    end: Optional[str] = ""     # ISO date string in your UI
    dateRange: Optional[str] = ""
    responsibilities: List[str] = []

class EducationItem(BaseModel):
    institution: Optional[str] = ""
    degree: Optional[str] = ""
    stream: Optional[str] = ""
    start: Optional[str] = ""
    end: Optional[str] = ""
    dateRange: Optional[str] = ""

class ProjectItem(BaseModel):
    title: Optional[str] = ""
    description: Optional[str] = ""

class VolunteerItem(BaseModel):
    organization: Optional[str] = ""
    role: Optional[str] = ""
    start: Optional[str] = ""
    end: Optional[str] = ""
    dateRange: Optional[str] = ""
    description: Optional[str] = ""

class CertificationItem(BaseModel):
    certification: Optional[str] = ""
    issuer: Optional[str] = ""
    year: Optional[str] = ""

class BreakdownItem(BaseModel):
    title: str
    value: int = Field(ge=0, le=100)

class ReviewItem(BaseModel):
    section: str                   # e.g., "Work Experience"
    score: int = Field(ge=0, le=100)
    explanation: str               # why the score
    suggestions: List[str] = []    # how to improve

# --- Main resume model ---
class ResumeIn(BaseModel):
    targetJobTitle: Optional[str] = ""
    personalInfo: PersonalInfo = PersonalInfo()
    professionalSummary: Optional[str] = ""
    workExperience: List[WorkItem] = []
    education: List[EducationItem] = []
    skills: List[str] = []
    projects: List[ProjectItem] = []
    volunteerExperience: List[VolunteerItem] = []
    certifications: List[CertificationItem] = []
    socialMedia: List[str] = []
    score: Optional[int] = 0
    breakdown: List[BreakdownItem] = []
    aiReview: List[ReviewItem] = []
    primaryColor: Optional[str] = "black"
    font: Optional[str] = "Inter, sans-serif"
    template: Optional[str] = "modern"

class ResumeOut(ResumeIn):
    id: str
