import { useState } from "react";
import type { AssessmentRequest, AnimalType, ExposureType } from "../types";

const ANIMAL_OPTIONS: { value: AnimalType; label: string }[] = [
  { value: "dog", label: "Dog" },
  { value: "cat", label: "Cat" },
  { value: "bat", label: "Bat" },
  { value: "raccoon", label: "Raccoon" },
  { value: "skunk", label: "Skunk" },
  { value: "fox", label: "Fox" },
  { value: "other_wild", label: "Other wild animal" },
  { value: "other_domestic", label: "Other domestic animal" },
  { value: "unknown", label: "Unknown" },
];

const EXPOSURE_OPTIONS: { value: ExposureType; label: string }[] = [
  { value: "bite", label: "Bite" },
  { value: "scratch", label: "Scratch" },
  { value: "mucous_membrane", label: "Mucous membrane contact" },
  { value: "open_wound", label: "Open wound contact" },
  { value: "other", label: "Other" },
  { value: "none", label: "No direct exposure" },
];

interface Props {
  onSubmit: (req: AssessmentRequest) => void;
  loading: boolean;
}

export default function ExposureForm({ onSubmit, loading }: Props) {
  const [animalType, setAnimalType] = useState<AnimalType>("dog");
  const [exposureType, setExposureType] = useState<ExposureType>("bite");
  const [bodySite, setBodySite] = useState("");
  const [animalObservable, setAnimalObservable] = useState<string>("");
  const [priorVax, setPriorVax] = useState(false);
  const [immunocomp, setImmunocomp] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      exposure: {
        animal_type: animalType,
        exposure_type: exposureType,
        body_site: bodySite || undefined,
        animal_available_for_observation:
          animalObservable === "" ? undefined : animalObservable === "yes",
      },
      prior_rabies_vaccination: priorVax,
      immunocompromised: immunocomp,
    });
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2 style={{ marginBottom: "1rem" }}>Exposure Details</h2>

      <label>
        Animal type
        <select
          value={animalType}
          onChange={(e) => setAnimalType(e.target.value as AnimalType)}
        >
          {ANIMAL_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </label>

      <label>
        Exposure type
        <select
          value={exposureType}
          onChange={(e) => setExposureType(e.target.value as ExposureType)}
        >
          {EXPOSURE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </label>

      <label>
        Body site
        <input
          type="text"
          placeholder="e.g. right hand"
          value={bodySite}
          onChange={(e) => setBodySite(e.target.value)}
        />
      </label>

      <label>
        Animal available for observation?
        <select
          value={animalObservable}
          onChange={(e) => setAnimalObservable(e.target.value)}
        >
          <option value="">Unknown</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </label>

      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={priorVax}
          onChange={(e) => setPriorVax(e.target.checked)}
        />
        Prior rabies vaccination
      </label>

      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={immunocomp}
          onChange={(e) => setImmunocomp(e.target.checked)}
        />
        Immunocompromised
      </label>

      <button type="submit" className="btn-primary" disabled={loading}>
        {loading ? "Assessing…" : "Run Assessment"}
      </button>

      <style>{`
        form label {
          display: block;
          margin-bottom: 0.75rem;
          font-size: 0.875rem;
          font-weight: 500;
        }
        form select,
        form input[type="text"],
        form textarea {
          display: block;
          width: 100%;
          margin-top: 0.25rem;
          padding: 0.5rem;
          border: 1px solid var(--color-border);
          border-radius: var(--radius);
          font: inherit;
        }
        .checkbox-label {
          display: flex !important;
          align-items: center;
          gap: 0.5rem;
        }
        .checkbox-label input {
          width: auto;
        }
        .btn-primary {
          margin-top: 0.5rem;
          padding: 0.625rem 1.25rem;
          background: var(--color-primary);
          color: #fff;
          border: none;
          border-radius: var(--radius);
          font-weight: 600;
        }
        .btn-primary:disabled {
          opacity: 0.6;
        }
      `}</style>
    </form>
  );
}
