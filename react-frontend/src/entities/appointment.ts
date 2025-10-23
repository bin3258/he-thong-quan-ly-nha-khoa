// src/app/entities/appointment.ts

export interface Appointment {
  id: number;
  patient_id: number;
  service_id: number;
  date: string;
  time: string;
  reason: string;
  patient?: {
    id: number;
    name: string;
    phone: string;
  };
  service?: {
    id: number;
    name: string;
  };
}

/**
 * 🩺 AppointmentInput – dùng khi tạo mới hoặc cập nhật lịch khám
 * Không cần `id`, chỉ gửi các trường cần thiết lên API.
 */
export interface AppointmentInput {
  patient_id: number;
  service_id: number; // ✅ Bắt buộc là number, không còn optional
  date: string;
  time: string;
  reason: string;
}
