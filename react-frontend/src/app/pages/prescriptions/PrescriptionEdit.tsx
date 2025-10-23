import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { PrescriptionService } from "../../../services/prescription-service";
import { PatientService } from "../../../services/patient-service";
import { ServiceService } from "../../../services/service-service";
import { AppointmentService } from "../../../services/appointment-service";
import type { Patient } from "../../../entities/patient";
import type { Service } from "../../../entities/service";
import type { Appointment } from "../../../entities/appointment";

// 🧩 Hàm tiện ích gom toàn bộ dữ liệu từ API có phân trang
async function loadAllPages<T>(fetcher: (page: number) => Promise<any>): Promise<T[]> {
  let page = 1;
  let all: T[] = [];
  while (true) {
    const res = await fetcher(page);
    const body = res?.data ?? res;
    const items: T[] = body?.data ?? body ?? [];
    all = all.concat(items);
    const current = body?.current_page ?? page;
    const last = body?.last_page ?? 1;
    if (current >= last) break;
    page++;
  }
  return all;
}

// 🧩 Lấy toàn bộ thuốc (materials)
async function loadAllMaterials(): Promise<any[]> {
  let page = 1;
  let all: any[] = [];
  while (true) {
    const res = await axios.get(`http://localhost:8000/api/materials?page=${page}`);
    const data = Array.isArray(res.data.data) ? res.data.data : [];
    all = all.concat(data);
    if (!res.data.next_page_url) break;
    page++;
  }
  return all;
}

