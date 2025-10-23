import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { MaterialService } from "../../../services/material-service";
import type { Material } from "../../../entities/material";

type Form = {
  material_id: number | "";
  quantity: number | "";
  reason: string;
  note: string;
};

export default function MaterialExport() {
  const navigate = useNavigate();
  const [materials, setMaterials] = useState<Material[]>([]);
  const [form, setForm] = useState<Form>({
    material_id: "",
    quantity: "",
    reason: "",
    note: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(
    null
  );
  const [total, setTotal] = useState<number>(0);

  /** 📦 Lấy danh sách vật tư (có thanh cuộn, không phân trang) */
  useEffect(() => {
    (async () => {
      try {
        const res = await MaterialService.list(1, true);
        const data = (res as any).data?.data ?? (res as any).data ?? [];
        setMaterials(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error("❌ Load materials failed:", e);
      }
    })();
  }, []);

  /** 🧾 Xử lý thay đổi dữ liệu form */
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    // Nếu chọn vật tư → lấy thông tin giá
    if (name === "material_id") {
      const material = materials.find((m) => m.id === Number(value));
      setSelectedMaterial(material || null);
    }

    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  /** 💰 Tính tổng tiền khi thay đổi số lượng hoặc vật tư */
  useEffect(() => {
    if (selectedMaterial && form.quantity) {
      const price = (selectedMaterial as any).price ?? 0;
      setTotal(price * Number(form.quantity));
    } else {
      setTotal(0);
    }
  }, [selectedMaterial, form.quantity]);

  /** ✅ Kiểm tra dữ liệu nhập */
  const validate = () => {
    const err: Record<string, string> = {};
    if (!form.material_id) err.material_id = "Vui lòng chọn vật tư";
    if (!form.quantity || Number(form.quantity) <= 0)
      err.quantity = "Số lượng phải lớn hơn 0";
    return err;
  };

  /** 💾 Lưu xuất kho */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length) {
      setErrors(v);
      return;
    }

    try {
      setLoading(true);
      await MaterialService.exportStock({
        material_id: Number(form.material_id),
        quantity: Number(form.quantity),
        reason: form.reason || undefined,
        note: form.note || undefined,
      });
      alert("✅ Xuất kho thành công!");
      navigate("/materials");
    } catch (e: any) {
      console.error("❌ Export error:", e);
      alert(
        "Không thể xuất kho! " +
          (e.response?.data?.message || "Vui lòng kiểm tra lại.")
      );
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
              📤 Xuất kho vật tư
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
                    className="w-full p-3 bg-gray-700 border border-gray-600 rounded text-white appearance-none focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    style={{ maxHeight: "200px", overflowY: "auto" }}
                  >
                    <option value="">-- Chọn vật tư --</option>
                    {materials.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} {m.unit ? `(${m.unit})` : ""} — Tồn: {m.stock}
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

              {/* Hiển thị thông tin giá vật tư */}
              {selectedMaterial && (
                <div className="bg-gray-700 p-3 rounded text-gray-200">
                  <p>
                    💰 Đơn giá:{" "}
                    <span className="text-yellow-400 font-semibold">
                      {((selectedMaterial as any).price ?? 0).toLocaleString()}{" "}
                      ₫
                    </span>
                  </p>
                  <p>
                    📦 Tồn kho hiện tại:{" "}
                    <span className="text-blue-400">{selectedMaterial.stock}</span>
                  </p>
                </div>
              )}

              {/* Số lượng */}
              <div>
                <input
                  type="number"
                  min={1}
                  name="quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  placeholder="Số lượng xuất"
                  className="w-full p-3 bg-gray-700 border border-gray-600 rounded text-white"
                />
                {errors.quantity && (
                  <p className="text-red-400 text-sm mt-1">{errors.quantity}</p>
                )}
              </div>

              {/* Tổng tiền */}
              {total > 0 && (
                <div>
                  <p className="text-lg font-semibold text-green-400">
                    💵 Tổng tiền tạm tính: {total.toLocaleString()} ₫
                  </p>
                </div>
              )}

              {/* Lý do xuất */}
              <div>
                <input
                  name="reason"
                  value={form.reason}
                  onChange={handleChange}
                  placeholder="Lý do xuất (VD: Xuất cho điều trị, xuất hủy...)"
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
                  className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded disabled:opacity-50"
                >
                  {loading ? "Đang lưu..." : "Lưu xuất kho"}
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
