# Epic Sandbox Setup

## Prerequisites

- An Epic App Orchard developer account: https://fhir.epic.com/
- This repository cloned and running locally (see root README)

## 1. Register a SMART App in Epic Sandbox

1. Go to https://fhir.epic.com/ → **Build Apps** → **Create**
2. Choose **Clinician-facing** app type
3. Configure:
   - **Application Name:** RaDE Rabies PEP Assessment
   - **Redirect URI:** `http://localhost:5173/callback`
   - **SMART on FHIR version:** R4
   - **Scopes requested:**
     - `launch`
     - `openid`
     - `fhirUser`
     - `patient/Patient.read`
     - `patient/Encounter.read`
     - (add more as needed: AllergyIntolerance, Immunization, etc.)
4. Save and note the **Client ID**

## 2. Configure the Frontend

Copy `frontend/.env.example` to `frontend/.env` and fill in:

```env
VITE_EPIC_CLIENT_ID=<your-client-id>
VITE_EPIC_FHIR_BASE_URL=https://fhir.epic.com/interconnect-fhir-oauth/api/FHIR/R4
VITE_EPIC_REDIRECT_URI=http://localhost:5173/callback
```

## 3. Launch from Epic Sandbox

1. In the Epic sandbox, navigate to a test patient chart
2. Launch the SMART app (the sandbox provides a launch URL)
3. The app will redirect to your local `http://localhost:5173` with `iss` and `launch` parameters
4. Complete the OAuth2 flow → the frontend receives an access token
5. The patient context header should populate from FHIR

## 4. Test the Assessment Flow

1. Fill out the exposure form in the frontend
2. Click **Run Assessment**
3. The frontend calls the backend `/rade/assess` endpoint
4. Verify the result, rationale, and chart note appear correctly

## Troubleshooting

- **CORS errors:** Ensure `CORS_ORIGINS` in `backend/.env` includes your frontend URL
- **Token expired:** Re-launch from the Epic sandbox
- **No patient context:** Confirm SMART scopes include `patient/Patient.read`
- **Redirect loop:** Verify the redirect URI matches exactly between Epic config and `.env`

## Epic Sandbox Test Patients

The Epic sandbox provides several test patients. Any patient can be used for the rabies assessment demo. See https://fhir.epic.com/Documentation?docId=testpatients for the full list.
