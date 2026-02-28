from __future__ import annotations

from datetime import datetime
from statistics import mean
from app.models.schemas import (
    Candidate,
    ComplianceRequest,
    EngagementRequest,
    ForecastRequest,
    InterviewRequest,
    JDOptimizationRequest,
    JobDescription,
    KPISnapshot,
    LeadRequest,
    OfferRequest,
    ResumeScreeningRequest,
    ScreeningResult,
    SourcingRequest,
)
from app.services.sample_data import candidates as sample_candidates


class AgentService:
    def __init__(self) -> None:
        self._candidates = sample_candidates()

    def candidate_sourcing(self, request: SourcingRequest) -> dict:
        screened = self._rank_candidates(request.job, self._candidates)
        shortlist = screened[: request.target_count]
        return {
            "pipeline_size": len(screened),
            "shortlist": shortlist,
            "estimated_time_saved_percent": 62,
            "human_review_required": True,
            "explainability_note": "Scores are based on skill overlap and experience match only.",
        }

    def resume_screening(self, request: ResumeScreeningRequest) -> list[ScreeningResult]:
        return self._rank_candidates(request.job, request.candidates)

    def interview_scheduling(self, request: InterviewRequest) -> dict:
        slots = [f"{d.isoformat()}T10:00:00" for d in request.preferred_dates[:3]]
        return {
            "candidate_id": request.candidate_id,
            "interviewers": request.interviewer_emails,
            "proposed_slots": slots,
            "status": "availability_sent",
            "auto_reschedule_enabled": True,
            "reminders": ["24h", "2h"],
        }

    def candidate_engagement(self, request: EngagementRequest) -> dict:
        sentiment = "positive" if request.message_type in {"status_update", "nurture"} else "neutral"
        return {
            "candidate_id": request.candidate_id,
            "message_type": request.message_type,
            "delivery": "sent",
            "sentiment_prediction": sentiment,
            "next_best_action": "Schedule recruiter follow-up within 48 hours.",
        }

    def optimize_job_description(self, request: JDOptimizationRequest) -> dict:
        optimized = request.raw_description.replace("rockstar", "experienced").replace("young", "motivated")
        return {
            "optimized_description": optimized,
            "suggested_title": "Senior Talent Acquisition Specialist",
            "recommended_salary_range": {"min": 14000, "max": 22000, "currency": "AED/month"},
            "diversity_language_score": 0.89,
            "market": request.target_market,
        }

    def client_lead_generation(self, request: LeadRequest) -> dict:
        return {
            "industry": request.industry,
            "region": request.region,
            "high_intent_companies": [
                {"name": "Atlas Infrastructure", "hiring_signal": "12 open roles in 30 days"},
                {"name": "Nexa Digital", "hiring_signal": "Headcount growth 28% YoY"},
            ],
            "outreach_sequence": [
                "Personalized intro email",
                "Case study follow-up after 3 days",
                "Meeting link + recruiter capacity deck",
            ],
        }

    def offer_negotiation_support(self, request: OfferRequest) -> dict:
        total_comp = request.base_salary * (1 + request.bonus_percentage / 100)
        risk = "medium" if request.bonus_percentage < 8 else "low"
        return {
            "candidate_id": request.candidate_id,
            "draft_offer": {
                "base_salary": request.base_salary,
                "bonus_percentage": request.bonus_percentage,
                "estimated_total": round(total_comp, 2),
            },
            "acceptance_likelihood": 0.74,
            "negotiation_risk": risk,
            "recommendation": "Keep response SLA under 24 hours to reduce drop-off.",
        }

    def compliance_verification(self, request: ComplianceRequest) -> dict:
        required_docs = ["Passport copy", "Visa form", "Education certificate", "Police clearance"]
        missing_docs = ["Police clearance"]
        return {
            "candidate_id": request.candidate_id,
            "country": request.country,
            "required_documents": required_docs,
            "missing_documents": missing_docs,
            "risk_level": "high" if missing_docs else "low",
            "dashboard_status": "action_required" if missing_docs else "compliant",
        }

    def talent_pipeline_forecast(self, request: ForecastRequest) -> dict:
        monthly_capacity = max(request.team_size * 30 // request.avg_time_to_fill_days, 1)
        shortage_risk = "high" if request.open_roles > monthly_capacity else "moderate"
        return {
            "team_size": request.team_size,
            "open_roles": request.open_roles,
            "avg_time_to_fill_days": request.avg_time_to_fill_days,
            "monthly_fill_capacity": monthly_capacity,
            "shortage_risk": shortage_risk,
            "recommended_focus": "Increase sourcing for niche technical roles by 20%.",
        }

    def internal_performance(self) -> dict:
        recruiter_metrics = [
            {"recruiter": "Aisha", "time_to_fill": 26, "placements": 7, "commission_forecast": 18000},
            {"recruiter": "Omar", "time_to_fill": 32, "placements": 5, "commission_forecast": 12000},
            {"recruiter": "Neha", "time_to_fill": 29, "placements": 6, "commission_forecast": 15000},
        ]
        bottleneck = "Interview feedback delays"
        return {
            "recruiter_metrics": recruiter_metrics,
            "bottleneck": bottleneck,
            "improvement_suggestion": "Auto-nudge interviewers after 12 hours pending feedback.",
        }

    def kpi_snapshot(self) -> KPISnapshot:
        return KPISnapshot(
            time_to_fill_days=29.0,
            candidate_nps=8.1,
            interviews_scheduled_weekly=34,
            offer_acceptance_rate=0.78,
            compliance_risk_flags=3,
        )

    def _rank_candidates(self, job: JobDescription, candidates: list[Candidate]) -> list[ScreeningResult]:
        scored: list[ScreeningResult] = []
        for candidate in candidates:
            matched = sorted(set(candidate.skills).intersection(job.required_skills))
            missing = sorted(set(job.required_skills).difference(candidate.skills))
            skill_score = len(matched) / max(len(job.required_skills), 1)
            exp_score = min(candidate.years_experience / max(job.min_experience, 1), 1)
            fit = round((skill_score * 0.7 + exp_score * 0.3) * 100, 2)

            summary = (
                f"{candidate.name} matches {len(matched)} required skills with "
                f"{candidate.years_experience} years experience."
            )
            if missing:
                summary += f" Gaps: {', '.join(missing)}."

            scored.append(
                ScreeningResult(
                    candidate=candidate,
                    fit_score=fit,
                    matched_skills=matched,
                    missing_skills=missing,
                    recruiter_summary=summary,
                )
            )

        return sorted(scored, key=lambda result: result.fit_score, reverse=True)


agent_service = AgentService()
