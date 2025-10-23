import apiClient from "../constants/api";
// ✅ Dùng type-only import để tránh lỗi TS1484
import type { Material, ImportPayload, ExportPayload } from "../entities/material";

export const MaterialService = {
  /**
   * 📋 Lấy danh sách vật tư
   * - Mặc định: phân trang
   * - Nếu all=true → lấy toàn bộ danh sách (cho dropdown)
   */
  list(page: number = 1, all: boolean = false) {
    const url = all ? `/materials?all=true` : `/materials?page=${page}`;
    return apiClient.get(url);
  },

  /**
   * ➕ Thêm vật tư mới
   */
  create(data: Partial<Material>) {
    return apiClient.post<Material>("/materials", data);
  },

  /**
   * 📦 Nhập kho vật tư (tăng stock)
   */
  importStock(data: ImportPayload) {
    return apiClient.post("/materials/import", data);
  },

  /**
   * 🚚 Xuất kho vật tư (giảm stock)
   */
  exportStock(data: ExportPayload) {
    return apiClient.post("/materials/export", data);
  },
};
