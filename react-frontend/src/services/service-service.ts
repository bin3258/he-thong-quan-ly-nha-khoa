import apiClient from "../constants/api";
import { SERVICES } from "../constants/api-endpoint";
import type { Service } from "../entities/service";

// Kiểu paginate Laravel trả về
interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export const ServiceService = {
  // Danh sách có phân trang
  getAll(page = 1) {
    return apiClient.get<PaginatedResponse<Service>>(
      `${SERVICES.INDEX}?page=${page}`
    );
  },

  // Danh sách đầy đủ (dropdown select)
  getAllForSelect() {
    return apiClient.get<Service[]>("/services/all");
  },

  // Chi tiết
  getById(id: number) {
    return apiClient.get<Service>(SERVICES.DETAIL(id));
  },

  // Thêm mới
  create(data: Service) {
    return apiClient.post<Service>(SERVICES.CREATE, data);
  },

  // Cập nhật
  update(id: number, data: Partial<Service>) {
    return apiClient.put<Service>(SERVICES.UPDATE(id), data);
  },

  // Xóa mềm
  delete(id: number) {
    return apiClient.delete<{ message: string }>(SERVICES.DELETE(id));
  },

  // Thùng rác
  trash(page = 1) {
    return apiClient.get<PaginatedResponse<Service>>(
      `${SERVICES.TRASH}?page=${page}`
    );
  },

  // Khôi phục
  restore(id: number) {
    return apiClient.put<{ message: string }>(SERVICES.RESTORE(id), {});
  },

  // Xóa vĩnh viễn
  forceDelete(id: number) {
    return apiClient.delete<{ message: string }>(SERVICES.FORCE_DELETE(id));
  },
  getAllNoPaginate() {
  return apiClient.get<Service[]>(`${SERVICES.INDEX}?noPaginate=true`);
  },
  getByType(type: string) {
  return apiClient.get<Service[]>(SERVICES.GET_BY_TYPE(type));
  },

};
