/* ── Shared types mirroring backend Pydantic models ─────────────────────── */

export interface PatientContext {
  patient_id?: string;
  name?: string;
  dob?: string;
  sex?: string;
}

export type AnimalType =
  | "dog"
  | "cat"
  | "bat"
  | "raccoon"
  | "skunk"
  | "fox"
  | "other_wild"
  | "other_domestic"
  | "unknown";

export type ExposureType =
  | "bite"
  | "scratch"
  | "mucous_membrane"
  | "open_wound"
  | "other"
  | "none";

export interface ExposureDetails {
  animal_type: AnimalType;
  exposure_type: ExposureType;
  body_site?: string;
  animal_available_for_observation?: boolean;
}

export interface AssessmentRequest {
  patient_context?: PatientContext;
  exposure: ExposureDetails;
  prior_rabies_vaccination: boolean;
  immunocompromised: boolean;
}

export type Disposition =
  | "rpep_recommended"
  | "rpep_not_recommended"
  | "observation_recommended"
  | "consult_public_health"
  | "insufficient_data";

export interface AssessmentResult {
  disposition: Disposition;
  rationale: string;
  recommendations: string[];
  chart_note: string;
  assessed_at: string;
  engine_version: string;
}
