// src/services/appointment-service.ts
import apiClient from "../constants/api";
import { APPOINTMENTS } from "../constants/api-endpoint";

// 🧩 Đầu vào khi tạo/sửa lịch hẹn
export interface AppointmentInput {
  patient_id: number;
  service_id: number; // 🆕 Thêm cột này để khớp với backend
  date: string;
  time: string;
  reason: string;
}

// 🧩 Đối tượng Appointment đầy đủ từ backend
export interface Appointment extends AppointmentInput {
  id: number;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string | null;

  // Quan hệ kèm theo (từ with('patient','service'))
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

// 🧩 Kiểu trả về khi Laravel paginate
export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export const AppointmentService = {
  // 📋 Danh sách có phân trang
  getAll(page: number = 1) {
    return apiClient.get<PaginatedResponse<Appointment>>(
      `${APPOINTMENTS.INDEX}?page=${page}`
    );
  },

  // 🔍 Chi tiết một lịch hẹn
  getById(id: number) {
    return apiClient.get<{ data: Appointment } | Appointment>(
      APPOINTMENTS.DETAIL(id)
    );
  },

  // ➕ Tạo mới
  create(data: AppointmentInput) {
    return apiClient.post<Appointment>(APPOINTMENTS.CREATE, data);
  },

  // ✏️ Cập nhật
  update(id: number, data: Partial<AppointmentInput>) {
    return apiClient.put<Appointment>(APPOINTMENTS.UPDATE(id), data);
  },

  // 🗑️ Xóa mềm
  delete(id: number) {
    return apiClient.delete<{ message: string }>(APPOINTMENTS.DELETE(id));
  },

  // 🧹 Danh sách thùng rác
  trash(page: number = 1) {
    return apiClient.get<PaginatedResponse<Appointment>>(
      `${APPOINTMENTS.TRASH}?page=${page}`
    );
  },

  // ♻️ Khôi phục
  restore(id: number) {
    return apiClient.put<{ message: string }>(APPOINTMENTS.RESTORE(id), {});
  },

  // ❌ Xóa vĩnh viễn
  forceDelete(id: number) {
    return apiClient.delete<{ message: string }>(APPOINTMENTS.FORCE_DELETE(id));
  },
  getAllNoPaginate() {
  return apiClient.get<Appointment[]>(`${APPOINTMENTS.INDEX}?noPaginate=true`);
}
};
