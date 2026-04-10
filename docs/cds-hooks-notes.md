# CDS Hooks Notes

## Overview

CDS Hooks is a standard for invoking clinical decision support from within an EHR workflow. Epic supports CDS Hooks, allowing external services to return "cards" with recommendations that appear in the clinician's workflow.

Spec: https://cds-hooks.hl7.org/2.0/

## How It Works

1. Epic fires a hook event (e.g., `patient-view`, `order-select`)
2. Epic POSTs to our CDS Hooks endpoint with context + prefetch data
3. Our service returns one or more CDS cards
4. Cards appear in the Epic sidebar with recommendations, links, or suggestions

## Supported Hooks

### `patient-view` (scaffolded)

Fires when a clinician opens a patient chart. Our service returns an informational card suggesting the clinician launch the RaDE assessment if a rabies exposure is suspected.

**Endpoint:** `POST /cds-services/rade-rpep`

### Future Hooks to Consider

- **`order-select`** – Trigger when a clinician is ordering rabies-related labs or medications
- **`encounter-start`** – Trigger at the start of an encounter with relevant chief complaint codes

## Card Types

| Indicator | Use |
|-----------|-----|
| `info` | Default — assessment available |
| `warning` | Exposure data suggests RPEP may be needed |
| `critical` | High-risk exposure detected, immediate RPEP recommended |

## Integration with Epic

1. Register the CDS Hooks service URL in Epic's CDS Hooks configuration
2. Epic will call the discovery endpoint (`GET /cds-services`) to list available services
3. Configure which hooks trigger which services
4. Cards appear in the Epic UI alongside the clinician's workflow

## Prefetch

The CDS Hooks spec allows requesting prefetch data so the EHR includes relevant FHIR resources in the request. Currently we prefetch:

```json
{
  "patient": "Patient/{{context.patientId}}"
}
```

Future prefetch templates:
- `Immunization?patient={{context.patientId}}&vaccine-code=...`
- `AllergyIntolerance?patient={{context.patientId}}`

## TODO Items

- [ ] Extract patient context from prefetch data in the hook handler
- [ ] Run RaDE assessment when sufficient data is available from prefetch
- [ ] Return actionable cards with SMART app launch links
- [ ] Support order suggestions (e.g., RIG, vaccine) as card suggestions
- [ ] Support `order-select` hook for rabies-related orders
- [ ] Add authentication/authorization for the CDS service endpoint
