"""Pydantic models for the rabies exposure assessment request/response."""
from __future__ import annotations

from datetime import datetime
from enum import Enum
from pydantic import BaseModel, Field


# ── FHIR-derived context (lightweight) ───────────────────────────────────────

class PatientContext(BaseModel):
    """Minimal patient context extracted from FHIR."""
    patient_id: str | None = None
    name: str | None = None
    dob: str | None = None
    sex: str | None = None


# ── Exposure details ─────────────────────────────────────────────────────────

class AnimalType(str, Enum):
    DOG = "dog"
    CAT = "cat"
    BAT = "bat"
    RACCOON = "raccoon"
    SKUNK = "skunk"
    FOX = "fox"
    OTHER_WILD = "other_wild"
    OTHER_DOMESTIC = "other_domestic"
    UNKNOWN = "unknown"


class ExposureType(str, Enum):
    BITE = "bite"
    SCRATCH = "scratch"
    MUCOUS_MEMBRANE = "mucous_membrane"
    OPEN_WOUND = "open_wound"
    OTHER = "other"
    NONE = "none"


class ExposureDetails(BaseModel):
    animal_type: AnimalType
    exposure_type: ExposureType
    body_site: str | None = None
    animal_available_for_observation: bool | None = None


# ── Assessment request ───────────────────────────────────────────────────────

class AssessmentRequest(BaseModel):
    patient_context: PatientContext | None = None
    exposure: ExposureDetails
    prior_rabies_vaccination: bool = False
    immunocompromised: bool = False


# ── Assessment result ────────────────────────────────────────────────────────

class Disposition(str, Enum):
    RPEP_RECOMMENDED = "rpep_recommended"
    RPEP_NOT_RECOMMENDED = "rpep_not_recommended"
    OBSERVATION_RECOMMENDED = "observation_recommended"
    CONSULT_PUBLIC_HEALTH = "consult_public_health"
    INSUFFICIENT_DATA = "insufficient_data"


class AssessmentResult(BaseModel):
    disposition: Disposition
    rationale: str
    recommendations: list[str] = Field(default_factory=list)
    chart_note: str
    assessed_at: datetime
    engine_version: str = "mock-0.1"
    # TODO: Add structured order suggestions (e.g., RIG, vaccine schedule)
    # TODO: Map outputs to FHIR resources for EHR write-back
