import type { PatientContext } from "../types";

interface Props {
  patient: PatientContext | null;
}

export default function PatientHeader({ patient }: Props) {
  if (!patient) {
    return (
      <div className="card" style={{ opacity: 0.6 }}>
        <p>No patient context (standalone mode)</p>
      </div>
    );
  }

  return (
    <div className="card">
      <strong>{patient.name ?? "Unknown patient"}</strong>
      {patient.dob && <span> · DOB: {patient.dob}</span>}
      {patient.sex && <span> · {patient.sex}</span>}
      {patient.patient_id && (
        <span style={{ color: "var(--color-muted)", marginLeft: "0.5rem" }}>
          ({patient.patient_id})
        </span>
      )}
    </div>
  );
}
