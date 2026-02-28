from datetime import datetime, timedelta
from app.models.schemas import Candidate


def candidates() -> list[Candidate]:
    now = datetime.utcnow()
    return [
        Candidate(
            id="c-1001",
            name="Aisha Rahman",
            title="Senior Recruiter",
            location="Dubai",
            skills=["python", "recruitment", "ats", "analytics"],
            years_experience=6,
            certifications=["SHRM-CP"],
            source="LinkedIn",
            last_engaged=now - timedelta(days=2),
        ),
        Candidate(
            id="c-1002",
            name="Omar Khaled",
            title="Talent Acquisition Specialist",
            location="Riyadh",
            skills=["sourcing", "greenhouse", "interviewing", "excel"],
            years_experience=4,
            certifications=["PHR"],
            source="Indeed",
            last_engaged=now - timedelta(days=9),
        ),
        Candidate(
            id="c-1003",
            name="Neha Iyer",
            title="HR Operations Manager",
            location="Abu Dhabi",
            skills=["compliance", "visa", "bamboohr", "reporting", "sql"],
            years_experience=8,
            certifications=["CIPD"],
            source="Internal DB",
            last_engaged=now - timedelta(days=30),
        ),
    ]
