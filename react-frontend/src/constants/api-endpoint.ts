// src/constants/api-endpoint.ts
export const AUTH = {
  LOGIN: "/users/login",
  REGISTER: "/users/register",
  FORGOT_PASSWORD: "/users/forgot-password",
};

export const PATIENTS = {
  INDEX: "/patients",                     // GET danh sách
  CREATE: "/patients",                    // POST thêm mới
  DETAIL: (id: number) => `/patients/${id}`,   // GET chi tiết
  UPDATE: (id: number) => `/patients/${id}`,   // PUT cập nhật
  DELETE: (id: number) => `/patients/${id}`,   // DELETE (soft delete)

  // 📌 Thùng rác
  TRASH: "/patients/trash",                       // GET danh sách thùng rác
  RESTORE: (id: number) => `/patients/restore/${id}`, // PUT khôi phục
  FORCE_DELETE: (id: number) => `/patients/force-delete/${id}`, // DELETE vĩnh viễn
};
