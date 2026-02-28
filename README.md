# HR Agency Agentic AI App

Full-stack app for HR agencies with a Python backend and React + TypeScript frontend. It includes 10 AI agent modules in one dashboard:

1. Candidate Sourcing Agent
2. Resume Screening & Ranking Agent
3. Interview Scheduling Agent
4. Candidate Engagement Agent
5. Job Description Optimization Agent
6. Client Acquisition & Lead Agent
7. Offer & Negotiation Support Agent
8. Compliance & Background Verification Agent
9. Talent Pipeline Forecasting Agent
10. Internal Performance Optimization Agent

## Tech Stack

- Backend: FastAPI (Python)
- Frontend: React + TypeScript + CSS + HTML (Vite)

## Backend Setup

```bash
cd /Users/ajsalkp/Documents/hr_agency_app/backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## Frontend Setup

```bash
cd /Users/ajsalkp/Documents/hr_agency_app/frontend
npm install
npm run dev
```

Frontend URL: http://127.0.0.1:5173
Backend URL: http://127.0.0.1:8000

## API Highlights

- `GET /api/health`
- `GET /api/kpis`
- `GET /api/integrations`
- `POST /api/agents/sourcing`
- `POST /api/agents/screening`
- `POST /api/agents/interview-scheduling`
- `POST /api/agents/engagement`
- `POST /api/agents/jd-optimization`
- `POST /api/agents/client-leads`
- `POST /api/agents/offer-support`
- `POST /api/agents/compliance`
- `POST /api/agents/forecasting`
- `GET /api/agents/internal-performance`

## Notes

- Current implementation uses in-memory/mock data for quick startup.
- Add real connectors for ATS and job boards in `backend/app/services/integrations.py` and related service modules.
- Keep a human reviewer in final hiring decisions for fairness, explainability, and compliance.
