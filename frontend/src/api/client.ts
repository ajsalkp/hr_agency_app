import type { Integration, KPI, ScreeningResult } from "../types";

const API_BASE = "http://127.0.0.1:8000/api";

async function http<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json() as Promise<T>;
}

const demoJob = {
  id: "job-001",
  title: "Senior Talent Acquisition Specialist",
  client_name: "Alpha Energy",
  location: "Dubai",
  min_experience: 5,
  required_skills: ["recruitment", "ats", "analytics"],
  preferred_skills: ["python", "greenhouse"],
  salary_min: 14000,
  salary_max: 22000,
  summary: "Lead sourcing and hiring operations for GCC roles.",
};

const demoCandidates = [
  {
    id: "c-ui-1",
    name: "Layla Hassan",
    title: "Recruiter",
    location: "Dubai",
    skills: ["recruitment", "ats", "excel", "analytics"],
    years_experience: 5,
    certifications: ["SHRM-CP"],
    source: "LinkedIn",
  },
  {
    id: "c-ui-2",
    name: "Ravi Menon",
    title: "Talent Partner",
    location: "Riyadh",
    skills: ["sourcing", "greenhouse", "interviewing"],
    years_experience: 4,
    certifications: ["PHR"],
    source: "Indeed",
  },
];

export const api = {
  kpis: () => http<KPI>("/kpis"),
  integrations: () => http<Integration[]>("/integrations"),
  sourcing: () =>
    http<{ pipeline_size: number; estimated_time_saved_percent: number; shortlist: ScreeningResult[] }>(
      "/agents/sourcing",
      {
        method: "POST",
        body: JSON.stringify({ job: demoJob, target_count: 5 }),
      }
    ),
  screening: () =>
    http<ScreeningResult[]>("/agents/screening", {
      method: "POST",
      body: JSON.stringify({ job: demoJob, candidates: demoCandidates }),
    }),
  interviewScheduling: () =>
    http<{ proposed_slots: string[]; status: string }>("/agents/interview-scheduling", {
      method: "POST",
      body: JSON.stringify({
        candidate_id: "c-1001",
        interviewer_emails: ["lead@agency.com", "client@alpha.com"],
        preferred_dates: ["2026-03-01", "2026-03-02", "2026-03-03"],
      }),
    }),
  engagement: () =>
    http<{ delivery: string; sentiment_prediction: string; next_best_action: string }>("/agents/engagement", {
      method: "POST",
      body: JSON.stringify({ candidate_id: "c-1001", message_type: "status_update" }),
    }),
  jdOptimization: () =>
    http<{ suggested_title: string; diversity_language_score: number; optimized_description: string }>(
      "/agents/jd-optimization",
      {
        method: "POST",
        body: JSON.stringify({
          raw_description:
            "We need a young recruiting rockstar to close roles fast and work long hours with high pressure teams.",
          target_market: "GCC",
        }),
      }
    ),
  clientLeads: () =>
    http<{ high_intent_companies: Array<{ name: string; hiring_signal: string }>; outreach_sequence: string[] }>(
      "/agents/client-leads",
      {
        method: "POST",
        body: JSON.stringify({ industry: "Technology", region: "GCC" }),
      }
    ),
  offerSupport: () =>
    http<{ acceptance_likelihood: number; negotiation_risk: string; draft_offer: { estimated_total: number } }>(
      "/agents/offer-support",
      {
        method: "POST",
        body: JSON.stringify({ candidate_id: "c-1001", base_salary: 18000, bonus_percentage: 10 }),
      }
    ),
  compliance: () =>
    http<{ risk_level: string; missing_documents: string[]; dashboard_status: string }>("/agents/compliance", {
      method: "POST",
      body: JSON.stringify({ candidate_id: "c-1003", country: "UAE" }),
    }),
  forecasting: () =>
    http<{ monthly_fill_capacity: number; shortage_risk: string; recommended_focus: string }>(
      "/agents/forecasting",
      {
        method: "POST",
        body: JSON.stringify({ team_size: 12, open_roles: 40, avg_time_to_fill_days: 29 }),
      }
    ),
  internalPerformance: () =>
    http<{ bottleneck: string; improvement_suggestion: string; recruiter_metrics: Array<Record<string, string | number>> }>(
      "/agents/internal-performance"
    ),
};
