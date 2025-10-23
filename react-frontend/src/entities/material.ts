export interface Material {
  id: number;
  name: string;
  type?: string;
  unit?: string;
  stock?: number;
  min_stock?: number;
}

export type ImportPayload = {
  material_id: number;
  quantity: number;
  price?: number;   
  supplier?: string;
  unit_price?: number;     // đơn giá nhập
  batch_no?: string;       // số lô
  mfg_date?: string;       // YYYY-MM-DD
  exp_date?: string;       // YYYY-MM-DD
  note?: string;
};

export type ExportPayload = {
  material_id: number;
  quantity: number;
  reason?: string;
  note?: string;
};
