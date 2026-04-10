"""
Mock RaDE assessment engine.

This module contains a simple rule-based placeholder that returns plausible
assessment results.  Every decision branch is annotated with TODO markers
showing where the real RaDE engine logic will be injected.
"""
from __future__ import annotations

from datetime import datetime, timezone

from app.models.assessment import (
    AnimalType,
    AssessmentRequest,
    AssessmentResult,
    Disposition,
    ExposureType,
)

# Animals typically considered high-risk for rabies in the US
HIGH_RISK_ANIMALS = {AnimalType.BAT, AnimalType.RACCOON, AnimalType.SKUNK, AnimalType.FOX}


def run_mock_assessment(req: AssessmentRequest) -> AssessmentResult:
    """
    Produce a mock RaDE assessment result.

    TODO: Replace this entire function with a call to the real RaDE decision
          engine, either as a local package import or an external API call.
    """
    exposure = req.exposure

    # ── No real exposure ─────────────────────────────────────────────────
    if exposure.exposure_type == ExposureType.NONE:
        return _result(
            disposition=Disposition.RPEP_NOT_RECOMMENDED,
            rationale="No direct exposure (bite, scratch, or mucous-membrane contact) reported.",
            recommendations=["Document exposure inquiry in chart.", "No RPEP indicated at this time."],
            req=req,
        )

    # ── Bat exposure (any contact) ───────────────────────────────────────
    if exposure.animal_type == AnimalType.BAT:
        return _result(
            disposition=Disposition.RPEP_RECOMMENDED,
            rationale=(
                "Bat exposure reported. Per CDC/ACIP guidance, RPEP is recommended for any "
                "potential bat contact where a bite or scratch cannot be reliably excluded."
            ),
            recommendations=[
                "Administer rabies immune globulin (RIG) at wound site.",
                "Initiate 4-dose rabies vaccine series (days 0, 3, 7, 14).",
                "Report exposure to local public health authority.",
            ],
            req=req,
        )

    # ── High-risk wild animals ───────────────────────────────────────────
    if exposure.animal_type in HIGH_RISK_ANIMALS:
        return _result(
            disposition=Disposition.RPEP_RECOMMENDED,
            rationale=f"Exposure to a high-risk wild animal ({exposure.animal_type.value}). RPEP recommended.",
            recommendations=[
                "Administer RIG and vaccine series per ACIP schedule.",
                "Report to public health.",
            ],
            req=req,
        )

    # ── Domestic animal available for observation ────────────────────────
    if exposure.animal_available_for_observation:
        return _result(
            disposition=Disposition.OBSERVATION_RECOMMENDED,
            rationale="Domestic animal is available for 10-day observation. Defer RPEP pending observation outcome.",
            recommendations=[
                "Coordinate 10-day animal observation with animal control.",
                "Provide wound care.",
                "Initiate RPEP immediately if animal shows signs of rabies or is lost.",
            ],
            req=req,
        )

    # ── Domestic animal NOT available ────────────────────────────────────
    if exposure.animal_type in {AnimalType.DOG, AnimalType.CAT, AnimalType.OTHER_DOMESTIC}:
        return _result(
            disposition=Disposition.CONSULT_PUBLIC_HEALTH,
            rationale="Domestic animal exposure but animal is not available for observation. Consult public health.",
            recommendations=[
                "Contact local public health department for guidance.",
                "Provide wound care.",
                "Consider initiating RPEP pending public health recommendation.",
            ],
            req=req,
        )

    # ── Fallback ─────────────────────────────────────────────────────────
    # TODO: Real engine should handle every case; this is a safety net.
    return _result(
        disposition=Disposition.INSUFFICIENT_DATA,
        rationale="Unable to determine disposition with the provided information.",
        recommendations=["Collect additional exposure details.", "Consult infectious disease or public health."],
        req=req,
    )


# ── Helpers ──────────────────────────────────────────────────────────────────

def _result(
    disposition: Disposition,
    rationale: str,
    recommendations: list[str],
    req: AssessmentRequest,
) -> AssessmentResult:
    chart_note = _generate_chart_note(disposition, rationale, recommendations, req)
    return AssessmentResult(
        disposition=disposition,
        rationale=rationale,
        recommendations=recommendations,
        chart_note=chart_note,
        assessed_at=datetime.now(timezone.utc),
    )


def _generate_chart_note(
    disposition: Disposition,
    rationale: str,
    recommendations: list[str],
    req: AssessmentRequest,
) -> str:
    """
    Generate a plain-text chart note.

    TODO: Generate Epic-friendly note text (SmartText / .dot phrase format).
    TODO: Map to FHIR DocumentReference when writing back to the EHR.
    """
    exposure = req.exposure
    lines = [
        "── RaDE Rabies Exposure Assessment ──",
        "",
        f"Animal: {exposure.animal_type.value}",
        f"Exposure type: {exposure.exposure_type.value}",
    ]
    if exposure.body_site:
        lines.append(f"Body site: {exposure.body_site}")
    lines += [
        f"Prior rabies vaccination: {'Yes' if req.prior_rabies_vaccination else 'No'}",
        f"Immunocompromised: {'Yes' if req.immunocompromised else 'No'}",
        "",
        f"Disposition: {disposition.value}",
        f"Rationale: {rationale}",
        "",
        "Recommendations:",
    ]
    for i, r in enumerate(recommendations, 1):
        lines.append(f"  {i}. {r}")

    lines += [
        "",
        f"Assessed at: {datetime.now(timezone.utc).isoformat()}",
        "Engine: mock-0.1",
    ]
    return "\n".join(lines)
