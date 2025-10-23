// src/entities/invoice.ts
export type InvoiceDetail = {
  id?: number;
  invoice_id?: number;
  item_type: "service" | "medicine" | "material";
  item_name: string;
  quantity: number;
  unit_price: number;
  subtotal: number;
};

export type Invoice = {
  id?: number;
  patient_id: number;
  appointment_id?: number | null;
  date: string; // yyyy-mm-dd
  total_amount: number;
  note?: string;

  // ✅ các quan hệ được load từ backend
  patient?: {
    id: number;
    name: string;
    phone: string;
  };
  service?: {
    id: number;
    name: string;
  };

  details?: InvoiceDetail[];

  // ✅ timestamps từ Laravel
  created_at?: string;
  updated_at?: string;
  // 🧾 Tạo hóa đơn tự động từ xuất kho

};
