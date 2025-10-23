export interface Service {
  id?: number;
  name: string;
  description: string;
  type?: string; // 👈 Thêm dòng này
  created_at?: string | null;
  updated_at?: string | null;
  deleted_at?: string | null;
}
