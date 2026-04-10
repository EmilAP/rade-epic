import { useEffect, useState } from "react";
import PatientHeader from "./components/PatientHeader";
import ExposureForm from "./components/ExposureForm";
import ResultsPanel from "./components/ResultsPanel";
import ChartNotePanel from "./components/ChartNotePanel";
import {
  initSmartClient,
  getSmartMode,
  getSmartError,
  type SmartMode,
} from "./services/smartAuth";
import { submitAssessment } from "./services/assessmentService";
import type { AssessmentRequest, AssessmentResult } from "./types";
import "./App.css";

function App() {
  const [mode, setMode] = useState<SmartMode>("standalone");
  const [authenticated, setAuthenticated] = useState(false);
  const [smartError, setSmartError] = useState<string | null>(null);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    initSmartClient()
      .then((client) => {
        setMode(getSmartMode());
        setSmartError(getSmartError());
        if (client) {
          setAuthenticated(true);
        }
      })
      .catch((err) => {
        setMode("error");
        setSmartError(err instanceof Error ? err.message : String(err));
      });
  }, []);

  const handleSubmit = async (request: AssessmentRequest) => {
    setLoading(true);
    setError(null);
    try {
      const res = await submitAssessment(request);
      setResult(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Assessment failed");
    } finally {
      setLoading(false);
    }
  };

  // ── While redirecting or initializing ─────────────────────────────────
  if (!authenticated && mode !== "error") {
    return (
      <div className="app-container">
        <header className="app-header">
          <h1>RaDE – Rabies Exposure Assessment</h1>
          <p className="subtitle">Risk Assessment &amp; Decision Engine</p>
        </header>
        <div className="card">
          <p>Initializing SMART auth…</p>
          <p style={{ fontSize: "0.8rem", color: "var(--color-muted)", marginTop: "0.5rem" }}>
            Redirecting to Epic for authentication.
          </p>
        </div>
        <DebugPanel mode={mode} authenticated={false} error={smartError} />
      </div>
    );
  }

  // ── Error state ───────────────────────────────────────────────────────
  if (mode === "error") {
    return (
      <div className="app-container">
        <header className="app-header">
          <h1>RaDE – Rabies Exposure Assessment</h1>
          <p className="subtitle">Risk Assessment &amp; Decision Engine</p>
        </header>
        <div className="error-banner">
          SMART authentication failed: {smartError ?? "Unknown error"}
        </div>
        <DebugPanel mode={mode} authenticated={false} error={smartError} />
      </div>
    );
  }

  // ── Authenticated ─────────────────────────────────────────────────────
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>RaDE – Rabies Exposure Assessment</h1>
        <p className="subtitle">Risk Assessment &amp; Decision Engine</p>
      </header>

      <div className="card" style={{ background: "#f0fdf4", borderColor: "#86efac" }}>
        <strong style={{ color: "#166534" }}>Epic authentication successful</strong>
      </div>

      <PatientHeader patient={null} />

      <main className="app-main">
        <section className="form-section">
          <ExposureForm onSubmit={handleSubmit} loading={loading} />
          {error && <div className="error-banner">{error}</div>}
        </section>

        {result && (
          <section className="results-section">
            <ResultsPanel result={result} />
            <ChartNotePanel note={result.chart_note} />
          </section>
        )}
      </main>

      <DebugPanel mode={mode} authenticated={true} error={smartError} />
    </div>
  );
}

// ── Debug Panel ───────────────────────────────────────────────────────────
function DebugPanel({
  mode,
  authenticated,
  error,
}: {
  mode: SmartMode;
  authenticated: boolean;
  error: string | null;
}) {
  return (
    <details
      style={{
        marginTop: "2rem",
        padding: "0.75rem 1rem",
        background: "#f9fafb",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius)",
        fontSize: "0.8rem",
      }}
    >
      <summary style={{ cursor: "pointer", fontWeight: 600 }}>
        SMART Debug
      </summary>
      <table style={{ marginTop: "0.5rem", borderCollapse: "collapse" }}>
        <tbody>
          <tr>
            <td style={{ paddingRight: "1rem", color: "var(--color-muted)" }}>Mode</td>
            <td><code>{mode}</code></td>
          </tr>
          <tr>
            <td style={{ paddingRight: "1rem", color: "var(--color-muted)" }}>Client</td>
            <td><code>{authenticated ? "present" : "null"}</code></td>
          </tr>
          <tr>
            <td style={{ paddingRight: "1rem", color: "var(--color-muted)" }}>Redirect URI</td>
            <td><code>{import.meta.env.VITE_EPIC_REDIRECT_URI}</code></td>
          </tr>
          <tr>
            <td style={{ paddingRight: "1rem", color: "var(--color-muted)" }}>Error</td>
            <td><code>{error ?? "none"}</code></td>
          </tr>
        </tbody>
      </table>
    </details>
  );
}

export default App;
