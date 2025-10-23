import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { AppointmentService } from "../../../services/appointment-service";
import { PatientService } from "../../../services/patient-service";
import { ServiceService } from "../../../services/service-service";
import type { Appointment, AppointmentInput } from "../../../entities/appointment";
import type { Patient } from "../../../entities/patient";
import type { Service } from "../../../entities/service";

export default function AppointmentEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState<AppointmentInput>({
    patient_id: 0,
    service_id: 0,
    date: "",
    time: "",
    reason: "",
  });

  const [patients, setPatients] = useState<Patient[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [errors, setErrors] = useState<{ [k: string]: string }>({});
  const [loading, setLoading] = useState(true);

  // 🚀 Lấy danh sách bệnh nhân và dịch vụ (toàn bộ, không giới hạn trang)
  useEffect(() => {
    const fetchAll = async () => {
      try {
        // ✅ Lấy tất cả bệnh nhân
        let allPatients: any[] = [];
        let page = 1;
        let hasMore = true;

        while (hasMore) {
          const res = await PatientService.getAll(page);
          const data = res.data.data || [];
          allPatients = [...allPatients, ...data];
          if (res.data.current_page < res.data.last_page) page++;
          else hasMore = false;
        }

        // ✅ Lấy toàn bộ dịch vụ (fix lỗi hiển thị thiếu)
        let allServices: any[] = [];
        let sPage = 1;
        let sHasMore = true;

        while (sHasMore) {
          const sRes = await ServiceService.getAll(sPage);
          const sData = sRes.data.data || [];
          allServices = [...allServices, ...sData];
          if (sRes.data.current_page < sRes.data.last_page) sPage++;
          else sHasMore = false;
        }

        setPatients(allPatients);
        setServices(allServices);
      } catch (err) {
        console.error("❌ Lỗi tải dữ liệu:", err);
        alert("Không thể tải dữ liệu!");
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  // 🚀 Lấy chi tiết lịch khám để sửa
  useEffect(() => {
    if (!id) return;
    setLoading(true);

    AppointmentService.getById(Number(id))
      .then((res) => {
        const appt: Appointment =
          (res.data as any)?.data ?? (res.data as Appointment);

        setForm({
          patient_id: appt.patient_id ?? 0,
          service_id: appt.service_id ?? 0,
          date: appt.date ?? "",
          time: appt.time ? appt.time.slice(0, 5) : "",
          reason: appt.reason ?? "",
        });
      })
      .catch((err) => {
        console.error("❌ Không lấy được lịch khám:", err);
        alert("Không thể tải dữ liệu lịch khám!");
        navigate("/appointments");
      })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  // ✏️ Xử lý input
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: ["patient_id", "service_id"].includes(name)
        ? Number(value)
        : value,
    } as AppointmentInput);
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // 💾 Submit cập nhật
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: { [k: string]: string } = {};
    if (!form.patient_id) newErrors.patient_id = "Vui lòng chọn bệnh nhân";
    if (!form.service_id) newErrors.service_id = "Vui lòng chọn dịch vụ";
    if (!form.date.trim()) newErrors.date = "Ngày khám không được để trống";
    if (!form.time.trim()) newErrors.time = "Giờ khám không được để trống";
    if (!form.reason.trim()) newErrors.reason = "Lý do khám không được để trống";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      await AppointmentService.update(Number(id), form);
      alert("✅ Cập nhật thành công!");
      navigate("/appointments");
    } catch (err: any) {
      console.error("❌ Lỗi khi cập nhật:", err);
      if (err.response?.status === 409) {
        alert("⚠️ Đã có lịch trùng ngày giờ!");
      } else {
        alert("Không thể cập nhật lịch khám!");
      }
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
              ✏️ Sửa lịch khám
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 bg-gray-800 p-6 rounded-lg shadow-md"
            >
              {/* Bệnh nhân */}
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

              {/* Dịch vụ */}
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

              {/* Ngày khám */}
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

              {/* Giờ khám */}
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

              {/* Lý do khám */}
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

              <div className="space-x-2">
                <button
                  type="submit"
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded"
                >
                  💾 Cập nhật
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/appointments")}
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
