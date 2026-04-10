# SMART-on-FHIR Notes

## Overview

SMART (Substitutable Medical Applications, Reusable Technologies) on FHIR provides a standardized way to launch third-party apps within an EHR context and access clinical data via the FHIR API.

Spec: https://hl7.org/fhir/smart-app-launch/

## Launch Flow (EHR Launch)

1. Clinician clicks "Launch RaDE" from within Epic
2. Epic redirects to our app with `?iss=...&launch=...`
3. App discovers the authorization endpoint from the FHIR server's `.well-known/smart-configuration`
4. App redirects to the authorization URL with:
   - `client_id`
   - `redirect_uri`
   - `scope` (e.g., `launch openid fhirUser patient/Patient.read`)
   - `launch` token
   - `state` (CSRF protection)
   - `aud` (FHIR server URL)
5. After user approves, Epic redirects back with an `authorization_code`
6. App exchanges the code for an access token + optional refresh token
7. App uses the access token to make FHIR API calls

## Library: fhirclient

We use the [`fhirclient`](https://github.com/smart-on-fhir/client-js) JavaScript library to handle the OAuth2 + SMART flow. Key functions:

- `FHIR.oauth2.authorize(config)` – Starts the launch
- `FHIR.oauth2.ready()` – Completes the handshake, returns a FHIR client

## Scopes

Minimum scopes for this app:

| Scope | Purpose |
|-------|---------|
| `launch` | EHR launch context |
| `openid` | User identity |
| `fhirUser` | Logged-in user info |
| `patient/Patient.read` | Read patient demographics |
| `patient/Encounter.read` | Read current encounter |

Future scopes to consider:
- `patient/AllergyIntolerance.read` – Check for vaccine allergies
- `patient/Immunization.read` – Check prior rabies vaccination
- `patient/Condition.read` – Check immunocompromised status
- `patient/DocumentReference.write` – Write chart notes back to Epic

## Standalone Launch (Development)

For local development without an EHR context, the app detects the absence of `iss`/`launch` parameters and runs in standalone mode with no patient context.

## Key Implementation Notes

- The `fhirclient` library handles token storage and refresh automatically
- All FHIR-specific code is isolated in `frontend/src/services/` so it can be swapped for other EHR APIs
- Patient context is optional — the form works in standalone mode
