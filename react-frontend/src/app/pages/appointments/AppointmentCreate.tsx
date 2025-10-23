import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { AppointmentService } from "../../../services/appointment-service";
import { PatientService } from "../../../services/patient-service";
import { ServiceService } from "../../../services/service-service";
import type { AppointmentInput } from "../../../entities/appointment";
import type { Patient } from "../../../entities/patient";
import type { Service } from "../../../entities/service";

export default function AppointmentCreate() {
  const navigate = useNavigate();

  // 🧩 Form dữ liệu chính
  const [form, setForm] = useState<AppointmentInput>({
    patient_id: 0,
    service_id: 0,
    date: "",
    time: "",
    reason: "",
  });

  // 🧩 Danh sách dữ liệu
  const [patients, setPatients] = useState<Patient[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);

  // 🚀 Load toàn bộ bệnh nhân + dịch vụ
  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoadingData(true);

        let allPatients: Patient[] = [];
        let allServices: Service[] = [];

        // ✅ Lặp qua tất cả các trang bệnh nhân
        let pPage = 1;
        let pHasMore = true;
        while (pHasMore) {
          const res = await PatientService.getAll(pPage);
          const data = res.data.data || [];
          allPatients = [...allPatients, ...data];

          if (res.data.current_page < res.data.last_page) {
            pPage++;
          } else {
            pHasMore = false;
          }
        }

        // ✅ Lặp qua tất cả các trang dịch vụ
        let sPage = 1;
        let sHasMore = true;
        while (sHasMore) {
          const sRes = await ServiceService.getAll(sPage);
          const sData = sRes.data.data || [];
          allServices = [...allServices, ...sData];

          if (sRes.data.current_page < sRes.data.last_page) {
            sPage++;
          } else {
            sHasMore = false;
          }
        }

        // 🔹 Gán dữ liệu
        setPatients(allPatients);
        setServices(allServices);
      } catch (err) {
        console.error("❌ Lỗi tải dữ liệu:", err);
        setPatients([]);
        setServices([]);
      } finally {
        setLoadingData(false);
      }
    };

    fetchAllData();
  }, []);

  // 🧠 Xử lý khi thay đổi input
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev: AppointmentInput) => ({
      ...prev,
      [name]: ["patient_id", "service_id"].includes(name)
        ? Number(value)
        : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // 🧾 Xử lý submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // ✅ Kiểm tra dữ liệu
    const newErrors: { [key: string]: string } = {};
    if (!form.patient_id) newErrors.patient_id = "Vui lòng chọn bệnh nhân";
    if (!form.service_id) newErrors.service_id = "Vui lòng chọn dịch vụ";
    if (!form.date.trim()) newErrors.date = "Vui lòng chọn ngày khám";
    if (!form.time.trim()) newErrors.time = "Vui lòng chọn giờ khám";
    if (!form.reason.trim()) newErrors.reason = "Lý do khám không được để trống";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setLoading(true);
      await AppointmentService.create(form);
      alert("✅ Thêm lịch khám thành công!");
      navigate("/appointments");
    } catch (err: any) {
      console.error("❌ Lỗi khi tạo lịch khám:", err);
      if (err.response?.data?.errors) {
        alert("⚠️ Dữ liệu không hợp lệ, vui lòng kiểm tra lại!");
      } else {
        alert("Không thể tạo lịch khám!");
      }
    } finally {
      setLoading(false);
    }
  };

  // 🖥️ Giao diện
  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <LeftMenu />
      <div className="flex flex-col flex-1 w-full">
        <Header />

        <main className="h-full pb-16 overflow-y-auto">
          <div className="container grid px-6 mx-auto">
            <h2 className="my-6 text-2xl font-semibold text-gray-200">
              Thêm lịch khám
            </h2>

            {loadingData ? (
              <p className="text-gray-300">⏳ Đang tải dữ liệu...</p>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-4 bg-gray-800 p-6 rounded-lg shadow-md"
              >
                {/* 🧩 Chọn bệnh nhân */}
                <select
                  name="patient_id"
                  value={form.patient_id || ""}
                  onChange={handleChange}
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                >
                  <option value="">-- Chọn bệnh nhân --</option>
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.phone})
                    </option>
                  ))}
                </select>
                {errors.patient_id && (
                  <p className="text-red-400 text-sm">{errors.patient_id}</p>
                )}

                {/* 🧩 Chọn dịch vụ */}
                <select
                  name="service_id"
                  value={form.service_id || ""}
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

                {/* 🧩 Ngày khám */}
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                />
                {errors.date && (
                  <p className="text-red-400 text-sm">{errors.date}</p>
                )}

                {/* 🧩 Giờ khám */}
                <input
                  type="time"
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                />
                {errors.time && (
                  <p className="text-red-400 text-sm">{errors.time}</p>
                )}

                {/* 🧩 Lý do khám */}
                <input
                  name="reason"
                  placeholder="Lý do khám"
                  value={form.reason}
                  onChange={handleChange}
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                />
                {errors.reason && (
                  <p className="text-red-400 text-sm">{errors.reason}</p>
                )}

                {/* 🧩 Nút hành động */}
                <div className="space-x-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded disabled:opacity-50"
                  >
                    {loading ? "Đang lưu..." : "Lưu"}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("/appointments")}
                    className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
                  >
                    Hủy
                  </button>
                </div>
              </form>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
