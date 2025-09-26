// src/entities/patient.ts
export type PatientStatus = "Đang điều trị" | "Hoàn thành";

export interface Patient {
  id?: number;
  name: string;
  phone: string;
  email: string;
  status: PatientStatus;
  created_at?: string | null;
  updated_at?: string | null;
  deleted_at?: string | null;
}
