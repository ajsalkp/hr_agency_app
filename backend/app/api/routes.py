from fastapi import APIRouter
from app.models.schemas import (
    ComplianceRequest,
    EngagementRequest,
    ForecastRequest,
    InterviewRequest,
    JDOptimizationRequest,
    LeadRequest,
    OfferRequest,
    ResumeScreeningRequest,
    SourcingRequest,
)
from app.services.agents import agent_service
from app.services.integrations import integration_health

router = APIRouter(prefix="/api", tags=["agents"])


@router.get("/health")
def health() -> dict:
    return {"status": "ok", "service": "hr-agency-backend"}


@router.get("/kpis")
def kpis():
    return agent_service.kpi_snapshot()


@router.get("/integrations")
def integrations() -> list[dict]:
    return integration_health()


@router.post("/agents/sourcing")
def sourcing(payload: SourcingRequest) -> dict:
    return agent_service.candidate_sourcing(payload)


@router.post("/agents/screening")
def screening(payload: ResumeScreeningRequest):
    return agent_service.resume_screening(payload)


@router.post("/agents/interview-scheduling")
def interview_scheduling(payload: InterviewRequest) -> dict:
    return agent_service.interview_scheduling(payload)


@router.post("/agents/engagement")
def engagement(payload: EngagementRequest) -> dict:
    return agent_service.candidate_engagement(payload)


@router.post("/agents/jd-optimization")
def jd_optimization(payload: JDOptimizationRequest) -> dict:
    return agent_service.optimize_job_description(payload)


@router.post("/agents/client-leads")
def client_leads(payload: LeadRequest) -> dict:
    return agent_service.client_lead_generation(payload)


@router.post("/agents/offer-support")
def offer_support(payload: OfferRequest) -> dict:
    return agent_service.offer_negotiation_support(payload)


@router.post("/agents/compliance")
def compliance(payload: ComplianceRequest) -> dict:
    return agent_service.compliance_verification(payload)


@router.post("/agents/forecasting")
def forecasting(payload: ForecastRequest) -> dict:
    return agent_service.talent_pipeline_forecast(payload)


@router.get("/agents/internal-performance")
def internal_performance() -> dict:
    return agent_service.internal_performance()
