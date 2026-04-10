# Architecture

## Overview

This repository is the **Epic-facing integration surface** for RaDE (Risk Assessment & Decision Engine). It is **not** the canonical RaDE engine — it is the layer that embeds RaDE into the Epic EHR via SMART-on-FHIR.

```
┌─────────────────────────────────────────────────────────┐
│  Epic EHR                                               │
│                                                         │
│  ┌───────────────────────────────────────────────────┐  │
│  │ Frontend: React + Vite (SMART-on-FHIR app)       │  │
│  │  • launches inside Epic via fhirclient            │  │
│  │  • reads Patient resource from FHIR               │  │
│  │  • presents rabies exposure form                  │  │
│  │  • displays result + chart-ready note             │  │
│  └──────────────────────┬────────────────────────────┘  │
│                         │ POST /rade/assess              │
│  ┌──────────────────────▼────────────────────────────┐  │
│  │ Backend: FastAPI                                  │  │
│  │  /health                                          │  │
│  │  /rade/assess → mock engine (→ real RaDE later)   │  │
│  └──────────────────────┬────────────────────────────┘  │
│                         │ (future)                       │
│  ┌──────────────────────▼────────────────────────────┐  │
│  │ RaDE Engine (external API or imported package)    │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

## Directory Structure

```
rade-epic/
├── backend/             FastAPI service
│   └── app/
│       ├── engine/      Mock (later real) RaDE engine
│       ├── models/      Pydantic request/response models
│       └── routes/      /health, /rade/assess
├── frontend/            React + Vite SMART-on-FHIR app
│   └── src/
│       ├── components/  PatientHeader, ExposureForm, ResultsPanel, ChartNotePanel
│       ├── services/    smartAuth, fhirService, assessmentService
│       └── types.ts     Shared TypeScript types
└── docs/                Documentation
```

## Key Design Decisions

1. **RaDE engine is external.** The backend contains a mock engine for demo purposes. The real engine will be imported as a package or called as an API.

2. **FHIR logic is isolated.** All EHR-specific code lives in `frontend/src/services/` and could be swapped for another EHR's API.

3. **CDS Hooks are deferred.** The endpoint will be added in a later phase once the SMART app demo is validated.

4. **No database.** State flows request→response. Persistence can be added later.

5. **Environment-variable configuration.** All endpoints and client IDs come from `.env` files.

## Data Flow

1. Clinician launches SMART app from Epic (or opens standalone for dev)
2. `fhirclient` handles OAuth2 SMART flow — gets FHIR access token
3. App reads `Patient` resource → populates context header
4. Clinician fills out rabies exposure form
5. Frontend POSTs `AssessmentRequest` to backend `/rade/assess`
6. Backend runs mock engine → returns `AssessmentResult`
7. Frontend displays disposition, rationale, recommendations, chart note
8. Clinician copies chart note into Epic (future: write-back via FHIR)
