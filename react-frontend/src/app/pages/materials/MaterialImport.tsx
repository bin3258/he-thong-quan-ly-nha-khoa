import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { MaterialService } from "../../../services/material-service";
import type { Material } from "../../../entities/material";

type Form = {
  material_id: number | "";
  quantity: number | "";
  supplier: string;
  unit_price: number | "";
  batch_no: string;
  mfg_date: string; // YYYY-MM-DD
  exp_date: string; // YYYY-MM-DD
  note: string;
};

export default function ImportCreate() {
  const navigate = useNavigate();
  const [materials, setMaterials] = useState<Material[]>([]);
  const [form, setForm] = useState<Form>({
    material_id: "",
    quantity: "",
    supplier: "",
    unit_price: "",
    batch_no: "",
    mfg_date: "",
    exp_date: "",
    note: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  /** 💰 Tổng tiền = số lượng × đơn giá */
  const total = useMemo(() => {
    const q = Number(form.quantity) || 0;
    const p = Number(form.unit_price) || 0;
    return q * p;
  }, [form.quantity, form.unit_price]);

  /** 📦 Lấy danh sách vật tư (dropdown) */
  useEffect(() => {
    (async () => {
      try {
        const res = await MaterialService.list(1, true); // all=true để lấy tất cả
        const data = (res as any).data?.data ?? (res as any).data ?? [];
        setMaterials(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error("❌ Load materials failed:", e);
      }
    })();
  }, []);

  /** 🧾 Xử lý thay đổi dữ liệu form */
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  /** ✅ Kiểm tra dữ liệu nhập */
  const validate = () => {
    const err: Record<string, string> = {};
    if (!form.material_id) err.material_id = "Vui lòng chọn vật tư";
    if (!form.quantity || Number(form.quantity) <= 0)
      err.quantity = "Số lượng phải lớn hơn 0";
    if (!form.unit_price || Number(form.unit_price) < 0)
      err.unit_price = "Đơn giá không hợp lệ";
    return err;
  };

  /** 💾 Lưu nhập kho */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length) {
      setErrors(v);
      return;
    }

    try {
      setLoading(true);
      console.log("📦 Dữ liệu gửi đi:", form);

      const res = await MaterialService.importStock({
        material_id: Number(form.material_id),
        quantity: Number(form.quantity),
        price: Number(form.unit_price) || 0, // 👈 backend nhận key 'price'
        supplier: form.supplier || undefined,
        batch_no: form.batch_no || undefined,
        mfg_date: form.mfg_date || undefined,
        exp_date: form.exp_date || undefined,
        note: form.note || undefined,
      });

      console.log("✅ Phản hồi từ server:", res.data);
      alert("✅ Nhập kho thành công!");
      navigate("/materials");
    } catch (e: any) {
      console.error("❌ Import error:", e.response?.data || e);
      alert("Không thể nhập kho!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <LeftMenu />
      <div className="flex flex-col flex-1 w-full">
        <Header />
        <main className="h-full pb-16 overflow-y-auto">
          <div className="container grid px-6 mx-auto">
            <h2 className="my-6 text-2xl font-semibold text-gray-200">
              📥 Nhập kho vật tư
            </h2>

            <form
              onSubmit={handleSubmit}
              className="max-w-3xl space-y-4 bg-gray-800 p-6 rounded-lg shadow"
            >
              {/* Vật tư */}
              <div>
                <label className="block mb-2 text-gray-300">Chọn vật tư</label>
                <div className="relative">
                  <select
                    name="material_id"
                    value={form.material_id}
                    onChange={handleChange}
                    className="w-full p-3 bg-gray-700 border border-gray-600 rounded text-white appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="">-- Chọn vật tư --</option>
                    {materials.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} {m.unit ? `(${m.unit})` : ""}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.material_id && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.material_id}
                  </p>
                )}
              </div>

              {/* Số lượng */}
              <div>
                <input
                  type="number"
                  min={1}
                  name="quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  placeholder="Số lượng nhập"
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded text-white"
                />
                {errors.quantity && (
                  <p className="text-red-400 text-sm mt-1">{errors.quantity}</p>
                )}
              </div>

              {/* Đơn giá */}
              <div>
                <input
                  type="number"
                  min={0}
                  name="unit_price"
                  value={form.unit_price}
                  onChange={handleChange}
                  placeholder="Đơn giá nhập (VNĐ)"
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded text-white"
                />
                {errors.unit_price && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.unit_price}
                  </p>
                )}
              </div>

              {/* 💰 Tổng tiền */}
              <p className="text-gray-300">
                💰 Tổng tiền:{" "}
                <span className="text-green-400 font-semibold">
                  {total.toLocaleString()} đ
                </span>
              </p>

              {/* Nhà cung cấp */}
              <input
                name="supplier"
                value={form.supplier}
                onChange={handleChange}
                placeholder="Nhà cung cấp"
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded text-white"
              />

              {/* Số lô / NSX / HSD */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  name="batch_no"
                  value={form.batch_no}
                  onChange={handleChange}
                  placeholder="Số lô"
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded text-white"
                />
                <input
                  type="date"
                  name="mfg_date"
                  value={form.mfg_date}
                  onChange={handleChange}
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded text-white"
                />
                <input
                  type="date"
                  name="exp_date"
                  value={form.exp_date}
                  onChange={handleChange}
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded text-white"
                />
              </div>

              {/* Ghi chú */}
              <textarea
                name="note"
                value={form.note}
                onChange={handleChange}
                placeholder="Ghi chú"
                rows={3}
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded text-white"
              />

              {/* Nút hành động */}
              <div className="space-x-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded disabled:opacity-50"
                >
                  {loading ? "Đang lưu..." : "Lưu nhập kho"}
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/materials")}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
                >
                  Hủy
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
