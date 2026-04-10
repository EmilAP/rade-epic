# RaDE Epic Integration

> Epic-facing integration surface for **RaDE** (Risk Assessment & Decision Engine).  
> Current scope: **rabies exposure / RPEP assessment** via SMART-on-FHIR.

---

## What This Repo Is

A **SMART-on-FHIR app + FastAPI backend** that embeds RaDE into the Epic EHR. The minimal vertical slice:

1. Launch inside Epic via SMART-on-FHIR
2. Read patient context from FHIR
3. Present a rabies exposure intake form
4. Call the backend assessment endpoint
5. Display disposition, rationale, recommendations, and a chart-ready note

## What This Repo Is NOT

- **Not** the canonical RaDE decision engine (lives in a separate repo/package).
- **Not** a general-purpose FHIR framework.

---

## Quick Start

### Backend

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

Verify: `curl http://localhost:8000/health`

### Frontend

```bash
cd frontend
npm install
cp .env.example .env          # set VITE_EPIC_CLIENT_ID for sandbox
npm run dev
```

Open http://localhost:5173 — runs in **standalone mode** without Epic context.

### Launching from Epic Sandbox

1. Register the app in Epic's sandbox (see [docs/epic-sandbox-setup.md](docs/epic-sandbox-setup.md))
2. Set `VITE_EPIC_CLIENT_ID` in `frontend/.env`
3. Launch from a test patient chart — the app handles the full OAuth2 SMART flow automatically

---

## Project Structure

```
rade-epic/
├── backend/
│   └── app/
│       ├── engine/mock_engine.py   Mock RaDE engine (to be replaced)
│       ├── models/assessment.py    Pydantic request/response models
│       └── routes/                 /health, /rade/assess
├── frontend/
│   └── src/
│       ├── components/             PatientHeader, ExposureForm, ResultsPanel, ChartNotePanel
│       ├── services/               smartAuth, fhirService, assessmentService
│       └── types.ts
└── docs/
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/health` | Health check |
| `POST` | `/rade/assess` | Submit rabies exposure assessment |

---

## Integration Patterns

### Current: SMART-on-FHIR Launch
The frontend launches inside Epic as a SMART app. `fhirclient` handles the full OAuth2 flow. After auth, the app reads the Patient resource and populates the context header. See [docs/smart-on-fhir-notes.md](docs/smart-on-fhir-notes.md).

### Future: RaDE Engine
The backend currently uses a mock engine. It will be replaced via:
1. **External API call** — RaDE engine at `RADE_ENGINE_URL`
2. **Package import** — RaDE engine as a Python package

### Future: CDS Hooks
Epic CDS Hooks support is deferred. See [docs/cds-hooks-notes.md](docs/cds-hooks-notes.md) for design notes.

### Future: FHIR Write-Back
Chart notes will be written back as FHIR DocumentReference resources.

---

## Configuration

See `.env.example` files in root, `backend/`, and `frontend/`.

Key variables:
- `VITE_EPIC_CLIENT_ID` — Epic sandbox app client ID
- `VITE_BACKEND_URL` — FastAPI backend URL (default: `http://localhost:8000`)
- `CORS_ORIGINS` — Allowed CORS origins for the backend

---

## Documentation

- [Architecture](docs/architecture.md)
- [Epic Sandbox Setup](docs/epic-sandbox-setup.md)
- [SMART-on-FHIR Notes](docs/smart-on-fhir-notes.md)
- [CDS Hooks Notes](docs/cds-hooks-notes.md) *(deferred)*
- [Roadmap](docs/roadmap.md)
