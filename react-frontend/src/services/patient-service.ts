import apiClient from "../constants/api";
import { PATIENTS } from "../constants/api-endpoint";
import type { Patient } from "../entities/patient";

// Kiểu paginate Laravel trả về
interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export const PatientService = {
  // Danh sách có phân trang
  getAll(page = 1) {
    return apiClient.get<PaginatedResponse<Patient>>(
      `${PATIENTS.INDEX}?page=${page}`
    );
  },

  // Chi tiết
  getById(id: number) {
    return apiClient.get<Patient>(PATIENTS.DETAIL(id));
  },

  // Thêm mới
  create(data: Patient) {
    return apiClient.post<Patient>(PATIENTS.CREATE, data);
  },

  // Cập nhật
  update(id: number, data: Partial<Patient>) {
    return apiClient.put<Patient>(PATIENTS.UPDATE(id), data);
  },

  // Xóa mềm (soft delete)
  delete(id: number) {
    return apiClient.delete<{ message: string }>(PATIENTS.DELETE(id));
  },

  // Thùng rác
  trash() {
    return apiClient.get<PaginatedResponse<Patient>>(PATIENTS.TRASH);
  },

  // Khôi phục (⚡ dùng PUT)
  restore(id: number) {
    return apiClient.put<{ message: string }>(PATIENTS.RESTORE(id), {});
  },

  // Xóa vĩnh viễn
  forceDelete(id: number) {
    return apiClient.delete<{ message: string }>(PATIENTS.FORCE_DELETE(id));
  },
};
