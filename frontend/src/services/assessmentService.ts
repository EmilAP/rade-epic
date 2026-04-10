/**
 * Backend assessment submission service.
 *
 * Sends the exposure assessment payload to the FastAPI backend and
 * returns the structured result.
 */

import type { AssessmentRequest, AssessmentResult } from "../types";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL ?? "http://localhost:8000";

export async function submitAssessment(
  request: AssessmentRequest
): Promise<AssessmentResult> {
  const res = await fetch(`${BACKEND_URL}/rade/assess`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Assessment request failed (${res.status}): ${text}`);
  }

  return res.json();
}
