import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Header from "../../../components/hearder";
import LeftMenu from "../../../components/leftMenu";
import { PatientService } from "../../../services/patient-service";
import { ServiceService } from "../../../services/service-service";
import type { PatientStatus } from "../../../entities/patient";

export default function PatientCreate() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    status: "Đang điều trị" as PatientStatus,
    service_id: null as number | null,
  });

  const [services, setServices] = useState<any[]>([]);
  const [errors, setErrors] = useState<{ [k: string]: string[] }>({});

  // ✅ Load danh sách dịch vụ cho dropdown
  useEffect(() => {
    ServiceService.getAllForSelect()
      .then((res) => setServices(res.data || []))
      .catch((err) => console.error("❌ Không load được dịch vụ:", err));
  }, []);

  // ✅ handle input
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "service_id" ? (value === "" ? null : Number(value)) : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: [] })); // clear lỗi khi nhập lại
  };

  // ✅ handle submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate đơn giản phía client
    const newErrors: { [k: string]: string[] } = {};
    if (!form.name.trim()) newErrors.name = ["Họ tên không được để trống"];
    if (!form.phone.trim()) newErrors.phone = ["Số điện thoại không được để trống"];
    if (!form.email.trim()) newErrors.email = ["Email không được để trống"];

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      await PatientService.create(form); // gọi API
      navigate("/patients"); // quay lại danh sách
    } catch (err: any) {
      console.error("❌ Lỗi khi tạo bệnh nhân:", err);

      if (err.response?.status === 422 && err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      } else {
        alert("Không thể tạo bệnh nhân, vui lòng thử lại!");
      }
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
              Thêm bệnh nhân
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 bg-gray-800 p-6 rounded-lg shadow-md"
            >
              {/* Họ tên */}
              <div>
                <input
                  name="name"
                  placeholder="Họ tên"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                />
                {errors.name &&
                  errors.name.map((msg, i) => (
                    <p key={i} className="text-red-400 text-sm mt-1">{msg}</p>
                  ))}
              </div>

              {/* Số điện thoại */}
              <div>
                <input
                  name="phone"
                  placeholder="Số điện thoại"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                />
                {errors.phone &&
                  errors.phone.map((msg, i) => (
                    <p key={i} className="text-red-400 text-sm mt-1">{msg}</p>
                  ))}
              </div>

              {/* Email */}
              <div>
                <input
                  name="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded text-white"
                />
                {errors.email &&
                  errors.email.map((msg, i) => (
                    <p key={i} className="text-red-400 text-sm mt-1">{msg}</p>
                  ))}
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
              {errors.service_id &&
                errors.service_id.map((msg, i) => (
                  <p key={i} className="text-red-400 text-sm mt-1">{msg}</p>
                ))}

              {/* Buttons */}
              <div className="space-x-2">
                <button
                  type="submit"
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded"
                >
                  Lưu
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/patients")}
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
