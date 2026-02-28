export type KPI = {
  time_to_fill_days: number;
  candidate_nps: number;
  interviews_scheduled_weekly: number;
  offer_acceptance_rate: number;
  compliance_risk_flags: number;
};

export type Integration = {
  name: string;
  status: string;
  last_sync: string;
};

export type ScreeningResult = {
  fit_score: number;
  matched_skills: string[];
  missing_skills: string[];
  recruiter_summary: string;
  candidate: {
    id: string;
    name: string;
    title: string;
    location: string;
    years_experience: number;
    source: string;
    skills: string[];
  };
};
