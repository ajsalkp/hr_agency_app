import { useEffect, useMemo, useState } from "react";
import AgentCard from "./components/AgentCard";
import { api } from "./api/client";
import type { Integration, KPI, ScreeningResult } from "./types";

type LoadingState = Record<string, boolean>;

export default function App() {
  const [kpi, setKpi] = useState<KPI | null>(null);
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [screening, setScreening] = useState<ScreeningResult[]>([]);
  const [sourcing, setSourcing] = useState<{ pipeline_size: number; estimated_time_saved_percent: number } | null>(null);
  const [interview, setInterview] = useState<{ proposed_slots: string[]; status: string } | null>(null);
  const [engagement, setEngagement] = useState<{ sentiment_prediction: string; next_best_action: string } | null>(null);
  const [jd, setJd] = useState<{ suggested_title: string; diversity_language_score: number; optimized_description: string } | null>(null);
  const [leads, setLeads] = useState<{ high_intent_companies: Array<{ name: string; hiring_signal: string }>; outreach_sequence: string[] } | null>(null);
  const [offer, setOffer] = useState<{ acceptance_likelihood: number; negotiation_risk: string; draft_offer: { estimated_total: number } } | null>(null);
  const [compliance, setCompliance] = useState<{ risk_level: string; missing_documents: string[]; dashboard_status: string } | null>(null);
  const [forecast, setForecast] = useState<{ monthly_fill_capacity: number; shortage_risk: string; recommended_focus: string } | null>(null);
  const [performance, setPerformance] = useState<{ bottleneck: string; improvement_suggestion: string; recruiter_metrics: Array<Record<string, string | number>> } | null>(null);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<LoadingState>({});

  useEffect(() => {
    void initialize();
  }, []);

  async function initialize() {
    setError("");
    try {
      const [k, i] = await Promise.all([api.kpis(), api.integrations()]);
      setKpi(k);
      setIntegrations(i);
    } catch {
      setError("Unable to connect to backend. Start backend on port 8000.");
    }
  }

  async function run<T>(key: string, action: () => Promise<T>, setter: (value: T) => void) {
    setError("");
    setLoading((prev) => ({ ...prev, [key]: true }));
    try {
      const result = await action();
      setter(result);
    } catch {
      setError("Agent run failed. Verify backend is running.");
    } finally {
      setLoading((prev) => ({ ...prev, [key]: false }));
    }
  }

  const fairnessNote = useMemo(
    () =>
      "Final hiring decisions must remain human-reviewed. Avoid protected attributes in scoring and provide reasons for each recommendation.",
    []
  );

  return (
    <div className="page">
      <header className="hero">
        <h1>AI Recruiting Operations Agent</h1>
        <p>
          Single platform for sourcing, screening, scheduling, engagement, compliance, forecasting, and recruiter performance optimization.
        </p>
      </header>

      {error && <div className="error">{error}</div>}

      <section className="kpi-grid">
        <div className="kpi">
          <span>Time to Fill</span>
          <strong>{kpi ? `${kpi.time_to_fill_days} days` : "--"}</strong>
        </div>
        <div className="kpi">
          <span>Candidate NPS</span>
          <strong>{kpi ? kpi.candidate_nps.toFixed(1) : "--"}</strong>
        </div>
        <div className="kpi">
          <span>Offer Acceptance</span>
          <strong>{kpi ? `${Math.round(kpi.offer_acceptance_rate * 100)}%` : "--"}</strong>
        </div>
        <div className="kpi">
          <span>Compliance Flags</span>
          <strong>{kpi ? kpi.compliance_risk_flags : "--"}</strong>
        </div>
      </section>

      <section className="integration-strip">
        <h2>ATS Integrations</h2>
        <div className="integration-list">
          {integrations.map((integration) => (
            <div className="integration" key={integration.name}>
              <strong>{integration.name}</strong>
              <small>{integration.status}</small>
            </div>
          ))}
        </div>
      </section>

      <main className="card-grid">
        <AgentCard
          title="Candidate Sourcing Agent"
          description="Build shortlist automatically from multi-source talent data."
          onRun={() => run("sourcing", api.sourcing, (data) => setSourcing(data))}
          loading={Boolean(loading.sourcing)}
        >
          <p>Pipeline: {sourcing ? sourcing.pipeline_size : "--"}</p>
          <p>Estimated sourcing time saved: {sourcing ? `${sourcing.estimated_time_saved_percent}%` : "--"}</p>
        </AgentCard>

        <AgentCard
          title="Resume Screening & Ranking Agent"
          description="Parse and score candidates against role requirements."
          onRun={() => run("screening", api.screening, (data) => setScreening(data))}
          loading={Boolean(loading.screening)}
        >
          {screening.length === 0 ? (
            <p>No screening results yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Candidate</th>
                  <th>Score</th>
                  <th>Gaps</th>
                </tr>
              </thead>
              <tbody>
                {screening.map((row) => (
                  <tr key={row.candidate.id}>
                    <td>{row.candidate.name}</td>
                    <td>{row.fit_score}</td>
                    <td>{row.missing_skills.join(", ") || "None"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </AgentCard>

        <AgentCard
          title="Interview Scheduling Agent"
          description="Coordinate calendars and send interview slots automatically."
          onRun={() => run("interview", api.interviewScheduling, (data) => setInterview(data))}
          loading={Boolean(loading.interview)}
        >
          <p>Status: {interview?.status ?? "--"}</p>
          <p>Slots: {interview ? interview.proposed_slots.join(" | ") : "--"}</p>
        </AgentCard>

        <AgentCard
          title="Candidate Engagement Agent"
          description="Handle updates, FAQs, nurturing, and sentiment tracking."
          onRun={() => run("engagement", api.engagement, (data) => setEngagement(data))}
          loading={Boolean(loading.engagement)}
        >
          <p>Sentiment: {engagement?.sentiment_prediction ?? "--"}</p>
          <p>Next action: {engagement?.next_best_action ?? "--"}</p>
        </AgentCard>

        <AgentCard
          title="Job Description Optimization Agent"
          description="Improve title, language quality, and market competitiveness."
          onRun={() => run("jd", api.jdOptimization, (data) => setJd(data))}
          loading={Boolean(loading.jd)}
        >
          <p>Suggested title: {jd?.suggested_title ?? "--"}</p>
          <p>Diversity score: {jd ? jd.diversity_language_score.toFixed(2) : "--"}</p>
        </AgentCard>

        <AgentCard
          title="Client Acquisition & Lead Agent"
          description="Find high-growth hiring companies and suggest outreach sequence."
          onRun={() => run("leads", api.clientLeads, (data) => setLeads(data))}
          loading={Boolean(loading.leads)}
        >
          <p>Targets: {leads ? leads.high_intent_companies.map((c) => c.name).join(", ") : "--"}</p>
          <p>Sequence length: {leads ? leads.outreach_sequence.length : "--"}</p>
        </AgentCard>

        <AgentCard
          title="Offer & Negotiation Support Agent"
          description="Generate offers with acceptance and risk indicators."
          onRun={() => run("offer", api.offerSupport, (data) => setOffer(data))}
          loading={Boolean(loading.offer)}
        >
          <p>Acceptance likelihood: {offer ? `${Math.round(offer.acceptance_likelihood * 100)}%` : "--"}</p>
          <p>Risk: {offer?.negotiation_risk ?? "--"}</p>
        </AgentCard>

        <AgentCard
          title="Compliance & Background Verification Agent"
          description="Track required docs, visa workflows, and compliance gaps."
          onRun={() => run("compliance", api.compliance, (data) => setCompliance(data))}
          loading={Boolean(loading.compliance)}
        >
          <p>Risk level: {compliance?.risk_level ?? "--"}</p>
          <p>Missing docs: {compliance ? compliance.missing_documents.join(", ") : "--"}</p>
        </AgentCard>

        <AgentCard
          title="Talent Pipeline Forecasting Agent"
          description="Predict hiring capacity and shortage risks."
          onRun={() => run("forecast", api.forecasting, (data) => setForecast(data))}
          loading={Boolean(loading.forecast)}
        >
          <p>Monthly fill capacity: {forecast?.monthly_fill_capacity ?? "--"}</p>
          <p>Shortage risk: {forecast?.shortage_risk ?? "--"}</p>
        </AgentCard>

        <AgentCard
          title="Internal Performance Optimization Agent"
          description="Monitor recruiter KPI health and improve throughput."
          onRun={() => run("performance", api.internalPerformance, (data) => setPerformance(data))}
          loading={Boolean(loading.performance)}
        >
          <p>Bottleneck: {performance?.bottleneck ?? "--"}</p>
          <p>Recommendation: {performance?.improvement_suggestion ?? "--"}</p>
        </AgentCard>
      </main>

      <footer className="footer-note">
        <strong>Bias, Fairness, and Privacy Guardrails:</strong>
        <span>{fairnessNote}</span>
      </footer>
    </div>
  );
}
