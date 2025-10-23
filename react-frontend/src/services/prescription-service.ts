import apiClient from "../constants/api";
import { PRESCRIPTIONS } from "../constants/api-endpoint";
import type { Prescription, PrescriptionInput } from "../entities/prescription";

export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export const PrescriptionService = {
  getAll(page: number = 1) {
    return apiClient.get<PaginatedResponse<Prescription>>(
      `${PRESCRIPTIONS.INDEX}?page=${page}`
    );
  },

  getById(id: number) {
    return apiClient.get<Prescription>(PRESCRIPTIONS.DETAIL(id));
  },

  create(data: PrescriptionInput) {
    return apiClient.post<Prescription>(PRESCRIPTIONS.CREATE, data);
  },

  update(id: number, data: Partial<PrescriptionInput>) {
    return apiClient.put<Prescription>(PRESCRIPTIONS.UPDATE(id), data);
  },

  delete(id: number) {
    return apiClient.delete<{ message: string }>(PRESCRIPTIONS.DELETE(id));
  },

  // 🧺 Danh sách trong thùng rác
  trash(page: number = 1) {
    return apiClient.get<PaginatedResponse<Prescription>>(
      `${PRESCRIPTIONS.TRASH}?page=${page}`
    );
  },

  // ♻️ Khôi phục đơn thuốc
  restore(id: number) {
    return apiClient.put<{ message: string }>(PRESCRIPTIONS.RESTORE(id), {});
  },

  // ❌ Xóa vĩnh viễn
  forceDelete(id: number) {
    return apiClient.delete<{ message: string }>(
      PRESCRIPTIONS.FORCE_DELETE(id)
    );
  },
};
