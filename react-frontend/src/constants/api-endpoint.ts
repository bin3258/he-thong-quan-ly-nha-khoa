// =============================================================
// 🌐 API ENDPOINTS
// File: src/constants/api-endpoint.ts
// Dùng để định nghĩa toàn bộ đường dẫn API cho frontend
// =============================================================

// 🧑 AUTHENTICATION
export const AUTH = {
  LOGIN: "/users/login",
  REGISTER: "/users/register",
  FORGOT_PASSWORD: "/users/forgot-password",
};

// 👤 PATIENTS
export const PATIENTS = {
  INDEX: "/patients",
  CREATE: "/patients",
  DETAIL: (id: number) => `/patients/${id}`,
  UPDATE: (id: number) => `/patients/${id}`,
  DELETE: (id: number) => `/patients/${id}`,

  // 🗑️ Thùng rác
  TRASH: "/patients/trash",
  RESTORE: (id: number) => `/patients/restore/${id}`,
  FORCE_DELETE: (id: number) => `/patients/force-delete/${id}`,
};

// 📅 APPOINTMENTS
export const APPOINTMENTS = {
  INDEX: "/appointments",
  CREATE: "/appointments",
  DETAIL: (id: number) => `/appointments/${id}`,
  UPDATE: (id: number) => `/appointments/${id}`,
  DELETE: (id: number) => `/appointments/${id}`,

  // 🗑️ Thùng rác
  TRASH: "/appointments/trash",
  RESTORE: (id: number) => `/appointments/restore/${id}`,
  FORCE_DELETE: (id: number) => `/appointments/force/${id}`,
};

// 🧾 SERVICES
export const SERVICES = {
  INDEX: "/services",
  CREATE: "/services",
  DETAIL: (id: number) => `/services/${id}`,
  UPDATE: (id: number) => `/services/${id}`,
  DELETE: (id: number) => `/services/${id}`,
  GET_BY_TYPE: (type: string) => `/services/type/${type}`,

  // 🗑️ Thùng rác
  TRASH: "/services/trash",
  RESTORE: (id: number) => `/services/restore/${id}`,
  FORCE_DELETE: (id: number) => `/services/force-delete/${id}`,
};

// 💊 PRESCRIPTIONS
export const PRESCRIPTIONS = {
  INDEX: "/prescriptions",
  CREATE: "/prescriptions",
  DETAIL: (id: number) => `/prescriptions/${id}`,
  UPDATE: (id: number) => `/prescriptions/${id}`,
  DELETE: (id: number) => `/prescriptions/${id}`,

  // 🗑️ Thùng rác
  TRASH: "/prescriptions/trash",
  RESTORE: (id: number) => `/prescriptions/restore/${id}`,
  FORCE_DELETE: (id: number) => `/prescriptions/force-delete/${id}`,

  // 🧱 Kho thuốc khả dụng
  AVAILABLE_MATERIALS: "/prescriptions/available-materials",
};

// 🧱 MATERIALS (Kho vật tư)
export const MATERIALS = {
  INDEX: "/materials",
  CREATE: "/materials",
  UPDATE: (id: number) => `/materials/${id}`,
  DELETE: (id: number) => `/materials/${id}`,

  IMPORT: "/materials/import",
  EXPORT: "/materials/export",

  // 🗑️ Thùng rác
  TRASH: "/materials/trash",
  RESTORE: (id: number) => `/materials/restore/${id}`,
  FORCE_DELETE: (id: number) => `/materials/force-delete/${id}`,
};

// 💵 INVOICES (Hóa đơn)
export const INVOICES = {
  INDEX: "/invoices",
  CREATE: "/invoices",
  DETAIL: (id: number) => `/invoices/${id}`,
  UPDATE: (id: number) => `/invoices/${id}`,
  DELETE: (id: number) => `/invoices/${id}`,
  TRASH: "/invoices/trash",
  RESTORE: (id: number) => `/invoices/restore/${id}`,
  FORCE_DELETE: (id: number) => `/invoices/force-delete/${id}`,
  CREATE_FROM_EXPORT: "/invoices/from-export",
};


// 🔍 SEARCH
export const SEARCH = {
  INDEX: "/search",
};
