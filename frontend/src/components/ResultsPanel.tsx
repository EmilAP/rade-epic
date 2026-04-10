import type { AssessmentResult } from "../types";

const DISPOSITION_LABELS: Record<string, { label: string; color: string }> = {
  rpep_recommended: { label: "RPEP Recommended", color: "#dc2626" },
  rpep_not_recommended: { label: "RPEP Not Recommended", color: "#16a34a" },
  observation_recommended: { label: "Observation Recommended", color: "#ca8a04" },
  consult_public_health: { label: "Consult Public Health", color: "#ea580c" },
  insufficient_data: { label: "Insufficient Data", color: "#6b7280" },
};

interface Props {
  result: AssessmentResult;
}

export default function ResultsPanel({ result }: Props) {
  const disp = DISPOSITION_LABELS[result.disposition] ?? {
    label: result.disposition,
    color: "#6b7280",
  };

  return (
    <div className="card">
      <h2 style={{ marginBottom: "0.75rem" }}>Assessment Result</h2>

      <div
        style={{
          display: "inline-block",
          padding: "0.25rem 0.75rem",
          borderRadius: "var(--radius)",
          background: disp.color,
          color: "#fff",
          fontWeight: 600,
          marginBottom: "0.75rem",
        }}
      >
        {disp.label}
      </div>

      <p style={{ marginBottom: "0.75rem" }}>
        <strong>Rationale:</strong> {result.rationale}
      </p>

      {result.recommendations.length > 0 && (
        <>
          <strong>Recommendations:</strong>
          <ul style={{ paddingLeft: "1.25rem", marginTop: "0.25rem" }}>
            {result.recommendations.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </>
      )}

      <p
        style={{
          marginTop: "0.75rem",
          fontSize: "0.75rem",
          color: "var(--color-muted)",
        }}
      >
        Engine: {result.engine_version} · Assessed:{" "}
        {new Date(result.assessed_at).toLocaleString()}
      </p>
    </div>
  );
}