export default function PrescriptionEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  // 🧠 State chính
  const [patients, setPatients] = useState<Patient[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [materials, setMaterials] = useState<any[]>([]);

  const [filteredServices, setFilteredServices] = useState<Service[]>([]);
  const [filteredAppointments, setFilteredAppointments] = useState<Appointment[]>([]);

  const [patientId, setPatientId] = useState<number>(0);
  const [serviceId, setServiceId] = useState<number>(0);
  const [appointmentId, setAppointmentId] = useState<number>(0);

  // 💊 Nhiều thuốc trong đơn
  const [medicines, setMedicines] = useState([
    { material_id: "", quantity: "", dosage: "", usage: "" },
  ]);

  const [loading, setLoading] = useState(false);

  // 🚀 Load dữ liệu ban đầu
  useEffect(() => {
    (async () => {
      try {
        const [pAll, sAll, aAll] = await Promise.all([
          loadAllPages<Patient>((page) => PatientService.getAll(page)),
          loadAllPages<Service>((page) => ServiceService.getAll(page)),
          loadAllPages<Appointment>((page) => AppointmentService.getAll(page)),
        ]);
        setPatients(pAll);
        setServices(sAll);
        setAppointments(aAll);

        // 💊 Lấy toàn bộ thuốc
        const allMaterials = await loadAllMaterials();
        const filtered = allMaterials.filter(
          (m: any) => m.type?.toLowerCase() === "thuoc"
        );
        setMaterials(filtered);
      } catch (err) {
        console.error("❌ Lỗi tải dữ liệu:", err);
      }
    })();
  }, []);

  // 🚀 Lấy chi tiết đơn thuốc
  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const res = await PrescriptionService.getById(Number(id));
        const data: any = (res as any).data?.data || (res as any).data || res;

        setPatientId(data.patient_id ?? 0);
        setServiceId(data.service_id ?? 0);
        setAppointmentId(data.appointment_id ?? 0);

        // Nếu API trả về mảng medicines thì hiển thị đúng số dòng
        if (Array.isArray(data.medicines) && data.medicines.length > 0) {
          const mapped = data.medicines.map((m: any) => ({
            material_id: m.material_id?.toString() || "",
            quantity: m.quantity?.toString() || "",
            dosage: m.dosage || "",
            usage: m.usage || "",
          }));
          setMedicines(mapped);
        }
      } catch (err) {
        console.error("❌ Không lấy được đơn thuốc:", err);
        alert("Không thể tải dữ liệu đơn thuốc!");
        navigate("/prescriptions");
      }
    })();
  }, [id, navigate]);

  // 🎯 Khi chọn bệnh nhân → lọc dịch vụ & lịch hẹn
  useEffect(() => {
    if (!patientId) {
      setFilteredAppointments([]);
      setFilteredServices([]);
      return;
    }

    const relatedAppointments = appointments.filter(
      (a) => a.patient_id === patientId
    );
    setFilteredAppointments(relatedAppointments);

    const serviceIds = Array.from(
      new Set(
        relatedAppointments.map((a) => Number(a.service_id)).filter((id) => id > 0)
      )
    );

    const relatedServices =
      serviceIds.length > 0
        ? services.filter((s) => serviceIds.includes(Number(s.id)))
        : services;

    setFilteredServices(relatedServices);
  }, [patientId, appointments, services]);

  // ➕ Thêm dòng thuốc
  const addMedicine = () =>
    setMedicines([
      ...medicines,
      { material_id: "", quantity: "", dosage: "", usage: "" },
    ]);

  // 🗑️ Xóa dòng thuốc
  const removeMedicine = (index: number) =>
    setMedicines(medicines.filter((_, i) => i !== index));

  // ✏️ Cập nhật từng dòng thuốc
  const handleMedicineChange = (index: number, field: string, value: any) => {
    const updated = medicines.map((m, i) =>
      i === index ? { ...m, [field]: value } : m
    );
    setMedicines(updated);
  };

  // 💾 Cập nhật đơn thuốc
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!patientId || !serviceId) {
      alert("⚠️ Vui lòng chọn bệnh nhân và dịch vụ!");
      return;
    }

    // Kiểm tra tồn kho
    for (let med of medicines) {
      const material = materials.find((m) => m.id == med.material_id);
      if (!material) continue;
      if (Number(med.quantity) > material.stock) {
        alert(`❌ Không đủ số lượng cho ${material.name} (Còn ${material.stock})`);
        return;
      }
    }

    try {
      setLoading(true);
      await axios.put(`http://localhost:8000/api/prescriptions/${id}`, {
        patient_id: patientId,
        service_id: serviceId,
        appointment_id: appointmentId || null,
        medicines,
      });

      alert("✅ Cập nhật đơn thuốc thành công!");
      navigate("/prescriptions");
    } catch (err: any) {
      console.error("❌ Lỗi khi cập nhật đơn thuốc:", err);
      alert(err.response?.data?.message || "Không thể cập nhật đơn thuốc!");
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
              ✏️ Sửa đơn thuốc
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 bg-gray-800 p-6 rounded-lg shadow-md text-white"
            >
              {/* 🧍‍♂️ Bệnh nhân */}
              <select
                value={patientId || ""}
                onChange={(e) => setPatientId(Number(e.target.value))}
                className="w-full p-2 bg-gray-700 border border-gray-600 rounded"
              >
                <option value="">-- Chọn bệnh nhân --</option>
                {patients.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.phone})
                  </option>
                ))}
              </select>

              {/* 💉 Dịch vụ */}
              <select
                value={serviceId || ""}
                onChange={(e) => setServiceId(Number(e.target.value))}
                className="w-full p-2 bg-gray-700 border border-gray-600 rounded"
              >
                <option value="">-- Chọn dịch vụ --</option>
                {filteredServices.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>

              {/* 📅 Lịch hẹn */}
              <select
                value={appointmentId || ""}
                onChange={(e) => setAppointmentId(Number(e.target.value))}
                className="w-full p-2 bg-gray-700 border border-gray-600 rounded"
              >
                <option value="">-- Chọn lịch hẹn --</option>
                {filteredAppointments.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.date} ({a.reason})
                  </option>
                ))}
              </select>

              {/* 💊 Thuốc trong đơn */}
              <h3 className="text-lg font-semibold text-gray-300 mt-6">
                Danh sách thuốc
              </h3>

              {medicines.map((med, i) => (
                <div
                  key={i}
                  className="border border-gray-700 p-3 rounded-lg mb-4 bg-gray-700"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <select
                      value={med.material_id}
                      onChange={(e) =>
                        handleMedicineChange(i, "material_id", e.target.value)
                      }
                      className="p-2 bg-gray-800 border border-gray-600 rounded"
                    >
                      <option value="">-- Chọn thuốc --</option>
                      {materials.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name} (Tồn: {m.stock})
                        </option>
                      ))}
                    </select>

                    <input
                      type="number"
                      placeholder="Số lượng"
                      value={med.quantity}
                      onChange={(e) =>
                        handleMedicineChange(i, "quantity", e.target.value)
                      }
                      className="p-2 bg-gray-800 border border-gray-600 rounded"
                    />

                    <input
                      placeholder="Liều lượng"
                      value={med.dosage}
                      onChange={(e) =>
                        handleMedicineChange(i, "dosage", e.target.value)
                      }
                      className="p-2 bg-gray-800 border border-gray-600 rounded"
                    />

                    <input
                      placeholder="Cách sử dụng"
                      value={med.usage}
                      onChange={(e) =>
                        handleMedicineChange(i, "usage", e.target.value)
                      }
                      className="p-2 bg-gray-800 border border-gray-600 rounded"
                    />
                  </div>

                  {i > 0 && (
                    <button
                      type="button"
                      onClick={() => removeMedicine(i)}
                      className="text-red-400 mt-2 hover:text-red-300"
                    >
                      🗑️ Xóa dòng
                    </button>
                  )}
                </div>
              ))}

              <button
                type="button"
                onClick={addMedicine}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded"
              >
                ➕ Thêm thuốc
              </button>

              <div className="mt-6 space-x-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded disabled:opacity-50"
                >
                  {loading ? "Đang lưu..." : "💾 Lưu thay đổi"}
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/prescriptions")}
                  className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded"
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
