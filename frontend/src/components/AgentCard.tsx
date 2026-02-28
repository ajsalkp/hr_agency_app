import type { ReactNode } from "react";

type Props = {
  title: string;
  description: string;
  onRun: () => void;
  loading: boolean;
  children: ReactNode;
};

export default function AgentCard({ title, description, onRun, loading, children }: Props) {
  return (
    <section className="card">
      <div className="card-head">
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <button onClick={onRun} disabled={loading}>
          {loading ? "Running..." : "Run Agent"}
        </button>
      </div>
      <div className="card-body">{children}</div>
    </section>
  );
}
