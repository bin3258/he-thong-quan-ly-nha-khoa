// src/app/pages/patients/PatientEdit.tsx
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { PatientService } from "../../../services/patient-service";
import { ServiceService } from "../../../services/service-service";
import type { PatientStatus } from "../../../entities/patient";

export default function PatientEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Form state
  const [form, setForm] = useState({
    id: 0,
    name: "",
    phone: "",
    email: "",
    status: "Đang điều trị" as PatientStatus,
    service_id: null as number | null,
  });

  const [services, setServices] = useState<any[]>([]);
  const [errors, setErrors] = useState<{ [k: string]: string }>({});
  const [loading, setLoading] = useState(true);

  // ✅ Load bệnh nhân + dịch vụ
  useEffect(() => {
    if (id) {
      PatientService.getById(Number(id))
        .then((res) => {
          const d: any = (res.data as any).data || res.data;
          setForm({
            id: d.id,
            name: d.name ?? "",
            phone: d.phone ?? "",
            email: d.email ?? "",
            status: d.status ?? "Đang điều trị",
            service_id: d.service_id ?? null,
          });
        })
        .catch(() => {
          alert("❌ Không thể tải thông tin bệnh nhân!");
          navigate("/patients");
        })
        .finally(() => setLoading(false));
    }

    ServiceService.getAllForSelect()
      .then((res) => setServices(res.data || []))
      .catch((err) => console.error("❌ Không load được danh sách dịch vụ:", err));
  }, [id, navigate]);

  // ✅ Xử lý nhập liệu
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "service_id" ? (value === "" ? null : Number(value)) : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // ✅ Submit cập nhật
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      name: form.name,
      phone: form.phone,
      email: form.email,
      status: form.status,
      service_id: form.service_id,
    };

    try {
      await PatientService.update(Number(id), payload);
      alert("✅ Cập nhật thành công!");
      navigate("/patients");
    } catch (err: any) {
      const laravelErrors = err?.response?.data?.errors;
      if (laravelErrors) {
        const flat = Object.fromEntries(
          Object.entries(laravelErrors).map(([k, v]: any) => [k, v?.[0] ?? ""])
        );
        setErrors(flat);
      }
      console.error("❌ Lỗi khi cập nhật:", err);
      alert("Không thể cập nhật bệnh nhân!");
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-900 text-white">
        ⏳ Đang tải dữ liệu...
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <LeftMenu />
      <div className="flex flex-col flex-1 w-full">
        <Header />
        <main className="h-full pb-16 overflow-y-auto">
          <div className="container grid px-6 mx-auto">
            <h2 className="my-6 text-2xl font-semibold text-gray-200">
              ✏️ Sửa bệnh nhân
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 bg-gray-800 p-6 rounded-lg shadow-md"
            >
              {/* Họ tên */}
              <div>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Họ tên"
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                />
                {errors.name && <p className="text-red-400 text-sm">{errors.name}</p>}
              </div>

              {/* SĐT */}
              <div>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Điện thoại"
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                />
                {errors.phone && <p className="text-red-400 text-sm">{errors.phone}</p>}
              </div>

              {/* Email */}
              <div>
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                />
                {errors.email && <p className="text-red-400 text-sm">{errors.email}</p>}
              </div>

              {/* Trạng thái */}
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
              >
                <option value="Đang điều trị">Đang điều trị</option>
                <option value="Hoàn thành">Hoàn thành</option>
              </select>

              {/* Dịch vụ điều trị */}
              <select
                name="service_id"
                value={form.service_id ?? ""}
                onChange={handleChange}
                className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
              >
                <option value="">-- Chọn dịch vụ --</option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              {errors.service_id && (
                <p className="text-red-400 text-sm">{errors.service_id}</p>
              )}

              {/* Buttons */}
              <div className="space-x-2">
                <button
                  type="submit"
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded"
                >
                  💾 Cập nhật
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/patients")}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
                >
                  ⬅️ Quay lại
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
