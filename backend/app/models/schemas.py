from datetime import date, datetime
from pydantic import BaseModel, Field


class Candidate(BaseModel):
    id: str
    name: str
    title: str
    location: str
    skills: list[str]
    years_experience: int
    certifications: list[str] = []
    source: str
    last_engaged: datetime | None = None


class JobDescription(BaseModel):
    id: str
    title: str
    client_name: str
    location: str
    min_experience: int
    required_skills: list[str]
    preferred_skills: list[str] = []
    salary_min: int | None = None
    salary_max: int | None = None
    summary: str


class SourcingRequest(BaseModel):
    job: JobDescription
    target_count: int = Field(default=10, ge=1, le=50)


class ResumeScreeningRequest(BaseModel):
    job: JobDescription
    candidates: list[Candidate]


class ScreeningResult(BaseModel):
    candidate: Candidate
    fit_score: float
    matched_skills: list[str]
    missing_skills: list[str]
    recruiter_summary: str


class InterviewRequest(BaseModel):
    candidate_id: str
    interviewer_emails: list[str]
    preferred_dates: list[date]


class EngagementRequest(BaseModel):
    candidate_id: str
    message_type: str


class JDOptimizationRequest(BaseModel):
    raw_description: str
    target_market: str = "GCC"


class LeadRequest(BaseModel):
    industry: str
    region: str


class OfferRequest(BaseModel):
    candidate_id: str
    base_salary: int
    bonus_percentage: float = Field(default=0.0, ge=0, le=100)


class ComplianceRequest(BaseModel):
    candidate_id: str
    country: str


class ForecastRequest(BaseModel):
    team_size: int
    open_roles: int
    avg_time_to_fill_days: int


class KPISnapshot(BaseModel):
    time_to_fill_days: float
    candidate_nps: float
    interviews_scheduled_weekly: int
    offer_acceptance_rate: float
    compliance_risk_flags: int
