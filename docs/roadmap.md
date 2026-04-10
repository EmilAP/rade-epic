# RaDE Epic Integration – Roadmap

## Phase 1: Working Epic Sandbox Demo ← **current target**

- [x] Project scaffold (frontend + backend)
- [x] Mock RaDE assessment engine
- [x] Exposure intake form UI
- [x] Assessment results + chart note display
- [x] SMART-on-FHIR launch flow wired (fhirclient)
- [x] FHIR Patient read → context header
- [ ] Register app in Epic sandbox App Orchard
- [ ] Set `VITE_EPIC_CLIENT_ID`, test launch from sandbox
- [ ] Verify end-to-end: launch → patient context → form → result → note

## Phase 2: Real RaDE Engine Integration

- [ ] Define RaDE engine API contract (OpenAPI / Python interface)
- [ ] Replace mock engine with real RaDE engine call
- [ ] Handle engine errors, timeouts, fallback
- [ ] Validate assessment outputs against clinical expectations

## Phase 3: Enhanced FHIR Read

- [ ] Read immunization history (prior rabies vaccination)
- [ ] Read allergy data (vaccine allergies)
- [ ] Read conditions (immunocompromised status)

## Phase 4: FHIR Write-Back & Chart Integration

- [ ] Write chart note as FHIR DocumentReference
- [ ] Map RaDE outputs to FHIR resources
- [ ] Epic-friendly note formatting (SmartText / .dot phrase)

## Phase 5: CDS Hooks

- [ ] Add CDS Hooks discovery + service endpoints
- [ ] `patient-view` hook with SMART app launch link
- [ ] `order-select` hook for rabies-related orders
- [ ] Order suggestion cards (RIG, vaccine schedule)
- [ ] Register CDS service with Epic

## Phase 6: Production & Generalization

- [ ] Backend auth & audit logging
- [ ] Error monitoring / observability
- [ ] Epic production App Orchard review
- [ ] Deployment infrastructure (containers, CI/CD)
- [ ] Generalize to non-rabies zoonoses
- [ ] Multi-EHR support
