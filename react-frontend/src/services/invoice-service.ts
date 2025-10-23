// src/services/invoice-service.ts
import apiClient from "../constants/api";
import { INVOICES } from "../constants/api-endpoint";

// 🧾 Đầu vào khi tạo hoặc cập nhật hóa đơn
export interface InvoiceDetailInput {
  item_type: "service" | "medicine" | "material";
  item_name: string;
  quantity: number;
  unit_price: number;
  subtotal: number;
}

export interface InvoiceInput {
  patient_id: number;
  appointment_id?: number | null;
  date: string; // yyyy-mm-dd
  total_amount: number;
  note?: string;
  details: InvoiceDetailInput[];
}

// 🧩 Đối tượng hóa đơn đầy đủ trả về từ backend
export interface Invoice extends InvoiceInput {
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

// 📄 Kiểu trả về khi Laravel paginate
export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export const InvoiceService = {
  // 📋 Danh sách hóa đơn có phân trang
  getAll(page: number = 1) {
    return apiClient.get<PaginatedResponse<Invoice>>(
      `${INVOICES.INDEX}?page=${page}`
    );
  },

  // 🔍 Lấy chi tiết 1 hóa đơn
  getById(id: number) {
    return apiClient.get<{ data: Invoice } | Invoice>(INVOICES.DETAIL(id));
  },

  // ➕ Thêm mới hóa đơn
  create(data: InvoiceInput) {
    return apiClient.post<{ invoice: Invoice }>(INVOICES.CREATE, data);
  },

  // ✏️ Cập nhật hóa đơn
  update(id: number, data: Partial<InvoiceInput>) {
    return apiClient.put<{ invoice: Invoice }>(INVOICES.UPDATE(id), data);
  },

  // 🗑️ Xóa mềm
  delete(id: number) {
    return apiClient.delete<{ message: string }>(INVOICES.DELETE(id));
  },

  // 🧹 Danh sách thùng rác
  trash(page: number = 1) {
    return apiClient.get<PaginatedResponse<Invoice>>(
      `${INVOICES.TRASH}?page=${page}`
    );
  },

  // ♻️ Khôi phục hóa đơn
  restore(id: number) {
    return apiClient.put<{ message: string }>(INVOICES.RESTORE(id), {});
  },

  // ❌ Xóa vĩnh viễn
  forceDelete(id: number) {
    return apiClient.delete<{ message: string }>(INVOICES.FORCE_DELETE(id));
  },

  // 📦 Lấy tất cả không phân trang (dành cho dropdown hoặc thống kê)
  getAllNoPaginate() {
    return apiClient.get<Invoice[]>(`${INVOICES.INDEX}?noPaginate=true`);
  },
  createFromExport() {
  return apiClient.post<{ message: string; invoice: Invoice }>(
    INVOICES.CREATE_FROM_EXPORT
  );
},
};
