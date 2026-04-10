from __future__ import annotations

from fastapi import APIRouter

from app.models.assessment import AssessmentRequest, AssessmentResult
from app.engine.mock_engine import run_mock_assessment

router = APIRouter(tags=["assessment"])


@router.post("/assess", response_model=AssessmentResult)
async def assess(request: AssessmentRequest) -> AssessmentResult:
    """
    Accept a rabies-exposure assessment payload and return a RaDE result.

    Currently delegates to a mock engine.
    """
    # TODO: Replace mock engine with real RaDE decision engine call.
    #   Options:
    #     1. Import RaDE engine as a Python package
    #     2. Call an external RaDE engine API (RADE_ENGINE_URL)
    return run_mock_assessment(request)
