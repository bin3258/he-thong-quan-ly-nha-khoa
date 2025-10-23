// src/pages/invoices/InvoiceCreate.tsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";

// 🧩 Import services
import { InvoiceService } from "../../../services/invoice-service";
import { PatientService } from "../../../services/patient-service";
import { ServiceService } from "../../../services/service-service";
import { MaterialService } from "../../../services/material-service";

// 🧾 Types
import type { InvoiceInput, InvoiceDetailInput } from "../../../services/invoice-service";

export default function InvoiceCreate() {
  const navigate = useNavigate();

  // 📦 State dữ liệu
  const [patients, setPatients] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [materials, setMaterials] = useState<any[]>([]);
  const [selectedMeds, setSelectedMeds] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 🧾 Dữ liệu form hóa đơn
  const [form, setForm] = useState<InvoiceInput>({
    patient_id: 0,
    appointment_id: null,
    date: new Date().toISOString().split("T")[0],
    total_amount: 0,
    note: "",
    details: [],
  });

  // 🚀 Load dữ liệu dropdown
  useEffect(() => {
    Promise.all([
      PatientService.getAll(),
      ServiceService.getAll(),
      MaterialService.list(1, true),
    ])
      .then(([p, s, m]) => {
        setPatients(p.data.data || p.data);
        setServices(s.data.data || s.data);
        setMaterials(m.data.data || m.data);
      })
      .catch((err) => console.error("❌ Lỗi tải dữ liệu:", err))
      .finally(() => setLoading(false));
  }, []);

  // 🧮 Tính tổng tiền khi danh sách vật tư thay đổi
  useEffect(() => {
    const total = selectedMeds.reduce(
      (sum, item) => sum + (item.unit_price ?? 0) * (item.quantity ?? 0),
      0
    );

    setForm((prev) => ({
      ...prev,
      total_amount: total,
      details: selectedMeds.map(
        (m): InvoiceDetailInput => ({
          item_type: "material",
          item_name: m.name,
          quantity: m.quantity,
          unit_price: m.unit_price,
          subtotal: m.unit_price * m.quantity,
        })
      ),
    }));
  }, [selectedMeds]);

  // ➕ Thêm vật tư
  const handleAddMaterial = (m: any) => {
    if (selectedMeds.some((x) => x.id === m.id)) return;
    setSelectedMeds([...selectedMeds, { ...m, quantity: 1 }]);
  };

  // 🔄 Cập nhật số lượng
  const handleQuantityChange = (id: number, qty: number) => {
    setSelectedMeds((prev) =>
      prev.map((m) => (m.id === id ? { ...m, quantity: qty } : m))
    );
  };

  // 💾 Lưu hóa đơn thủ công
  const handleSubmit = async () => {
    try {
      await InvoiceService.create(form);
      alert("✅ Tạo hóa đơn thành công!");
      navigate("/invoices");
    } catch (error) {
      console.error("❌ Lỗi khi tạo hóa đơn:", error);
      alert("Không thể tạo hóa đơn, vui lòng kiểm tra lại.");
    }
  };

  // 🧾 Tạo hóa đơn tự động từ xuất kho
  const handleCreateFromExport = async () => {
    if (!confirm("Bạn có chắc muốn tạo hóa đơn tự động từ các vật tư đã xuất kho?")) return;
    try {
      const res = await InvoiceService.createFromExport();
      alert(res.data.message || "✅ Tạo hóa đơn từ xuất kho thành công!");
      navigate("/invoices");
    } catch (err: any) {
      console.error("❌ Lỗi tạo hóa đơn từ xuất kho:", err);
      alert(err.response?.data?.message || "Không có vật tư mới để tạo hóa đơn.");
    }
  };

  if (loading) return <p className="text-center mt-6">Đang tải dữ liệu...</p>;

  return (
    <div className="flex min-h-screen bg-gray-900 text-gray-100">
      <LeftMenu />
      <div className="flex-1">
        <Header />
        <div className="p-6 max-w-3xl mx-auto">
          <h1 className="text-xl font-semibold mb-4 text-purple-400">
            ➕ Tạo hóa đơn mới
          </h1>

          <div className="space-y-4">
            {/* 🧍‍♂️ Bệnh nhân */}
            <div>
              <label className="block mb-1">Bệnh nhân</label>
              <select
                className="w-full bg-gray-800 rounded p-2"
                value={form.patient_id || ""}
                onChange={(e) =>
                  setForm({ ...form, patient_id: Number(e.target.value) })
                }
              >
                <option value="">-- Chọn bệnh nhân --</option>
                {patients.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.phone})
                  </option>
                ))}
              </select>
            </div>

            {/* 🧩 Dịch vụ */}
            <div>
              <label className="block mb-1">Dịch vụ</label>
              <select
                className="w-full bg-gray-800 rounded p-2"
                onChange={(e) => {
                  const selected = services.find(
                    (s) => s.id === Number(e.target.value)
                  );
                  if (!selected) return;

                  setForm((prev) => ({
                    ...prev,
                    details: [
                      ...prev.details.filter((d) => d.item_type !== "service"),
                      {
                        item_type: "service",
                        item_name: selected.name,
                        quantity: 1,
                        unit_price: selected.price || 0,
                        subtotal: selected.price || 0,
                      },
                    ],
                  }));
                }}
              >
                <option value="">-- Chọn dịch vụ --</option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            {/* 💊 Thuốc / Vật tư */}
            <div>
              <label className="block mb-2">Thuốc / Vật tư</label>
              <div className="max-h-56 overflow-y-auto border border-gray-700 rounded p-2">
                {materials.map((m) => (
                  <div
                    key={m.id}
                    className="flex justify-between items-center bg-gray-800 p-2 rounded mb-1"
                  >
                    <span>
                      {m.name}{" "}
                      <span className="text-sm text-gray-400">
                        ({m.unit}) - Giá:{" "}
                        <span className="text-yellow-400">
                          {m.price?.toLocaleString() || 0}đ
                        </span>
                      </span>
                    </span>
                    <button
                      className="text-sm bg-purple-600 px-2 py-1 rounded"
                      onClick={() => handleAddMaterial(m)}
                    >
                      + Thêm
                    </button>
                  </div>
                ))}
              </div>

              {/* Danh sách thuốc đã chọn */}
              {selectedMeds.length > 0 && (
                <div className="mt-4 border-t border-gray-600 pt-2">
                  {selectedMeds.map((m) => (
                    <div key={m.id} className="flex justify-between items-center mb-2">
                      <span>{m.name}</span>
                      <input
                        type="number"
                        className="w-16 text-center text-black rounded"
                        value={m.quantity}
                        min={1}
                        onChange={(e) =>
                          handleQuantityChange(m.id, Number(e.target.value))
                        }
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 💰 Tổng tiền */}
            <div>
              <h3 className="font-semibold text-yellow-400 mt-4">
                Tổng tiền: {form.total_amount.toLocaleString()} đ
              </h3>
            </div>

            {/* ✅ Nút lưu & tạo từ xuất kho */}
            <div className="flex space-x-3">
              <button
                onClick={handleSubmit}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
              >
                💾 Lưu hóa đơn
              </button>

              <button
                onClick={handleCreateFromExport}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
              >
                🧾 Tạo từ Xuất Kho
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
