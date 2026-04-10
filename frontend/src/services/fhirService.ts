/**
 * FHIR patient context retrieval.
 *
 * Uses the authenticated fhirclient Client to read the Patient resource
 * from the FHIR server after a SMART launch.
 */

import type Client from "fhirclient/lib/Client";
import type { PatientContext } from "../types";

/**
 * Read the in-context patient from FHIR and map to our PatientContext.
 * Call only when a SMART client is available.
 */
export async function getPatientContext(
  client: Client
): Promise<PatientContext> {
  // client.patient.read() fetches GET Patient/{id} using the launch context
  const patient = await client.patient.read();
  return {
    patient_id: patient.id,
    name: formatName(patient.name),
    dob: patient.birthDate,
    sex: patient.gender,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function formatName(names: any[] | undefined): string | undefined {
  if (!names?.length) return undefined;
  const n = names[0];
  const parts = [...(n.given ?? []), n.family].filter(Boolean);
  return parts.join(" ") || undefined;
}
