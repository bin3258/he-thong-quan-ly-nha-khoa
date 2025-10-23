// src/entities/prescription.ts
export interface Prescription {
  id: number;
  patient_id: number;
  service_id: number;
  appointment_id?: number; // 🆕
  medicine_type: string;
  dosage: string;
  usage: string;
  created_at?: string;
  updated_at?: string;

  // Quan hệ
  patient?: {
    id: number;
    name: string;
    phone: string;
  };

  service?: {
    id: number;
    name: string;
  };

  appointment?: {
    id: number;
    appointment_date: string;
    appointment_time: string;
  };
}

export type PrescriptionInput = Omit<
  Prescription,
  "id" | "created_at" | "updated_at" | "patient" | "service" | "appointment"
>;
