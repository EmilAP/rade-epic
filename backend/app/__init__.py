"""
RaDE Epic Integration – Backend Service

FastAPI service that:
  - receives rabies exposure assessment requests from the SMART-on-FHIR frontend
  - delegates to the RaDE decision engine (currently a mock)
  - returns disposition, rationale, recommendations, and chart-ready note text
  - scaffolds a CDS Hooks endpoint for future Epic integration
"""
